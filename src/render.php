<?php
if ( ! defined( 'ABSPATH' ) ) exit;

if ( class_exists( '\StreamCast\STREAMCAST_Block' ) ) {
	\StreamCast\STREAMCAST_Block::ensure_assets();
}

$id = wp_unique_id( 'streamcast-' );

// The players show the station name and welcome message as text, so markup is never needed.
$streamcast_attributes = $attributes;
foreach ( array( 'stationName', 'welcomeMessage' ) as $streamcast_key ) {
	if ( isset( $streamcast_attributes['radioPlayer'][ $streamcast_key ] ) && is_string( $streamcast_attributes['radioPlayer'][ $streamcast_key ] ) ) {
		$streamcast_attributes['radioPlayer'][ $streamcast_key ] = wp_strip_all_tags( $streamcast_attributes['radioPlayer'][ $streamcast_key ] );
	}
}

// Every player type is drawn by the block's view script from these attributes.
?>
<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $streamcast_attributes ) ); ?>'></div>
