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

		public static function radio_player_callback($atts) {
			extract(
				shortcode_atts(
					[
						'id' => null,
						'url' => null,
						'background' => null,
					],
					$atts
				)
			);

			$post_type = get_post_type($id);
			if ($id && 'streamcast' !== $post_type) {
				return false;
			}

			// Drafts, private and trashed players are shown only to people who can edit them.
			if ($id && 'publish' !== get_post_status($id) && !current_user_can('edit_post', $id)) {
				return false;
			}

			$player_type = streamcast_get_meta($id, 'opt-radio', 'minimal');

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
					$backgroundColor = $background ? esc_attr($background) : self::safe_css(streamcast_get_meta($id, 'bgXaurora', '#000000'), '#000000');
				} elseif ('wooden' === $player_type) {
					$playerWidth = self::safe_css(streamcast_get_meta($id, 'widthXaurora', '100%'), '100%');
					$backgroundColor = $background ? esc_attr($background) : self::safe_css(streamcast_get_meta($id, 'bgXwooden', '#693328'), '#693328');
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
							'name' => esc_attr(streamcast_get_meta($id, 'player_skin', 'mcclean')),
							'width' => 180,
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

