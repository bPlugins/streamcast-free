<?php
if ( ! defined( 'ABSPATH' ) ) exit;

$id = wp_unique_id( 'streamcast-' );

$streamcast_stream_url            = $attributes['radioPlayer']['streamURL'];
$streamcast_stream_port           = $attributes['radioPlayer']['streamPort'];
$streamcast_player_type           = $attributes['radioPlayer']['playerType'];
$streamcast_welcome_message       = $attributes['radioPlayer']['welcomeMessage'];
// The player shows these as text, so markup is never needed (stored XSS)
$streamcast_welcome_message       = is_string( $streamcast_welcome_message ) ? wp_strip_all_tags( $streamcast_welcome_message ) : $streamcast_welcome_message;
$streamcast_skin                  = $attributes['radioPlayer']['skin']['name'];
$streamcast_width                 = $attributes['radioPlayer']['skin']['width'];
$streamcast_height                = $attributes['radioPlayer']['skin']['height'];
$streamcast_player_position       = $attributes['radioPlayer']['playerPosition'];

if ( ! function_exists( 'streamcast_get_player_position_styles' ) ) {
	function streamcast_get_player_position_styles( $id, $playerPosition ) {
		$styles = '';
		if ( $playerPosition === 'center' ) {
			$styles = 'margin: auto; display: block;';
		} elseif ( $playerPosition === 'left' ) {
			$styles = 'margin-left: 0; margin-right: auto;';
		} elseif ( $playerPosition === 'right' ) {
			$styles = 'margin-left: auto; margin-right: 0;';
		}

		return '#' . esc_attr( $id ) . ' .musesStyleReset { ' . $styles . ' }';
	}
}

$streamcast_dynamic_player_styles = streamcast_get_player_position_styles( $id, $streamcast_player_position );

if ( $streamcast_skin !== 'b_circle' && $streamcast_player_type === 'standard' ) {
	$streamcast_station_name          = $attributes['radioPlayer']['stationName'];
	$streamcast_station_name          = is_string( $streamcast_station_name ) ? wp_strip_all_tags( $streamcast_station_name ) : $streamcast_station_name;

	?>
	<div id='<?php echo esc_attr( $id ); ?>'>
		<style>
			<?php echo esc_html( wp_strip_all_tags( $streamcast_dynamic_player_styles ) ); ?>
		</style>
		<script type="text/javascript">
			window.MRP?.insert({
				url: <?php echo wp_json_encode( $streamcast_stream_url ); ?>,
				lang: "en",
				codec: "mp3",
				volume: 65,
				autoplay: false,
				forceHTML5: true,
				welcome: <?php echo wp_json_encode( $streamcast_welcome_message ); ?>,
				jsevents: true,
				buffering: 0,
				wmode: "transparent",
				skin: <?php echo wp_json_encode( $streamcast_skin ); ?>,
				width: <?php echo (int) $streamcast_width; ?>,
				height: <?php echo (int) $streamcast_height; ?>,
				metadataMode: "shoutcast",
				metadataInterval: 15
			});

			var title = <?php echo wp_json_encode( $streamcast_station_name ); ?>;

			window.MRP?.setTitle(title);
		</script>

	</div>
	<?php
} else {
	?>
	<div <?php echo wp_kses_post( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'></div>
<?php }
