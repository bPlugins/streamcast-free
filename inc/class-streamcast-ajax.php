<?php
namespace StreamCast;

if ( ! defined( 'ABSPATH' ) ) exit;

/**
 * Handle AJAX requests for StreamCast
 */
class AJAX {
	/**
	 * Transient that caches the stream URLs of the published StreamCast players.
	 */
	const PLAYER_STREAMS_CACHE = 'streamcast_player_stream_urls';

	/**
	 * The two metadata addresses the player asks for, added to the stream URL (see StreamCast.js).
	 */
	const METADATA_ENDPOINTS = array( '/currentsong?sid=1', '/status-json.xsl' );

	public function __construct() {
		add_action( 'wp_ajax_streamcast_fetch_stream', array( $this, 'fetch_stream_data' ) );
		add_action( 'wp_ajax_nopriv_streamcast_fetch_stream', array( $this, 'fetch_stream_data' ) );

		// The cached stream URLs of the players change when a player is saved, trashed or deleted.
		add_action( 'save_post_streamcast', array( __CLASS__, 'clear_player_streams_cache' ) );
		add_action( 'trashed_post', array( __CLASS__, 'clear_player_streams_cache' ) );
		add_action( 'deleted_post', array( __CLASS__, 'clear_player_streams_cache' ) );
	}

	public static function clear_player_streams_cache() {
		delete_transient( self::PLAYER_STREAMS_CACHE );
		delete_transient( 'streamcast_player_stream_hosts' ); // Host list of earlier builds.
	}

	/**
	 * Fetch stream data (proxy request to avoid CORS issues)
	 */
	public function fetch_stream_data() {
		// Verify nonce
		$nonce = isset( $_POST['nonce'] ) && is_string( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'streamcast_fetch_nonce' ) ) {
			wp_send_json_error( 'Invalid nonce', 403 );
		}

		// Get and validate URL
		$url = isset( $_POST['url'] ) && is_string( $_POST['url'] ) ? esc_url_raw( wp_unslash( $_POST['url'] ) ) : '';
		if ( empty( $url ) ) {
			wp_send_json_error( 'Invalid URL', 400 );
		}

		// SSRF Protection: only Shoutcast/Icecast metadata endpoints are proxied
		if ( ! $this->is_stream_metadata_url( $url ) ) {
			wp_send_json_error( 'Invalid URL', 400 );
		}

		// Visitors may only ask for the exact metadata address of a stream that is saved on this site: in the post
		// that shows the player, or in a published StreamCast player. People who can edit posts may preview any stream.
		$post_id  = isset( $_POST['post_id'] ) && is_scalar( $_POST['post_id'] ) ? absint( wp_unslash( $_POST['post_id'] ) ) : 0;
		$is_saved = $this->is_saved_metadata_url( $url, $post_id );
		if ( ! $is_saved && ! current_user_can( 'edit_posts' ) ) {
			wp_send_json_error( 'Invalid URL', 400 );
		}

		// The metadata of a saved stream is shared by every visitor for a few seconds, so the stream server is not
		// asked on each page view; a failed lookup is remembered for a minute. There are at most two such addresses
		// per saved stream. Previews are not cached.
		$cache_key = 'streamcast_meta_' . md5( $url );
		$cached    = $is_saved ? get_transient( $cache_key ) : false;
		if ( false !== $cached ) {
			wp_send_json_success( $cached );
		}

		// Fetch the data (every redirect target is validated again before it is followed)
		$response = self::remote_get_public( $url, array(
			'timeout'             => 5,
			'limit_response_size' => 512 * KB_IN_BYTES,
		) );

		// Only a 200 answer holds the title; an error page of the stream server is not a station name.
		if ( is_wp_error( $response ) || 200 !== (int) wp_remote_retrieve_response_code( $response ) ) {
			if ( $is_saved ) {
				set_transient( $cache_key, '', MINUTE_IN_SECONDS );
				wp_send_json_success( '' );
			}
			wp_send_json_error( 'Unable to fetch stream data', 502 );
		}

		$body = wp_remote_retrieve_body( $response );

		// Return only the title fields the player shows, without markup (stored XSS)
		$metadata = $this->sanitize_stream_metadata( $url, $body );
		if ( $is_saved ) {
			set_transient( $cache_key, $metadata, 20 );
		}

		wp_send_json_success( $metadata );
	}

	/**
	 * Whether a URL is one of the two metadata addresses of a stream saved on this site
	 *
	 * @param string $url     Metadata URL, already passed through esc_url_raw().
	 * @param int    $post_id Post that shows the player.
	 * @return bool
	 */
	private function is_saved_metadata_url( $url, $post_id ) {
		$bases = array_unique( array_merge( $this->post_stream_bases( $post_id ), self::player_stream_bases() ) );

		foreach ( $bases as $base ) {
			foreach ( self::METADATA_ENDPOINTS as $endpoint ) {
				if ( esc_url_raw( $base . $endpoint ) === $url ) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * The stream URL as the player sees it (as saved, and HTML-escaped as the shortcode prints it), and with the
	 * port added for an Ultimate player
	 *
	 * @param string   $url  Stream URL.
	 * @param int|null $port Port of an Ultimate player, which adds it to the stream URL.
	 * @return string[]
	 */
	private static function stream_bases( $url, $port = null ) {
		$url = trim( (string) $url );
		if ( '' === $url || ! wp_parse_url( $url, PHP_URL_HOST ) ) {
			return array();
		}

		$bases = array( $url, esc_url( $url ) );
		if ( $port && (int) $port > 0 ) {
			$bases[] = $url . ':' . (int) $port;
			$bases[] = esc_url( $url ) . ':' . (int) $port;
		}

		return array_values( array_unique( $bases ) );
	}

	/**
	 * Stream URLs of the StreamCast blocks and [radio_player] shortcodes in a published post
	 *
	 * @param int $post_id Post ID.
	 * @return string[]
	 */
	private function post_stream_bases( $post_id ) {
		$post = $post_id ? get_post( $post_id ) : null;
		if ( ! $post || 'publish' !== $post->post_status || post_password_required( $post ) || ! is_post_publicly_viewable( $post ) ) {
			return array();
		}

		$hosts = array();
		$this->collect_block_bases( parse_blocks( $post->post_content ), $hosts, 0 );

		// [radio_player id="…" url="…"] and its prefixed name [streamcast_player]
		if ( ( has_shortcode( $post->post_content, 'radio_player' ) || has_shortcode( $post->post_content, 'streamcast_player' ) ) && preg_match_all( '/' . get_shortcode_regex( array( 'radio_player', 'streamcast_player' ) ) . '/', $post->post_content, $matches, PREG_SET_ORDER ) ) {
			foreach ( $matches as $match ) {
				$atts = shortcode_parse_atts( $match[3] );
				if ( ! empty( $atts['url'] ) ) {
					$hosts = array_merge( $hosts, self::stream_bases( $atts['url'] ) );
				}
			}
		}

		return $hosts;
	}

	/**
	 * Add the stream URLs of StreamCast blocks (also inside other blocks and synced patterns)
	 *
	 * @param array    $blocks Parsed blocks.
	 * @param string[] $hosts  Hosts found so far.
	 * @param int      $depth  Synced pattern depth.
	 */
	private function collect_block_bases( $blocks, &$hosts, $depth ) {
		foreach ( $blocks as $block ) {
			if ( 'scb/streamcast-block' === $block['blockName'] ) {
				$player = isset( $block['attrs']['radioPlayer'] ) && is_array( $block['attrs']['radioPlayer'] ) ? $block['attrs']['radioPlayer'] : array();
				$url    = isset( $player['streamURL'] ) && is_string( $player['streamURL'] ) ? $player['streamURL'] : '';
				$port   = isset( $player['playerType'], $player['streamPort'] ) && 'ultimate' === $player['playerType'] ? (int) $player['streamPort'] : null;
				$hosts  = array_merge( $hosts, self::stream_bases( $url, $port ) );
			} elseif ( 'core/block' === $block['blockName'] && ! empty( $block['attrs']['ref'] ) && $depth < 2 ) {
				$pattern = get_post( (int) $block['attrs']['ref'] );
				if ( $pattern && 'wp_block' === $pattern->post_type && 'publish' === $pattern->post_status ) {
					$this->collect_block_bases( parse_blocks( $pattern->post_content ), $hosts, $depth + 1 );
				}
			}

			if ( ! empty( $block['innerBlocks'] ) ) {
				$this->collect_block_bases( $block['innerBlocks'], $hosts, $depth );
			}
		}
	}

	/**
	 * Stream URLs of every published StreamCast player (used by [radio_player id="…"] anywhere on the site)
	 *
	 * @return string[]
	 */
	private static function player_stream_bases() {
		$hosts = get_transient( self::PLAYER_STREAMS_CACHE );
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
				self::stream_bases( streamcast_get_meta( $player_id, 'stream_url', '' ) ),
				self::stream_bases( streamcast_get_meta( $player_id, 'stream_url_echoXaurora', '' ) ),
				self::stream_bases( streamcast_get_meta( $player_id, 'streamURL', '' ), streamcast_get_meta( $player_id, 'streamPort', 8000 ) )
			);
		}

		$hosts = array_values( array_unique( $hosts ) );
		set_transient( self::PLAYER_STREAMS_CACHE, $hosts, DAY_IN_SECONDS );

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
			// Only a short title is kept, so a stream host cannot fill the cache with a large answer.
			return mb_substr( sanitize_text_field( wp_strip_all_tags( (string) $body ) ), 0, 300 );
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
				? array_values( array_map( array( $this, 'sanitize_icecast_source' ), array_slice( array_filter( $source, 'is_array' ), 0, 50 ) ) )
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
				$clean[ $key ] = mb_substr( sanitize_text_field( wp_strip_all_tags( (string) $source[ $key ] ) ), 0, 300 );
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

		// Shoutcast: <stream>/currentsong?sid=1 (the only form the player asks for)
		if ( preg_match( '#/currentsong$#i', $path ) ) {
			return 'sid=1' === $query;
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
