<?php

if (!defined('ABSPATH')) {
	exit;
}

if (class_exists('STREAMCAST_STREAMCAST_CSF')) {
	$streamcast_prefix = 'sc_';
	$streamcast_post_type = 'streamcast';


	// Create a metabox
	\STREAMCAST_STREAMCAST_CSF::createMetabox($streamcast_prefix, array(
		'title' => __('Radio Player Configuration', 'streamcast'),
		'post_type' => $streamcast_post_type,
		'data_type' => 'unserialize',
		'context' => 'normal',
	));


	\STREAMCAST_STREAMCAST_CSF::createSection($streamcast_prefix, array(
		'title' => __('Required fields are marked with an * (asterisk)', 'streamcast'),
		'fields' => array(
			array(
				'id' => 'opt-radio',
				'type' => 'radio',
				'title' => __('Radio Player Type*', 'streamcast'),
				'desc' => __('You must choose radio player type first to get related settings fields.', 'streamcast'),
				'options' => array(
					'minimal' => __('Minimal', 'streamcast'),
					'standard' => __('Standard', 'streamcast'),
					'advanced' => __('Advanced', 'streamcast'),
					'ultimate' => __('Ultimate', 'streamcast'),
					'echoStream' => __('EchoStream', 'streamcast'),
					'auroraPlay' => __('AuroraPlay', 'streamcast'),
					"wooden" => __("Wooden", 'streamcast')
				),
				'default' => 'minimal',
				'inline' => true,
			),

			array(
				'id' => 'stream_url',
				'type' => 'text',
				'dependency' => array('opt-radio|opt-radio|opt-radio|opt-radio', '!=|!=|!=|!=', 'ultimate|echoStream|auroraPlay|wooden'),
				'title' => __('Stream URL*', 'streamcast'),
				'button_title' => __('Add or Upload File', 'streamcast'),
				'remove_title' => __('Remove Mp3', 'streamcast'),
				'default' => 'https://media-ssl.musicradio.com/HeartLondon'
			),

			array(
				'id' => 'stream_url_echoXaurora',
				'type' => 'text',
				'dependency' => array('opt-radio', 'any', 'echoStream,auroraPlay,wooden'),
				'title' => __('Stream URL', 'streamcast'),
				'desc' => 'Enter a stream url. <br/><i>Important</i><li>If your site is secured ( https://) then the stream url must be secure (https://)</li> ',
				'button_title' => __('Select a .pls file', 'streamcast'),
				'remove_title' => __('Remove pls', 'streamcast'),
				'default' => "https://media-ssl.musicradio.com/HeartLondon"
			),

			array(
				'id' => 'station_name',
				'type' => 'text',
				'dependency' => array('opt-radio|opt-radio|opt-radio|opt-radio|opt-radio', '!=|!=|!=|!=|!=', 'minimal|ultimate|echoStream|auroraPlay|wooden'),
				'default' => 'Station Name',
				'title' => __('Station Name*', 'streamcast'),
			),

			array(
				'id' => 'station_name_echoXauroraXwooden',
				'type' => 'text',
				'dependency' => array('opt-radio', 'any', 'echoStream,auroraPlay,wooden'),
				'title' => __('Station Name*', 'streamcast'),
				'default' => 'Hello London',
			),

			array(
				'id' => 'welcome_msgs',
				'type' => 'text',
				'dependency' => array('opt-radio|opt-radio|opt-radio|opt-radio|opt-radio', '!=|!=|!=|!=|!=', 'minimal|ultimate|echoStream|auroraPlay|wooden'),
				'default' => "Welcome Message",
				'title' => __('Welcome Message*', 'streamcast'),
			),

			array(
				'id' => 'welcomeMsg_echoXaurora',
				'type' => 'text',
				'dependency' => array('opt-radio', 'any', 'echoStream,auroraPlay'),
				'title' => __('Artist/Fm Name*', 'streamcast'),
				'default' => '106.2',
			),

			array(
				'id' => 'widthXaurora',
				'type' => 'text',
				'dependency' => array('opt-radio', 'any', 'auroraPlay,wooden'),
				'title' => __('Player Width', 'streamcast'),
				'default' => '100%',
			),

			array(
				'id' => 'widthXecho',
				'type' => 'text',
				'dependency' => array('opt-radio', '==', 'echoStream'),
				'title' => __('Player Width', 'streamcast'),
				'default' => '450px',
			),

			array(
				'id' => 'player_skin',
				'type' => 'select',
				'title' => __('Skin', 'streamcast'),
				'default' => 'classic',
				'dependency' => array('opt-radio', '==', 'standard'),
				'desc' => __('Players saved with an older skin use the Classic skin.', 'streamcast'),
				'options' => array(
					'classic' => __('Classic', 'streamcast'),
					'b_circle' => __('B Circle', 'streamcast'),
				)
			),

			// Ultimate
			array(
				'id' => 'streamProvider',
				'type' => 'button_set',
				'title' => __('Stream Provider*', 'streamcast'),
				'options' => array(
					'shout-cast' => __('SHOUT cast', 'streamcast'),
					'ice-cast' => __('Ice cast', 'streamcast'),
					'other' => __('Other', 'streamcast')
				),
				'default' => 'shout-cast',
				'dependency' => array('opt-radio', '==', 'ultimate'),
			),

			array(
				'id' => 'streamURL',
				'type' => 'text',
				'title' => __('Stream URL *', 'streamcast'),
				'default' => 'http://s5-webradio.antenne.de/antenne?icy=https',
				'dependency' => array('opt-radio', '==', 'ultimate'),
			),

			array(
				'id' => 'streamPort',
				'type' => 'number',
				'title' => __('Stream Port *', 'streamcast'),
				'default' => '8009',
				'dependency' => array('opt-radio|streamProvider', '==|!=', 'ultimate|other'),
			),

			array(
				'id' => 'streamMountPoint',
				'type' => 'text',
				'title' => __('Stream Mount Point *', 'streamcast'),
				'dependency' => array('streamProvider|opt-radio', '==|==', 'ice-cast|ultimate'),
				'default' => '/stream',
			),

			array(
				'id' => 'radioName',
				'type' => 'text',
				'title' => __('Station Name', 'streamcast'),
				'default' => 'Station Name',
				'dependency' => array('opt-radio', '==', 'ultimate'),
			),

			// Customization
			array(
				'id' => 'playerWidth',
				'type' => 'text',
				'title' => __('Player Width', 'streamcast'),
				'default' => '100%',
				'dependency' => array('opt-radio', '==', 'ultimate'),
			),

			array(
				'id' => 'contentColor',
				'type' => 'color',
				'title' => __('Content Color', 'streamcast'),
				'dependency' => array('playerColors|opt-radio', '==|==', 'custom|ultimate'),
				'default' => '#fff',
			),

			array(
				'id' => 'blur_effect',
				'type' => 'spinner',
				'dependency' => array('opt-radio', '==', 'echoStream'),
				'title' => __('Blur Effect', 'streamcast'),
				'default' => 7,
				'min' => 0,
				'max' => 100,
				'unit' => 'px',
			),

			array(
				'id' => 'bgXaurora',
				'type' => 'color',
				'dependency' => array('opt-radio', '==', 'auroraPlay'),
				'title' => __('Background Color', 'streamcast'),
				'default' => '#000000',
			),

			array(
				'id' => 'bgXwooden',
				'type' => 'color',
				'dependency' => array('opt-radio', '==', 'wooden'),
				'title' => __('Background Color', 'streamcast'),
				'default' => '#693328',
			),

			array(
				'id' => 'contentColorEchoXauroraXwooden',
				'type' => 'color',
				'dependency' => array('opt-radio', 'any', 'echoStream,auroraPlay,wooden'),
				'title' => __('Content Color', 'streamcast'),
				'default' => '#ffffff',
			),

			array(
				'id' => 'fetchNameFromUrl',
				'type' => 'switcher',
				'title' => __('Fetch From URL', 'streamcast'),
				'desc' => __('Show the station name that the stream sends instead of the name above. The welcome message is not shown then.', 'streamcast'),
				'default' => false,
				'dependency' => array('opt-radio', 'any', 'advanced,ultimate,echoStream,auroraPlay,wooden'),
			),


			// --- Shut marquees ---
			// One per player type: how many settings that type cannot reach in this build.
			// These state a fact and link out; the side column's Pro card carries the
			// pitch, so nothing here repeats it.

			// Minimal
			array(
				'type' => 'content',
				'content' => \StreamCast\Functions::shut_marquee(array(
					array(
						'name' => __('Custom CSS', 'streamcast'),
						'desc' => __('Add your own styles to match your site.', 'streamcast'),
					),
					array(
						'name' => __('Player Position', 'streamcast'),
						'desc' => __('Align the player left, center, or right.', 'streamcast'),
					),
				)),
				'dependency' => array('opt-radio', '==', 'minimal'),
			),

			// Standard
			array(
				'type' => 'content',
				'content' => \StreamCast\Functions::shut_marquee(array(
					array(
						'name' => __('Auto play & volume', 'streamcast'),
						'desc' => __('Start playing automatically at a preset volume.', 'streamcast'),
					),
					array(
						'name' => __('Fetch name from URL', 'streamcast'),
						'desc' => __('Read the station name from the stream itself.', 'streamcast'),
					),
					array(
						'name' => __('Custom CSS', 'streamcast'),
						'desc' => __('Add your own styles to match your site.', 'streamcast'),
					),
					array(
						'name' => __('Player Position', 'streamcast'),
						'desc' => __('Align the player left, center, or right.', 'streamcast'),
					),
				)),
				'dependency' => array('opt-radio', '==', 'standard'),
			),

			// Advanced
			array(
				'type' => 'content',
				'content' => \StreamCast\Functions::shut_marquee(array(
					array(
						'name' => __('Custom artwork', 'streamcast'),
						'desc' => __('Show a station image at 94x94 px.', 'streamcast'),
					),
					array(
						'name' => __('Timestamp & background', 'streamcast'),
						'desc' => __('Display duration and recolor the layout.', 'streamcast'),
					),
					array(
						'name' => __('Auto play & volume', 'streamcast'),
						'desc' => __('Start playing automatically at a preset volume.', 'streamcast'),
					),
				)),
				'dependency' => array('opt-radio', '==', 'advanced'),
			),

			// Ultimate
			array(
				'type' => 'content',
				'content' => \StreamCast\Functions::shut_marquee(array(
					array(
						'name' => __('Visualizer', 'streamcast'),
						'desc' => __('Live audio waves while the stream plays.', 'streamcast'),
					),
					array(
						'name' => __('Advanced themes', 'streamcast'),
						'desc' => __('Dodger Blue, Bittersweet, and more.', 'streamcast'),
					),
					array(
						'name' => __('Custom branding', 'streamcast'),
						'desc' => __('Poster art, background image, and color overlays.', 'streamcast'),
					),
					array(
						'name' => __('Full metadata fetching', 'streamcast'),
						'desc' => __('More details from the stream in the player.', 'streamcast'),
					),
				)),
				'dependency' => array('opt-radio', '==', 'ultimate'),
			),

			// EchoStream, AuroraPlay, Wooden
			array(
				'type' => 'content',
				'content' => \StreamCast\Functions::shut_marquee(array(
					array(
						'name' => __('Background & blur', 'streamcast'),
						'desc' => __('Set a background image with a blur treatment.', 'streamcast'),
					),
					array(
						'name' => __('Detailed styling', 'streamcast'),
						'desc' => __('Recolor station name, artist name, and hover states.', 'streamcast'),
					),
					array(
						'name' => __('Timestamp styling', 'streamcast'),
						'desc' => __('Wooden only -- timestamp and hover backgrounds.', 'streamcast'),
					),
				)),
				'dependency' => array('opt-radio', 'any', 'echoStream,auroraPlay,wooden'),
			),

		)
	));

}






