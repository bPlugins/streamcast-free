<?php
if ( ! defined( 'ABSPATH' ) ) exit;

if ( class_exists( '\StreamCast\STREAMCAST_Block' ) ) {
	\StreamCast\STREAMCAST_Block::ensure_assets();
}

$id = wp_unique_id( 'streamcast-' );

// A player without a stream address shows nothing to visitors, and a short note to people who can edit it.
$streamcast_url = isset( $attributes['radioPlayer']['streamURL'] ) && is_string( $attributes['radioPlayer']['streamURL'] ) ? trim( $attributes['radioPlayer']['streamURL'] ) : '';
if ( '' === $streamcast_url ) {
	if ( current_user_can( 'edit_posts' ) ) {
		printf(
			'<div %1$s><p>%2$s</p></div>',
			wp_kses_post( get_block_wrapper_attributes() ),
			esc_html__( 'StreamCast: enter your stream URL in the player settings.', 'streamcast' )
		);
	}
	return;
}

// The players show the station name and welcome message as text, so markup is never needed.
$streamcast_attributes = $attributes;
foreach ( array( 'stationName', 'welcomeMessage' ) as $streamcast_key ) {
	if ( isset( $streamcast_attributes['radioPlayer'][ $streamcast_key ] ) && is_string( $streamcast_attributes['radioPlayer'][ $streamcast_key ] ) ) {
		$streamcast_attributes['radioPlayer'][ $streamcast_key ] = wp_strip_all_tags( $streamcast_attributes['radioPlayer'][ $streamcast_key ] );
	}
}

// Colours and the width go into a style sheet, so only a real colour or width is kept (the same checks as the
// shortcode and the block's view script).
if ( class_exists( '\\StreamCast\\STREAMCAST_Shortcode' ) && isset( $streamcast_attributes['radioStyles'] ) && is_array( $streamcast_attributes['radioStyles'] ) ) {
	$streamcast_styles = &$streamcast_attributes['radioStyles'];
	foreach ( array( 'backgroundColor' => '#f09f8b', 'contentColor' => '#fff' ) as $streamcast_key => $streamcast_default ) {
		if ( isset( $streamcast_styles[ $streamcast_key ] ) ) {
			$streamcast_styles[ $streamcast_key ] = \StreamCast\STREAMCAST_Shortcode::safe_color( $streamcast_styles[ $streamcast_key ], $streamcast_default );
		}
	}
	if ( isset( $streamcast_styles['playerWidth'] ) ) {
		$streamcast_styles['playerWidth'] = \StreamCast\STREAMCAST_Shortcode::safe_width( $streamcast_styles['playerWidth'], '100%' );
	}
	unset( $streamcast_styles );
}

// Every player type is drawn by the block's view script from these attributes.
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-post-id='<?php echo esc_attr( (int) get_the_ID() ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $streamcast_attributes, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT ) ); ?>'></div>
