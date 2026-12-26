<?php
namespace StreamCast;

if ( ! defined( 'ABSPATH' ) ) exit;

class Functions {
	public static function get_meta( $id, $key, $default = null ) {
		$value = get_post_meta( $id, $key, true );
		// Each player setting is one value; anything else (such as an array) falls back to the default.
		if ( ! is_scalar( $value ) ) {
			return $default;
		}
		return $value ?: $default;
	}

	/**
	 * Gives each meta box field without its own sanitize callback one for its type, so only a single value of the
	 * expected kind is saved: one of the field's options, a number, a switch, a URL or plain text.
	 */
	public static function with_sanitizers( $fields ) {
		foreach ( $fields as $i => $field ) {
			if ( empty( $field['id'] ) || empty( $field['type'] ) || isset( $field['sanitize'] ) ) {
				continue;
			}
			$default = isset( $field['default'] ) && is_scalar( $field['default'] ) ? (string) $field['default'] : '';
			$options = isset( $field['options'] ) && is_array( $field['options'] ) ? array_map( 'strval', array_keys( $field['options'] ) ) : array();
			switch ( $field['type'] ) {
				case 'radio':
				case 'select':
				case 'button_set':
					$fields[ $i ]['sanitize'] = static function ( $value ) use ( $options, $default ) {
						return is_scalar( $value ) && in_array( (string) $value, $options, true ) ? (string) $value : $default;
					};
					break;
				case 'number':
				case 'spinner':
					$fields[ $i ]['sanitize'] = static function ( $value ) use ( $default ) {
						return is_scalar( $value ) && is_numeric( $value ) ? (string) ( 0 + $value ) : $default;
					};
					break;
				case 'switcher':
					$fields[ $i ]['sanitize'] = static function ( $value ) {
						return is_scalar( $value ) && in_array( (string) $value, array( '1', 'true', 'on', 'yes' ), true ) ? '1' : '0';
					};
					break;
				default:
					$is_url = false !== strpos( $field['id'], 'url' );
					$fields[ $i ]['sanitize'] = static function ( $value ) use ( $is_url ) {
						if ( ! is_scalar( $value ) ) {
							return '';
						}
						return $is_url ? esc_url_raw( trim( (string) $value ) ) : sanitize_text_field( (string) $value );
					};
			}
		}
		return $fields;
	}

	/**
	 * Where every "see Pro features" link on the edit screen goes: the plugin's own
	 * dashboard pricing tab. Freemius's hosted pricing page is not used, because it
	 * loads remote scripts.
	 */
	public static function pro_url() {
		// The dashboard's pricing tab needs manage_options; other people who can edit players get the public page.
		if ( ! current_user_can( 'manage_options' ) ) {
			return 'https://bplugins.com/products/streamcast-radio-player/pricing/';
		}
		return admin_url( 'edit.php?post_type=streamcast&page=streamcast#/pricing' );
	}

	/**
	 * A short, read-only note naming the extra settings StreamCast Pro adds for the
	 * selected player type. Nothing on the screen is disabled; this only lists what
	 * the Pro plugin offers, with a link to the pricing tab.
	 *
	 * Descriptions ride along as chip tooltips.
	 *
	 * @param array $features List of ['name' => string, 'desc' => string].
	 * @return string
	 */
	public static function pro_note( $features ) {
		if ( empty( $features ) || ! is_array( $features ) ) {
			return '';
		}

		$chips = '';

		foreach ( $features as $feature ) {
			$name = isset( $feature['name'] ) ? $feature['name'] : '';

			if ( '' === $name ) {
				continue;
			}

			$desc   = isset( $feature['desc'] ) ? $feature['desc'] : '';
			$title  = '' !== $desc ? ' title="' . esc_attr( $desc ) . '"' : '';
			$chips .= '<span' . $title . '>' . esc_html( $name ) . '</span>';
		}

		if ( '' === $chips ) {
			return '';
		}

		return '<div class="streamcast-marquee">'
			. '<div class="streamcast-marquee__body">'
				. '<div class="streamcast-marquee__hl">' . esc_html__( 'Available in StreamCast Pro', 'streamcast' ) . '</div>'
				. '<div class="streamcast-marquee__chips">' . $chips . '</div>'
			. '</div>'
			. '<div class="streamcast-marquee__cta">'
				. '<a href="' . esc_url( self::pro_url() ) . '">' . esc_html__( 'See Pro features', 'streamcast' ) . '</a>'
			. '</div>'
		. '</div>';
	}

}

// Short helper for this plugin's own code. It is \StreamCast\streamcast_get_meta(), inside the namespace, as in earlier versions.
function streamcast_get_meta( $id, $key, $default = null ) {
	return \StreamCast\Functions::get_meta( $id, $key, $default );
}
