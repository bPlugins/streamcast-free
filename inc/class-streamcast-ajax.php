<?php
namespace StreamCast;

if ( ! defined( 'ABSPATH' ) ) exit;

/**
 * Handle AJAX requests for StreamCast
 */
class AJAX {
	/**
	 * Transient that caches the stream hosts of the published StreamCast players.
	 */
	const PLAYER_HOSTS_CACHE = 'streamcast_player_stream_hosts';

	public function __construct() {
		add_action( 'wp_ajax_streamcast_fetch_stream', array( $this, 'fetch_stream_data' ) );
		add_action( 'wp_ajax_nopriv_streamcast_fetch_stream', array( $this, 'fetch_stream_data' ) );

		// The cached stream hosts of the players change when a player is saved, trashed or deleted.
		add_action( 'save_post_streamcast', array( __CLASS__, 'clear_player_hosts_cache' ) );
		add_action( 'trashed_post', array( __CLASS__, 'clear_player_hosts_cache' ) );
		add_action( 'deleted_post', array( __CLASS__, 'clear_player_hosts_cache' ) );
	}

	public static function clear_player_hosts_cache() {
		delete_transient( self::PLAYER_HOSTS_CACHE );
	}

	/**
	 * Fetch stream data (proxy request to avoid CORS issues)
	 */
	public function fetch_stream_data() {
		// Verify nonce
		$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'streamcast_fetch_nonce' ) ) {
			wp_send_json_error( 'Invalid nonce', 403 );
		}

		// Get and validate URL
		$url = isset( $_POST['url'] ) ? esc_url_raw( wp_unslash( $_POST['url'] ) ) : '';
		if ( empty( $url ) ) {
			wp_send_json_error( 'Invalid URL', 400 );
		}

		// SSRF Protection: only Shoutcast/Icecast metadata endpoints are proxied
		if ( ! $this->is_stream_metadata_url( $url ) ) {
			wp_send_json_error( 'Invalid URL', 400 );
		}

		// Visitors may only ask for the metadata of a stream that is saved on this site: in the post that shows
		// the player, or in a published StreamCast player. People who can edit posts may preview any stream.
		$post_id = isset( $_POST['post_id'] ) ? absint( wp_unslash( $_POST['post_id'] ) ) : 0;
		if ( ! current_user_can( 'edit_posts' ) && ! $this->is_saved_stream_host( $url, $post_id ) ) {
			wp_send_json_error( 'Invalid URL', 400 );
		}

		// The same metadata is shared by every visitor for a few seconds, so the stream server is not asked on each page view.
		$cache_key = 'streamcast_meta_' . md5( $url );
		$cached    = get_transient( $cache_key );
		if ( false !== $cached ) {
			wp_send_json_success( $cached );
		}

		// Fetch the data (every redirect target is validated again before it is followed)
		$response = self::remote_get_public( $url, array(
			'timeout'             => 5,
			'limit_response_size' => 512 * KB_IN_BYTES,
		) );

		if ( is_wp_error( $response ) ) {
			wp_send_json_error( 'Unable to fetch stream data', 500 );
		}

		$body = wp_remote_retrieve_body( $response );

		// Return only the title fields the player shows, without markup (stored XSS)
		$metadata = $this->sanitize_stream_metadata( $url, $body );
		set_transient( $cache_key, $metadata, 20 );

		wp_send_json_success( $metadata );
	}

	/**
	 * Whether the host and port of a metadata URL belong to a stream saved on this site
	 *
	 * @param string $url     Metadata URL.
	 * @param int    $post_id Post that shows the player.
	 * @return bool
	 */
	private function is_saved_stream_host( $url, $post_id ) {
		$target = self::host_keys( $url );
		if ( empty( $target ) ) {
			return false;
		}

		$allowed = array_merge( $this->post_stream_hosts( $post_id ), self::player_stream_hosts() );

		return (bool) array_intersect( $target, $allowed );
	}

	/**
	 * "host:port" of a URL (the scheme's port when none is given), plus "host:$extra_port" if a port is passed
	 *
	 * @param string   $url        Stream or metadata URL.
	 * @param int|null $extra_port Port of an Ultimate player, which adds it to the stream URL.
	 * @return string[]
	 */
	private static function host_keys( $url, $extra_port = null ) {
		$parts = wp_parse_url( trim( (string) $url ) );
		if ( empty( $parts['host'] ) ) {
			return array();
		}

		$host   = strtolower( trim( $parts['host'], '[]' ) );
		$scheme = isset( $parts['scheme'] ) ? strtolower( $parts['scheme'] ) : 'http';
		$port   = isset( $parts['port'] ) ? (int) $parts['port'] : ( 'https' === $scheme ? 443 : 80 );
		$keys   = array( $host . ':' . $port );

		if ( $extra_port && (int) $extra_port > 0 ) {
			$keys[] = $host . ':' . (int) $extra_port;
		}

		return $keys;
	}

	/**
	 * Stream hosts of the StreamCast blocks and [radio_player] shortcodes in a published post
	 *
	 * @param int $post_id Post ID.
	 * @return string[]
	 */
	private function post_stream_hosts( $post_id ) {
		$post = $post_id ? get_post( $post_id ) : null;
		if ( ! $post || 'publish' !== $post->post_status || post_password_required( $post ) || ! is_post_publicly_viewable( $post ) ) {
			return array();
		}

		$hosts = array();
		$this->collect_block_hosts( parse_blocks( $post->post_content ), $hosts, 0 );

		// [radio_player id="…" url="…"]
		if ( has_shortcode( $post->post_content, 'radio_player' ) && preg_match_all( '/' . get_shortcode_regex( array( 'radio_player' ) ) . '/', $post->post_content, $matches, PREG_SET_ORDER ) ) {
			foreach ( $matches as $match ) {
				$atts = shortcode_parse_atts( $match[3] );
				if ( ! empty( $atts['url'] ) ) {
					$hosts = array_merge( $hosts, self::host_keys( $atts['url'] ) );
				}
			}
		}

		return $hosts;
	}

	/**
	 * Add the stream hosts of StreamCast blocks (also inside other blocks and synced patterns)
	 *
	 * @param array    $blocks Parsed blocks.
	 * @param string[] $hosts  Hosts found so far.
	 * @param int      $depth  Synced pattern depth.
	 */
	private function collect_block_hosts( $blocks, &$hosts, $depth ) {
		foreach ( $blocks as $block ) {
			if ( 'scb/streamcast-block' === $block['blockName'] ) {
				$player = isset( $block['attrs']['radioPlayer'] ) && is_array( $block['attrs']['radioPlayer'] ) ? $block['attrs']['radioPlayer'] : array();
				$url    = isset( $player['streamURL'] ) && is_string( $player['streamURL'] ) ? $player['streamURL'] : '';
				$port   = isset( $player['playerType'], $player['streamPort'] ) && 'ultimate' === $player['playerType'] ? (int) $player['streamPort'] : null;
				$hosts  = array_merge( $hosts, self::host_keys( $url, $port ) );
			} elseif ( 'core/block' === $block['blockName'] && ! empty( $block['attrs']['ref'] ) && $depth < 2 ) {
				$pattern = get_post( (int) $block['attrs']['ref'] );
				if ( $pattern && 'wp_block' === $pattern->post_type && 'publish' === $pattern->post_status ) {
					$this->collect_block_hosts( parse_blocks( $pattern->post_content ), $hosts, $depth + 1 );
				}
			}

			if ( ! empty( $block['innerBlocks'] ) ) {
				$this->collect_block_hosts( $block['innerBlocks'], $hosts, $depth );
			}
		}
	}

	/**
	 * Stream hosts of every published StreamCast player (used by [radio_player id="…"] anywhere on the site)
	 *
	 * @return string[]
	 */
	private static function player_stream_hosts() {
		$hosts = get_transient( self::PLAYER_HOSTS_CACHE );
		if ( is_array( $hosts ) ) {
			return $hosts;
		}

		$hosts   = array();
		$players = get_posts( array(
			'post_type'      => 'streamcast',
			'post_status'    => 'publish',
			'posts_per_page' => -1,
			'fields'         => 'ids',
			'no_found_rows'  => true,
		) );

		foreach ( $players as $player_id ) {
			if ( post_password_required( $player_id ) ) {
				continue;
			}
			$hosts = array_merge(
				$hosts,
				self::host_keys( streamcast_get_meta( $player_id, 'stream_url', '' ) ),
				self::host_keys( streamcast_get_meta( $player_id, 'stream_url_echoXaurora', '' ) ),
				self::host_keys( streamcast_get_meta( $player_id, 'streamURL', '' ), streamcast_get_meta( $player_id, 'streamPort', null ) )
			);
		}

		$hosts = array_values( array_unique( $hosts ) );
		set_transient( self::PLAYER_HOSTS_CACHE, $hosts, DAY_IN_SECONDS );

		return $hosts;
	}

	/**
	 * Strip the remote response down to plain-text title data, in the same shape the player expects
	 *
	 * Shoutcast /currentsong is returned as plain text. Icecast /status-json.xsl is returned as a JSON
	 * string holding only icestats.source title / song / server_name.
	 */
	private function sanitize_stream_metadata( $url, $body ) {
		$path = (string) wp_parse_url( $url, PHP_URL_PATH );

		if ( ! preg_match( '#/status-json\.xsl$#i', $path ) ) {
			return wp_strip_all_tags( (string) $body );
		}

		$data = json_decode( (string) $body, true );
		if ( ! is_array( $data ) || ! isset( $data['icestats'] ) || ! is_array( $data['icestats'] ) ) {
			return '';
		}

		$icestats = array();
		$source   = isset( $data['icestats']['source'] ) ? $data['icestats']['source'] : null;

		if ( is_array( $source ) ) {
			// Multi-mount servers send a list of sources, single-mount servers one object
			$icestats['source'] = wp_is_numeric_array( $source )
				? array_values( array_map( array( $this, 'sanitize_icecast_source' ), array_filter( $source, 'is_array' ) ) )
				: $this->sanitize_icecast_source( $source );
		}

		return wp_json_encode( array( 'icestats' => (object) $icestats ) );
	}

	/**
	 * Keep only the Icecast source fields the player reads, as plain text
	 */
	private function sanitize_icecast_source( $source ) {
		$clean = array();
		foreach ( array( 'title', 'song', 'server_name' ) as $key ) {
			if ( isset( $source[ $key ] ) && is_scalar( $source[ $key ] ) ) {
				$clean[ $key ] = wp_strip_all_tags( (string) $source[ $key ] );
			}
		}

		return (object) $clean;
	}

	/**
	 * Check that the URL points to a Shoutcast (/currentsong) or Icecast (/status-json.xsl) metadata endpoint
	 */
	private function is_stream_metadata_url( $url ) {
		$parts = wp_parse_url( $url );
		if ( empty( $parts['scheme'] ) || empty( $parts['host'] ) || empty( $parts['path'] ) ) {
			return false;
		}

		if ( ! in_array( strtolower( $parts['scheme'] ), array( 'http', 'https' ), true ) ) {
			return false;
		}

		$path  = $parts['path'];
		$query = isset( $parts['query'] ) ? $parts['query'] : '';

		// Shoutcast: <stream>/currentsong?sid=1
		if ( preg_match( '#/currentsong$#i', $path ) ) {
			return '' === $query || (bool) preg_match( '/^sid=\d+$/', $query );
		}

		// Icecast: <stream>/status-json.xsl
		if ( preg_match( '#/status-json\.xsl$#i', $path ) ) {
			return '' === $query;
		}

		return false;
	}

	/**
	 * GET a URL that must be public, validating every redirect hop
	 *
	 * @param string        $url       URL to fetch.
	 * @param array         $args      Extra wp_remote_get() arguments.
	 * @param callable|null $validator Extra check for each hop, validate_url() by default.
	 * @return array|\WP_Error
	 */
	public static function remote_get_public( $url, $args = array(), $validator = null ) {
		$validator = $validator ? $validator : array( __CLASS__, 'validate_url' );

		// Redirects are followed here instead of by WordPress, so each target is checked first
		$args['redirection'] = 0;

		for ( $hops = 0; $hops <= 3; $hops++ ) {
			$scheme = strtolower( (string) wp_parse_url( $url, PHP_URL_SCHEME ) );
			if ( ! in_array( $scheme, array( 'http', 'https' ), true ) || ! call_user_func( $validator, $url ) || ! self::is_public_host( $url ) ) {
				return new \WP_Error( 'streamcast_unsafe_url', 'Insecure or invalid URL detected' );
			}

			// wp_safe_remote_get() checks the address again just before connecting; the stream's own port is allowed for it.
			$allow_stream_port = static function ( $ports ) use ( $url ) {
				$port = wp_parse_url( $url, PHP_URL_PORT );

				return $port ? array_merge( (array) $ports, array( (int) $port ) ) : $ports;
			};
			add_filter( 'http_allowed_safe_ports', $allow_stream_port );
			$response = wp_safe_remote_get( $url, $args );
			remove_filter( 'http_allowed_safe_ports', $allow_stream_port );
			if ( is_wp_error( $response ) ) {
				return $response;
			}

			$code     = (int) wp_remote_retrieve_response_code( $response );
			$location = wp_remote_retrieve_header( $response, 'location' );
			if ( $code < 300 || $code >= 400 || empty( $location ) ) {
				return $response;
			}

			$url = \WP_Http::make_absolute_url( is_array( $location ) ? end( $location ) : $location, $url );
		}

		return new \WP_Error( 'streamcast_too_many_redirects', 'Too many redirects' );
	}

	/**
	 * wp_http_validate_url(), but with the URL's own port allowed
	 *
	 * Shoutcast / Icecast servers usually run on ports like 8000, which are not on
	 * WordPress' safe port list (80, 443, 8080). The host is still checked.
	 */
	public static function validate_url( $url ) {
		$allow_stream_port = static function ( $ports, $host, $checked ) {
			$port = wp_parse_url( $checked, PHP_URL_PORT );

			return $port ? array_merge( (array) $ports, array( (int) $port ) ) : $ports;
		};

		add_filter( 'http_allowed_safe_ports', $allow_stream_port, 10, 3 );
		$valid = wp_http_validate_url( $url );
		remove_filter( 'http_allowed_safe_ports', $allow_stream_port, 10 );

		return (bool) $valid;
	}

	/**
	 * Check that the host only resolves to public addresses
	 *
	 * wp_http_validate_url() does not block link-local / cloud metadata (169.254.0.0/16)
	 * or IPv6 on older WordPress versions, so the addresses are checked here as well.
	 */
	public static function is_public_host( $url ) {
		$host = wp_parse_url( $url, PHP_URL_HOST );
		if ( empty( $host ) ) {
			return false;
		}
		$host = trim( $host, '[]' );

		if ( filter_var( $host, FILTER_VALIDATE_IP ) ) {
			$ips = array( $host );
		} else {
			$ips = gethostbynamel( $host );
			if ( empty( $ips ) ) {
				return false;
			}

			$records = function_exists( 'dns_get_record' ) ? @dns_get_record( $host, DNS_AAAA ) : array();
			foreach ( (array) $records as $record ) {
				if ( ! empty( $record['ipv6'] ) ) {
					$ips[] = $record['ipv6'];
				}
			}
		}

		foreach ( $ips as $ip ) {
			if ( ! filter_var( $ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE ) ) {
				return false;
			}

			// IPv4-mapped IPv6 (::ffff:127.0.0.1) and 100.64.0.0/10 (CGNAT) are not covered by the flags above
			if ( preg_match( '/^::ffff:/i', $ip ) || preg_match( '/^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./', $ip ) ) {
				return false;
			}
		}

		return true;
	}
}
