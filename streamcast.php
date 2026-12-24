<?php

/*
 * Plugin Name: StreamCast – bring live radio to your site with a sleek player
 * Plugin URI:  https://bplugins.com/products/streamcast-radio-player/
 * Description: Play iceCast, Shoutcast, Radioco and other live streams in WordPress.
 * Version: 2.4.11
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Requires at least: 6.3
 * Requires PHP: 7.1
 * Text Domain:  streamcast
 * Domain Path:  /languages
 */

// ABS PATH
if (!defined('ABSPATH'))
    exit;


// StreamCast Pro (or an older free copy) checks str_fs(), so both names are checked here.
if (function_exists('streamcast_fs') || function_exists('str_fs')) {
    (function_exists('streamcast_fs') ? streamcast_fs() : str_fs())->set_basename(false, __FILE__);
} else {
    // Some Setup
    define('STREAMCAST_PLUGIN_DIR', plugin_dir_url(__FILE__));
    define('STREAMCAST_PLUGIN_PATH', plugin_dir_path(__FILE__));
    define('STREAMCAST_PLUGIN_VERSION', '2.4.11');
    define('STREAMCAST_PLUGIN_FILE', __FILE__);

    function streamcast_fs()
    {
        global $streamcast_fs;
        if (!isset($streamcast_fs)) {

            // Include Freemius SDK.
            require_once dirname(__FILE__) . '/vendor/freemius/start.php';
            $streamcast_fs = fs_dynamic_init(array(
                'id' => '6433',
                'slug' => 'streamcast',
                'type' => 'plugin',
                'public_key' => 'pk_a19d159db561c020210345da466f1',
                'is_premium' => false,
                'menu' => array(
                    'slug' => 'edit.php?post_type=streamcast',
                    'first-path' => 'edit.php?post_type=streamcast&page=streamcast#/dashboard',
                    'support' => false,
                    'contact' => false,
                    'affiliation' => false,
                    // Freemius's own pricing page loads remote scripts; the dashboard has the pricing table.
                    'pricing' => false,
                ),
                'is_live' => true,
            ));
        }
        return $streamcast_fs;
    }

    // Kept: the old name of streamcast_fs(). StreamCast Pro checks function_exists( 'str_fs' ) to hand over to
    // one copy; without it both copies would load together.
    function str_fs() // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedFunctionFound -- kept for StreamCast Pro, see above.
    {
        return streamcast_fs();
    }

    // Init Freemius.
    streamcast_fs();

    // Freemius's notices (the opt-in reminder and account messages) show only on StreamCast's own screens and on
    // the Plugins screen, not on every admin page.
    streamcast_fs()->add_filter('show_admin_notice', function ($show, $msg) {
        if (!$show || !function_exists('get_current_screen')) {
            return $show;
        }
        $screen = get_current_screen();
        if (!$screen) {
            return $show;
        }
        return in_array($screen->id, array('plugins', 'plugins-network'), true) || 'streamcast' === $screen->post_type;
    }, 10, 2);

    // Freemius forgets a "Skip" when the plugin is activated again and shows the opt-in once more. The choice is
    // read before Freemius's own activation code (priority 10) and given back after it.
    $streamcast_activate_hook = 'activate_' . plugin_basename(__FILE__);
    add_action($streamcast_activate_hook, function () {
        $GLOBALS['streamcast_fs_skipped'] = streamcast_fs()->is_anonymous();
    }, 5);
    add_action($streamcast_activate_hook, function () {
        if (!empty($GLOBALS['streamcast_fs_skipped']) && !streamcast_fs()->is_registered() && !streamcast_fs()->is_anonymous()) {
            streamcast_fs()->skip_connection();
        }
        // Activated with WP-CLI: no one is waiting in the browser, so the next admin page is not sent to the opt-in.
        if (defined('WP_CLI') && WP_CLI) {
            delete_transient('fs_plugin_streamcast_activated');
        }
    }, 20);

    // Only the first activation on a site opens the opt-in page; later activations stay on the Plugins screen.
    streamcast_fs()->add_filter('redirect_on_activation', function ($redirect) {
        if (get_option('streamcast_fs_redirected')) {
            return false;
        }
        update_option('streamcast_fs_redirected', 1, false);
        return $redirect;
    });

    // Signal that SDK was initiated.
    do_action('streamcast_fs_loaded');
    // Old name of the hook above, kept for code that still listens to it.
    do_action_deprecated('str_fs_loaded', array(), '2.4.11', 'streamcast_fs_loaded'); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound

    // Load main plugin class
    require_once plugin_dir_path(__FILE__) . 'inc/class-streamcast-main.php';
    // Initialize
    new \StreamCast\STREAMCAST_Main();

}
