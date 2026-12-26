<?php
namespace StreamCast;

if (!defined('ABSPATH')) {
	exit;
}

class STREAMCAST_Main {

	public function __construct() {
		// Include the Composer autoloader if it exists
		if ( file_exists( STREAMCAST_PLUGIN_PATH . 'vendor/autoload.php' ) ) {
			require_once STREAMCAST_PLUGIN_PATH . 'vendor/autoload.php';
		}

		// Require remaining procedural files (not classes/namespaces)
		require_once STREAMCAST_PLUGIN_PATH . 'inc/enable-mime-type.php';
		require_once STREAMCAST_PLUGIN_PATH . 'inc/class-streamcast-functions.php'; // Registers global helper streamcast_get_meta()
		require_once STREAMCAST_PLUGIN_PATH . 'inc/class-streamcast-sidebox.php';

		if (!class_exists('STREAMCAST_STREAMCAST_CSF')) {
			require_once STREAMCAST_PLUGIN_PATH . 'vendor/codestar-framework/codestar-framework.php';
		}

		add_action('streamcast_csf_init', function () {
			require_once STREAMCAST_PLUGIN_PATH . 'inc/class-streamcast-metabox.php';
		});

		// Instantiate autoloaded classes
		new \StreamCast\STREAMCAST_Admin();
		new \StreamCast\STREAMCAST_Block();
		new \StreamCast\STREAMCAST_Shortcode();
		new \StreamCast\AJAX();

		$sidebox = new \StreamCast\STREAMCAST_SideBox();
		$sidebox->register();

		add_action('init', function () {
			do_action('streamcast_csf_init');
		}, 5);
		add_action('admin_enqueue_scripts', [__CLASS__, 'enqueue_admin_assets']);
		add_action('admin_menu', [__CLASS__, 'add_help_pages']);
		// Kept: [stream] is used in posts since 1.0; renaming it would break them. [streamcast_stream] is the prefixed name.
		add_shortcode('stream', [__CLASS__, 'stream_shortcode']);
		add_shortcode('streamcast_stream', [__CLASS__, 'stream_shortcode']);
		add_action('admin_init', [__CLASS__, 'delete_old_data']);
		add_action('admin_init', [__CLASS__, 'redirect_pricing_page']);
		add_filter('plugin_action_links_' . plugin_basename(STREAMCAST_PLUGIN_FILE), [$this, 'add_action_links']);
	}
	
	/**
	 * Once per update: delete the dismissal flag of the promotion banner that 2.4.9 had (the banner is gone).
	 */
	public static function delete_old_data() {
		if ( ! current_user_can( 'manage_options' ) || get_option( 'streamcast_cleanup_version' ) === STREAMCAST_PLUGIN_VERSION ) {
			return;
		}
		delete_metadata( 'user', 0, 'streamcast_promo_banner_dismissed_permanent', '', true );
		update_option( 'streamcast_cleanup_version', STREAMCAST_PLUGIN_VERSION, false );
	}


	/**
	 * Freemius keeps a hidden pricing page (streamcast-pricing) that loads its checkout from api.freemius.com. This free
	 * plugin opens its own pricing tab instead, so nothing is loaded from Freemius before the user opts in.
	 */
	public static function redirect_pricing_page() {
		if ( ! isset( $_GET['page'] ) || 'streamcast-pricing' !== sanitize_key( wp_unslash( $_GET['page'] ) ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return;
		}
		wp_safe_redirect( \StreamCast\Functions::pro_url() );
		exit;
	}

	public static function enqueue_admin_assets($hook) {
		global $typenow;
		if ('streamcast' === $typenow) {
			$post_asset = include STREAMCAST_PLUGIN_PATH . 'build/admin-post.asset.php';
			wp_enqueue_script('streamcast-admin-post-js', STREAMCAST_PLUGIN_DIR . 'build/admin-post.js', $post_asset['dependencies'], STREAMCAST_PLUGIN_VERSION, true);
			wp_set_script_translations('streamcast-admin-post-js', 'streamcast');
			wp_enqueue_style('streamcast-admin-post-css', STREAMCAST_PLUGIN_DIR . 'build/admin-post.css', [], STREAMCAST_PLUGIN_VERSION);
			wp_enqueue_style('streamcast-admin-css', STREAMCAST_PLUGIN_DIR . 'assets/admin.css', [], STREAMCAST_PLUGIN_VERSION); 
			wp_enqueue_script('streamcast-admin-js', STREAMCAST_PLUGIN_DIR . 'assets/admin.js', ['jquery'], STREAMCAST_PLUGIN_VERSION, true);
			wp_localize_script('streamcast-admin-js', 'streamcastAdmin', [
				'copied'     => __('Copied!', 'streamcast'),
				'copyFailed' => __('Press Ctrl+C to copy', 'streamcast'),
			]);
		}

		if ('streamcast_page_streamcast' === $hook) {
			wp_enqueue_style('streamcast-dashboard-css', STREAMCAST_PLUGIN_DIR . 'build/admin-dashboard.css', [], STREAMCAST_PLUGIN_VERSION);

			$asset_file = include STREAMCAST_PLUGIN_PATH . 'build/admin-dashboard.asset.php';
			wp_enqueue_script('streamcast-admin-dashboard', STREAMCAST_PLUGIN_DIR . 'build/admin-dashboard.js', $asset_file['dependencies'], STREAMCAST_PLUGIN_VERSION, true);
			wp_set_script_translations('streamcast-admin-dashboard', 'streamcast');
		}
	}

	public static function add_help_pages()
	{
		add_submenu_page(
			'edit.php?post_type=streamcast',
			__('Demo & Help', 'streamcast'),
			esc_html__('Demo & Help', 'streamcast'),
			'manage_options',
			'streamcast',
			[__CLASS__, 'render_dashboard']
		);
	}

	public static function render_dashboard() {
		?>
		<div id="streamcastAdminDashboardWrapper" data-info='<?php echo esc_attr(wp_json_encode([
			'version' => STREAMCAST_PLUGIN_VERSION,
			'adminUrl' => admin_url(),
			'pluginUrl' => STREAMCAST_PLUGIN_DIR
		])); ?>'></div>
		<?php
	}

	public static function stream_shortcode($atts) {
		$atts = shortcode_atts(
			[
				'url' => '',
				'background' => '',
			],
			$atts
		);

		$url = esc_url((string) $atts['url']);
		if ('' === $url) {
			return '';
		}
		$background = sanitize_hex_color((string) $atts['background']) ?: 'transparent';
		// Each player has its own id, so several [stream] players can be on one page, each with its own background.
		$player_id = wp_unique_id('streamcast-stream-');

		if ( class_exists( '\StreamCast\STREAMCAST_Block' ) ) {
			\StreamCast\STREAMCAST_Block::ensure_assets();

			// The style and the Plyr start-up go through the enqueue API, not <style>/<script> tags.
			\StreamCast\STREAMCAST_Block::add_inline_style(
				'#' . $player_id . ' .plyr__control{margin-right:0 !important;}'
				. '#' . $player_id . ' .plyr--audio .plyr__controls{background:' . $background . ' !important;border-radius:3px !important;}'
			);

			// Plyr starts only on the player this shortcode printed, and any config attribute on it is removed first,
			// so markup typed into a post cannot pass options to Plyr.
			\StreamCast\STREAMCAST_Block::add_inline_script(
				'(function (id) { if (typeof Plyr === "undefined") { return; } var el = document.querySelector("#" + id + " > audio.streamcast-stream-audio"); if (!el || el.plyr) { return; } el.removeAttribute("data-plyr-config"); new Plyr(el, { controls: ["play", "mute", "volume"] }); })(' . wp_json_encode( $player_id ) . ');'
			);
		}

		ob_start();
		?>
		<div id="<?php echo esc_attr($player_id); ?>" class="streamcast-stream" style="width:200px;">
			<audio class="streamcast-stream-audio" controls preload="none">
				<source src="<?php echo esc_url($url); ?>" type="audio/mp3" />
			</audio>
		</div>
		<?php
		return ob_get_clean();
	}

	public function add_action_links($links) {
		$help_link = '<a href="' . esc_url(admin_url('edit.php?post_type=streamcast&page=streamcast')) . '"><span style="color: #f18500; font-weight: 600;">' . esc_html__('Help & Demos', 'streamcast') . '</span></a>';
		$links['help_demos'] = $help_link;
		return $links;
	}

}

