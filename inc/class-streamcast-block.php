<?php
namespace StreamCast;

if ( ! defined( 'ABSPATH' ) ) exit;

class STREAMCAST_Block {
	public function __construct() {
		add_action('init', [__CLASS__, 'onInit']);
		add_action('enqueue_block_assets', [__CLASS__, 'scb_enqueue_block_assets']);
	}
	public static function onInit() {
		register_block_type(STREAMCAST_PLUGIN_PATH . '/build');
	}

	/**
	 * Editor: always. Front end: only when the page shows a player.
	 * A player found in the queried posts loads its files with the page; a player
	 * placed elsewhere (widget, template, page builder) loads them from
	 * ensure_assets() when it renders.
	 */
	public static function scb_enqueue_block_assets() {
		if ( is_admin() || self::page_has_player() ) {
			self::enqueue_assets();
		}
	}

	public static function page_has_player() {
		global $wp_query;
		if ( empty( $wp_query ) || empty( $wp_query->posts ) ) {
			return false;
		}
		foreach ( $wp_query->posts as $post ) {
			if ( ! $post instanceof \WP_Post ) {
				continue;
			}
			if ( has_block( 'scb/streamcast-block', $post ) || has_shortcode( $post->post_content, 'radio_player' ) || has_shortcode( $post->post_content, 'streamcast_player' ) || has_shortcode( $post->post_content, 'stream' ) || has_shortcode( $post->post_content, 'streamcast_stream' ) ) {
				return true;
			}
		}
		return false;
	}

	// Called by the block render and the shortcodes.
	public static function ensure_assets() {
		if ( ! wp_script_is( 'streamcast-player', 'enqueued' ) ) {
			self::enqueue_assets();
		}
	}

	/**
	 * Add CSS through wp_add_inline_style() instead of printing a <style> tag.
	 * Added after the head, WordPress prints it with the late styles in the footer.
	 */
	public static function add_inline_style( $css ) {
		static $count = 0;
		$css = trim( wp_strip_all_tags( (string) $css ) );
		if ( '' === $css ) {
			return;
		}
		$handle = 'streamcast-inline' . ( $count ? '-' . $count : '' );
		if ( wp_style_is( $handle, 'done' ) ) {
			$count++;
			$handle = 'streamcast-inline-' . $count;
		}
		if ( ! wp_style_is( $handle, 'registered' ) ) {
			wp_register_style( $handle, false, array(), STREAMCAST_PLUGIN_VERSION );
		}
		wp_add_inline_style( $handle, $css );
		wp_enqueue_style( $handle );
	}

	/**
	 * Add JavaScript that runs after the player script, through the enqueue API.
	 */
	public static function add_inline_script( $js ) {
		if ( wp_script_is( 'streamcast-player', 'done' ) ) {
			wp_print_inline_script_tag( $js );
			return;
		}
		wp_add_inline_script( 'streamcast-player', $js );
	}

	public static function enqueue_assets() {
		// Plyr 3.8.5's own stylesheet, unmodified, then the player styles of StreamCast.
		wp_register_style('streamcast-plyr', STREAMCAST_PLUGIN_DIR . 'assets/vendor/plyr/plyr.css', array(), '3.8.5');
		// Plyr's fullscreen fallback class is not scoped to its player; keep it from moving other elements that use it.
		wp_add_inline_style('streamcast-plyr', ':not(.plyr).plyr--fullscreen-fallback{position:static!important;inset:auto!important;z-index:auto!important;width:auto!important;height:auto!important}');
		wp_enqueue_style('streamcast-radio', STREAMCAST_PLUGIN_DIR . 'public/css/radio.css', array('streamcast-plyr'), STREAMCAST_PLUGIN_VERSION, 'all');
		wp_enqueue_script('streamcast-player', STREAMCAST_PLUGIN_DIR . 'public/js/streamcast-final.js', array(), STREAMCAST_PLUGIN_VERSION, true);

		$data = array(
			'ajaxUrl' => admin_url('admin-ajax.php'),
			'plyrSvg' => STREAMCAST_PLUGIN_DIR . 'assets/vendor/plyr/plyr.svg',
			'plyrBlankVideo' => STREAMCAST_PLUGIN_DIR . 'assets/vendor/plyr/blank.mp4',
			'nonce' => wp_create_nonce('streamcast_fetch_nonce'),
		);
		if ( is_admin() ) {
			// The pricing tab of the dashboard needs manage_options; other people get the public pricing page.
			$data['pricingUrl'] = current_user_can( 'manage_options' ) ? admin_url( 'edit.php?post_type=streamcast&page=streamcast#/pricing' ) : 'https://bplugins.com/products/streamcast-radio-player/pricing/';
		}

		// Pass data to JavaScript.
		wp_localize_script('scb-streamcast-block-editor-script', 'streamcastData', $data);
		wp_localize_script('scb-streamcast-block-view-script', 'streamcastData', $data);
		wp_localize_script('streamcast-player', 'streamcastData', $data);
	}

}
