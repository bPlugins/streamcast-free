<?php
namespace StreamCast;

if ( ! defined( 'ABSPATH' ) ) exit;

class Functions {
	public static function get_meta( $id, $key, $default = null ) {
		$value = get_post_meta( $id, $key, true );
		return $value ?: $default;
	}

	/**
	 * Where every "see Pro features" link on the edit screen goes: the plugin's own
	 * dashboard pricing tab. Freemius's hosted pricing page is not used, because it
	 * loads remote scripts.
	 */
	public static function pro_url() {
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

	/**
	 * Old name of pro_note(), kept so existing callers keep working.
	 *
	 * @param array $features List of ['name' => string, 'desc' => string].
	 * @return string
	 */
	public static function shut_marquee( $features ) {
		return self::pro_note( $features );
	}

}

// Short helper for this plugin's own code. It is \StreamCast\streamcast_get_meta(), inside the namespace, as in earlier versions.
function streamcast_get_meta( $id, $key, $default = null ) {
	return \StreamCast\Functions::get_meta( $id, $key, $default );
}
