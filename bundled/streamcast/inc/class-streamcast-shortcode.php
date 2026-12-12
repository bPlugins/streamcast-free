<?php
namespace StreamCast;

if ( ! defined( 'ABSPATH' ) ) exit;

if (!class_exists('STREAMCAST_Shortcode')) {
	class STREAMCAST_Shortcode {
		public function __construct() {
			add_shortcode('radio_player', [__CLASS__, 'radio_player_callback']);
		}

		/**
		 * Allow only plain CSS values (colours, lengths); anything that could break out of a declaration falls back to the default.
		 */
		public static function safe_css($value, $fallback = '') {
			$value = is_scalar($value) ? trim((string) $value) : '';
			if ('' === $value || preg_match('~[{}<>;\\\\"\x27`]|/\*|@import|url\(|expression\(|javascript:~i', $value)) {
				return $fallback;
			}
			return $value;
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

			// 1. Determine dynamic values based on player type and metabox.
			$streamURL = $url ? esc_url($url) : esc_url(streamcast_get_meta($id, 'stream_url', 'https://media-ssl.musicradio.com/HeartLondon'));
			$stationName = esc_html(streamcast_get_meta($id, 'station_name', __('Station Name', 'streamcast')));
			$welcomeMsg = esc_html(streamcast_get_meta($id, 'welcome_msgs', __('Welcome Message', 'streamcast')));
			$artWork = ''; // Default from block.json.
			$backgroundColor = $background ? self::safe_css($background, '#f09f8b') : self::safe_css(streamcast_get_meta($id, 'background', '#f09f8b'), '#f09f8b');
			$playerWidth = self::safe_css(streamcast_get_meta($id, 'playerWidth', '100%'), '100%');

			if ('ultimate' === $player_type) {
				$stationName = esc_html(streamcast_get_meta($id, 'radioName', __('Station Name', 'streamcast')));
				$streamURL = $url ? esc_url($url) : esc_url(streamcast_get_meta($id, 'streamURL', 'http://s5-webradio.antenne.de/antenne?icy=https'));
				$artWork = STREAMCAST_PLUGIN_DIR . 'public/images/ultimate-poster.png';
			} elseif (in_array($player_type, ['auroraPlay', 'echoStream', 'wooden'], true)) {
				$stationName = esc_html(streamcast_get_meta($id, 'station_name_echoXauroraXwooden', __('Hello London', 'streamcast')));
				$welcomeMsg = esc_html(streamcast_get_meta($id, 'welcomeMsg_echoXaurora', '106.2'));
				$streamURL = $url ? esc_url($url) : esc_url(streamcast_get_meta($id, 'stream_url_echoXaurora', 'https://media-ssl.musicradio.com/HeartLondon'));
				if ('auroraPlay' === $player_type) {
					$artWork = STREAMCAST_PLUGIN_DIR . 'public/images/radio-bg.jpg';
					$playerWidth = self::safe_css(streamcast_get_meta($id, 'widthXaurora', '100%'), '100%');
					$backgroundColor = $background ? self::safe_css($background, '#000000') : self::safe_css(streamcast_get_meta($id, 'bgXaurora', '#000000'), '#000000');
				} elseif ('wooden' === $player_type) {
					$playerWidth = self::safe_css(streamcast_get_meta($id, 'widthXaurora', '100%'), '100%');
					$backgroundColor = $background ? self::safe_css($background, '#693328') : self::safe_css(streamcast_get_meta($id, 'bgXwooden', '#693328'), '#693328');
				} else {
					$playerWidth = self::safe_css(streamcast_get_meta($id, 'widthXecho', '450px'), '450px');
				}
			}

			// 2. Construct the block array with attrs matching block.json structure.
			$block = [
				'blockName' => 'scb/streamcast-block',
				'attrs' => [
					'radioPlayer' => [
						'playerType' => $player_type === 'plyr' ? 'minimal' : $player_type,
						'streamURL' => $streamURL,
						'streamProvider' => esc_attr(streamcast_get_meta($id, 'streamProvider', 'shout-cast')),
						'streamPort' => (int) streamcast_get_meta($id, 'streamPort', 8000),
						'streamMountPoint' => esc_attr(streamcast_get_meta($id, 'streamMountPoint', '')),
						// "Fetch From URL" is a free setting of the Advanced, Ultimate, EchoStream, AuroraPlay and Wooden players.
						'fetchNameFromUrl' => in_array($player_type, ['advanced', 'ultimate', 'echoStream', 'auroraPlay', 'wooden'], true) && (bool) streamcast_get_meta($id, 'fetchNameFromUrl', false),
						'stationName' => $stationName,
						'welcomeMessage' => $welcomeMsg,
						'artWork' => $artWork,
						'showTime' => true,
						'playerPosition' => 'center',
						'skin' => [
							'name' => esc_attr($skin_name),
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
							'contentColor' => self::safe_css(streamcast_get_meta($id, 'contentColor', '#fff'), '#fff'),
							'buttonHoverColor' => 'orangered',
							'progressActiveColor' => 'orangered',
							'visualizerColor' => 'orangered',
							'playerBackgroundImg' => '',
							'posterImg' => [
								'url' => STREAMCAST_PLUGIN_DIR . 'public/images/ultimate-poster.png',
							],
						],
						'echoStream' => [
							'bgImg' => [
								'url' => STREAMCAST_PLUGIN_DIR . 'public/images/radio-bg.jpg',
							],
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
						'contentColor' => self::safe_css(streamcast_get_meta($id, 'contentColorEchoXauroraXwooden', '#fff'), '#fff'),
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
					'css' => wp_strip_all_tags((string) streamcast_get_meta($id, 'custom_css', '/* Your Custom CSS here */')),
				],
				'innerBlocks' => [],
				'innerHTML' => '',
				'innerContent' => [],
			];

			return render_block($block);
		}
	}
}

