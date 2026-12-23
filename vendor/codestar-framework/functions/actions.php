<?php if ( ! defined( 'ABSPATH' ) ) { die; } // Cannot access directly.
/**
 *
 * Only a registered options panel of this site, edited by someone allowed to manage options.
 * (bPlugins hardening: the stock framework only checked the nonce and accepted any option name.)
 *
 */
// bPlugins change: the icon picker (Font Awesome) and the Chosen AJAX search were removed with those libraries;
// no field in this plugin uses them.
if ( ! function_exists( 'streamcast_csf_can_manage_unique' ) ) {
  function streamcast_csf_can_manage_unique( $unique ) {
    if ( ! current_user_can( 'manage_options' ) ) {
      return false;
    }
    return ! empty( $unique ) && class_exists( 'STREAMCAST_STREAMCAST_CSF' ) && isset( STREAMCAST_STREAMCAST_CSF::$args['admin_options'][ $unique ] );
  }
}
/**
 *
 * Export
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 */
if ( ! function_exists( 'streamcast_csf_export' ) ) {
  function streamcast_csf_export() {

    $nonce  = ( ! empty( $_GET[ 'nonce' ] ) ) ? sanitize_text_field( wp_unslash( $_GET[ 'nonce' ] ) ) : '';
    $unique = ( ! empty( $_GET[ 'unique' ] ) ) ? sanitize_text_field( wp_unslash( $_GET[ 'unique' ] ) ) : '';

    if ( ! wp_verify_nonce( $nonce, 'streamcast_csf_backup_nonce' ) ) {
      die( esc_html__( 'Error: Invalid nonce verification.', 'streamcast' ) );
    }

    if ( ! streamcast_csf_can_manage_unique( $unique ) ) {
      die( esc_html__( 'Error: Invalid key.', 'streamcast' ) );
    }

    // Export
    header('Content-Type: application/json');
    header('Content-disposition: attachment; filename=backup-'. gmdate( 'd-m-Y' ) .'.json');
    header('Content-Transfer-Encoding: binary');
    header('Pragma: no-cache');
    header('Expires: 0');

    echo wp_json_encode( get_option( $unique ) );

    die();

  }
  add_action( 'wp_ajax_streamcast-csf-export', 'streamcast_csf_export' );
}

/**
 *
 * Import Ajax
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 */
if ( ! function_exists( 'streamcast_csf_import_ajax' ) ) {
  function streamcast_csf_import_ajax() {

    $nonce  = ( ! empty( $_POST[ 'nonce' ] ) && is_string( $_POST[ 'nonce' ] ) ) ? sanitize_text_field( wp_unslash( $_POST[ 'nonce' ] ) ) : '';
    $unique = ( ! empty( $_POST[ 'unique' ] ) && is_string( $_POST[ 'unique' ] ) ) ? sanitize_text_field( wp_unslash( $_POST[ 'unique' ] ) ) : '';

    if ( ! wp_verify_nonce( $nonce, 'streamcast_csf_backup_nonce' ) ) {
      wp_send_json_error( array( 'error' => esc_html__( 'Error: Invalid nonce verification.', 'streamcast' ) ) );
    }

    if ( ! streamcast_csf_can_manage_unique( $unique ) ) {
      wp_send_json_error( array( 'error' => esc_html__( 'Error: Invalid key.', 'streamcast' ) ) );
    }

    // bPlugins change: read after the nonce and permission checks; only a JSON string is accepted (an array
    // used to stop the request with a PHP error), unslashed before it is decoded and sanitized.
    $data = ( ! empty( $_POST[ 'data' ] ) && is_string( $_POST[ 'data' ] ) ) ? wp_kses_post_deep( json_decode( trim( wp_unslash( $_POST[ 'data' ] ) ), true ) ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- decoded, then sanitized with wp_kses_post_deep().

    if ( empty( $data ) || ! is_array( $data ) ) {
      wp_send_json_error( array( 'error' => esc_html__( 'Error: The response is not a valid JSON response.', 'streamcast' ) ) );
    }

    // Success
    update_option( $unique, $data );

    wp_send_json_success();

  }
  add_action( 'wp_ajax_streamcast-csf-import', 'streamcast_csf_import_ajax' );
}

/**
 *
 * Reset Ajax
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 */
if ( ! function_exists( 'streamcast_csf_reset_ajax' ) ) {
  function streamcast_csf_reset_ajax() {

    $nonce  = ( ! empty( $_POST[ 'nonce' ] ) ) ? sanitize_text_field( wp_unslash( $_POST[ 'nonce' ] ) ) : '';
    $unique = ( ! empty( $_POST[ 'unique' ] ) ) ? sanitize_text_field( wp_unslash( $_POST[ 'unique' ] ) ) : '';

    if ( ! wp_verify_nonce( $nonce, 'streamcast_csf_backup_nonce' ) ) {
      wp_send_json_error( array( 'error' => esc_html__( 'Error: Invalid nonce verification.', 'streamcast' ) ) );
    }

    if ( ! streamcast_csf_can_manage_unique( $unique ) ) {
      wp_send_json_error( array( 'error' => esc_html__( 'Error: Invalid key.', 'streamcast' ) ) );
    }

    // Success
    delete_option( $unique );

    wp_send_json_success();

  }
  add_action( 'wp_ajax_streamcast-csf-reset', 'streamcast_csf_reset_ajax' );
}
