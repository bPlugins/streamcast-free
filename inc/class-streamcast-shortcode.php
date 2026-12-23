<?php
namespace StreamCast;

if ( ! defined( 'ABSPATH' ) ) exit;

class STREAMCAST_Shortcode {
	public function __construct() {
		// Kept: [radio_player] is used in posts since 1.0; renaming it would break them. [streamcast_player] is the prefixed name.
		add_shortcode('radio_player', [__CLASS__, 'radio_player_callback']);
		add_shortcode('streamcast_player', [__CLASS__, 'radio_player_callback']);
	}

	/**
	 * Allow only a width such as 450px, 100%, 30rem or calc(100% - 20px); a plain number means pixels. Anything
	 * else falls back to the default. The same check runs in the block (src/utils/safeCss.js).
	 */
	public static function safe_width($value, $fallback = '') {
		$value = is_scalar($value) ? trim((string) $value) : '';
		$length = '\d{1,5}(?:\.\d{1,3})?(?:px|%|em|rem|vw|vh|ch)?';
		$patterns = [
			'~^' . $length . '$~i',
			'~^(?:auto|max-content|min-content|fit-content)$~i',
			'~^calc\(\s*' . $length . '(?:\s*[-+*/]\s*' . $length . ')*\s*\)$~i',
		];
		foreach ($patterns as $pattern) {
			if (preg_match($pattern, $value)) {
				return preg_match('/^\d+(?:\.\d+)?$/', $value) ? $value . 'px' : $value;
			}
		}
		return $fallback;
	}

	/**
	 * Allow only a colour: #hex, rgb()/rgba()/hsl()/hsla(), a colour name or transparent, or a colour of the theme
	 * palette. Anything else falls back to the default. The same check runs in the block (src/utils/safeCss.js).
	 */
	public static function safe_color($value, $fallback = '') {
		$value = is_string($value) ? trim($value) : '';
		$patterns = [
			'/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i',
			'~^(?:rgb|rgba|hsl|hsla)\((?:[\d.\s%,/+-]|deg|turn|rad)+\)$~i',
			'/^[a-z]{3,30}$/i',
			'/^var\(--wp--preset--color--[a-z0-9-]+\)$/i',
		];
		foreach ($patterns as $pattern) {
			if (preg_match($pattern, $value)) {
				return $value;
			}
		}
		return $fallback;
	}

	/**
	 * Width of the Classic player for a player saved with one of the removed Muses skins,
	 * so the player keeps about the size it had. 180 when the skin is unknown.
	 */
	public static function classic_width($skin) {
		$widths = [
			'mcclean' => 180, 'radiovoz' => 220, 'faredirfare' => 269, 'tweety' => 189, 'compact' => 191,
			'cassette' => 200, 'repvku-100' => 100, 'darkconsole' => 190, 'tiny' => 130, 'universelle' => 155,
			'uuskin' => 166, 'e76' => 130, 'original' => 329, 'arvyskin' => 560, 'eastanbul' => 467, 'substream' => 180,
			'banita' => 110, 'listen-live' => 250, 'easyplay' => 231, 'stockblue' => 476, 'largebayfm' => 451,
			'simple-blue' => 300, 'simple-gray' => 300, 'simple-green' => 300, 'simple-orange' => 300,
			'simple-red' => 300, 'simple-violet' => 300, 'scradio' => 160, 'repvku-115' => 115, 'rb1' => 250,
			'tandem-115' => 115, 'simcha-232-toggle' => 232, 'simcha-232' => 232, 'simcha-320' => 320, 'kplayer' => 220,
			'appy' => 250, 'blueberry' => 338, 'oldradio' => 205, 'oldradio-christmas' => 205, 'oldstereo' => 318,
			'xm' => 234, 'abrahadabra' => 100, 'abrahadabra2' => 100, 'wmp' => 386, 'radioport' => 700, 'alberto' => 250,
			'ff' => 288, 'neon' => 240, 'player-stm' => 128, 'neonslim' => 501, 'greyslim' => 494, 'demon' => 468,
			'xavi' => 250, 'xavi2' => 95, 'xavi3' => 250, 'minimal' => 220, 'grind' => 400, 'cpr-180' => 180,
			'ammascota' => 290, 'miniradio' => 275, 'myradio' => 262, 'terawhite' => 255, 'kelabu-yellow' => 253,
			'cristal' => 300, 'bintang' => 300, 'tatarradiosi' => 418, 'redsradiosml' => 500, 'bogusblue' => 660,
			'bones' => 341, 'combat' => 675, 'dragonblues' => 400, 'lemon' => 410, 'limed' => 397, 'longtail' => 498,
			'pinhead' => 421, 'retro' => 669, 'silvertune' => 200, 'testskin' => 189, 'retromatic' => 700,
			'retromaticsmall' => 298, 'e90' => 190, 'shmusic' => 300, 'brujulalatina' => 330, 'adn' => 700,
		];
		return isset($widths[$skin]) ? $widths[$skin] : 180;
	}

	/**
	 * A saved text value as plain text, without markup.
	 */
	private static function text($value) {
		return is_scalar($value) ? sanitize_text_field((string) $value) : '';
	}

	public static function radio_player_callback($atts) {
		$atts = shortcode_atts(
			[
				'id' => null,
				'url' => null,
				'background' => null,
			],
			$atts
		);
		$id = $atts['id'];
		$url = $atts['url'];
		$background = $atts['background'];

		$post_type = get_post_type($id);
		if ($id && 'streamcast' !== $post_type) {
			return false;
		}

		// Drafts, private and trashed players are shown only to people who can edit them.
		if ($id && 'publish' !== get_post_status($id) && !current_user_can('edit_post', $id)) {
			return false;
		}

		// A password-protected player stays hidden until its password is entered, like a password-protected post.
		if ($id && post_password_required($id)) {
			return false;
		}

		$player_type = streamcast_get_meta($id, 'opt-radio', 'minimal');
		$skin_name = (string) streamcast_get_meta($id, 'player_skin', 'classic');

		// 1. Determine dynamic values based on player type and metabox. Text goes into the block as plain text: the
		// block prints it as JSON and the players show it as text, so it is not HTML-escaped here.
		$streamURL = $url ? esc_url_raw($url) : esc_url_raw(streamcast_get_meta($id, 'stream_url', ''));
		$stationName = self::text(streamcast_get_meta($id, 'station_name', __('Station Name', 'streamcast')));
		$welcomeMsg = self::text(streamcast_get_meta($id, 'welcome_msgs', __('Welcome Message', 'streamcast')));
		$artWork = ''; // Default from block.json.
		$backgroundColor = $background ? self::safe_color($background, '#f09f8b') : self::safe_color(streamcast_get_meta($id, 'background', '#f09f8b'), '#f09f8b');
		$playerWidth = self::safe_width(streamcast_get_meta($id, 'playerWidth', '100%'), '100%');

		if ('ultimate' === $player_type) {
			$stationName = self::text(streamcast_get_meta($id, 'radioName', __('Station Name', 'streamcast')));
			$streamURL = $url ? esc_url_raw($url) : esc_url_raw(streamcast_get_meta($id, 'streamURL', ''));
		} elseif (in_array($player_type, ['auroraPlay', 'echoStream', 'wooden'], true)) {
			$stationName = self::text(streamcast_get_meta($id, 'station_name_echoXauroraXwooden', __('Hello London', 'streamcast')));
			$welcomeMsg = self::text(streamcast_get_meta($id, 'welcomeMsg_echoXaurora', '106.2'));
			$streamURL = $url ? esc_url_raw($url) : esc_url_raw(streamcast_get_meta($id, 'stream_url_echoXaurora', ''));
			if ('auroraPlay' === $player_type) {
				$playerWidth = self::safe_width(streamcast_get_meta($id, 'widthXaurora', '100%'), '100%');
				$backgroundColor = $background ? self::safe_color($background, '#000000') : self::safe_color(streamcast_get_meta($id, 'bgXaurora', '#000000'), '#000000');
			} elseif ('wooden' === $player_type) {
				$playerWidth = self::safe_width(streamcast_get_meta($id, 'widthXaurora', '100%'), '100%');
				$backgroundColor = $background ? self::safe_color($background, '#693328') : self::safe_color(streamcast_get_meta($id, 'bgXwooden', '#693328'), '#693328');
			} else {
				$playerWidth = self::safe_width(streamcast_get_meta($id, 'widthXecho', '450px'), '450px');
			}
		}

		// 2. Construct the block array with attrs matching block.json structure.
		$block = [
			'blockName' => 'scb/streamcast-block',
			'attrs' => [
				'radioPlayer' => [
					'playerType' => $player_type === 'plyr' ? 'minimal' : $player_type,
					'streamURL' => $streamURL,
					'streamProvider' => self::text(streamcast_get_meta($id, 'streamProvider', 'shout-cast')),
					'streamPort' => (int) streamcast_get_meta($id, 'streamPort', 8000),
					'streamMountPoint' => self::text(streamcast_get_meta($id, 'streamMountPoint', '')),
					// "Fetch From URL" is a free setting of the Advanced, Ultimate, EchoStream, AuroraPlay and Wooden players.
					'fetchNameFromUrl' => in_array($player_type, ['advanced', 'ultimate', 'echoStream', 'auroraPlay', 'wooden'], true) && (bool) streamcast_get_meta($id, 'fetchNameFromUrl', false),
					'stationName' => $stationName,
					'welcomeMessage' => $welcomeMsg,
					'artWork' => $artWork,
					'showTime' => true,
					'playerPosition' => 'center',
					'skin' => [
						'name' => self::text($skin_name),
						'width' => self::classic_width($skin_name),
						'height' => 60,
					],
				],
				'radioStyles' => [
					'playerWidth' => $playerWidth,
					'ultimate' => [
						'playerColors' => 'theme',
						'playerTheme' => 'dodgerBlue',
						'playerOverlayColor' => 'rgba(15,17,21,0.5)',
						'thumbnailBorderColor' => 'rgba(255, 255, 255, 0.2)',
						'contentColor' => '#fff',
						'buttonHoverColor' => 'orangered',
						'progressActiveColor' => 'orangered',
						'visualizerColor' => 'orangered',
						'playerBackgroundImg' => '',
						'posterImg' => [],
					],
					'echoStream' => [
						'bgImg' => [],
						'blur' => (int) streamcast_get_meta($id, 'blur_effect', 7),
					],
					'backgroundColor' => $backgroundColor,
					'stationName' => [
						'color' => '#fff',
						'hoverColor' => '',
						'typo' => [
							'fontSize' => ['desktop' => 18],
							'fontFamily' => 'Default',
						],
						'bgColor' => '#50241b',
						'hoverBgColor' => '',
					],
					'artistFmName' => [
						'color' => '#fff',
						'typo' => [
							'fontSize' => ['desktop' => 15],
							'fontFamily' => 'Default',
						],
					],
					'contentColor' => self::safe_color(streamcast_get_meta($id, 'contentColorEchoXauroraXwooden', '#fff'), '#fff'),
					'playBtnColor' => 'red',
					'timeStamp' => [
						'color' => '#fff',
						'hoverColor' => '',
						'typo' => [
							'fontSize' => ['desktop' => 18],
							'fontFamily' => 'Default',
						],
						'bgColor' => '#50241b',
						'hoverBgColor' => '',
					],
				],
			],
			'innerBlocks' => [],
			'innerHTML' => '',
			'innerContent' => [],
		];

		return render_block($block);
	}
}
