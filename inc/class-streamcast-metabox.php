<?php

if (!defined('ABSPATH')) {
	exit;
}

if (class_exists('STREAMCAST_STREAMCAST_CSF')) {
	// The settings are saved as separate post meta keys (data_type "unserialize"), so this id is not stored.
	$streamcast_prefix = 'streamcast_player';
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
		'fields' => \StreamCast\Functions::with_sanitizers(array(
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
				'placeholder' => 'https://',
				'default' => ''
			),

			array(
				'id' => 'stream_url_echoXaurora',
				'type' => 'text',
				'dependency' => array('opt-radio', 'any', 'echoStream,auroraPlay,wooden'),
				'title' => __('Stream URL', 'streamcast'),
				'desc' => __('Enter a stream URL.', 'streamcast') . '<br/><i>' . __('Important', 'streamcast') . '</i><li>' . __('If your site is secured (https://), the stream URL must be secure (https://) too.', 'streamcast') . '</li>',
				'button_title' => __('Select a .pls file', 'streamcast'),
				'remove_title' => __('Remove pls', 'streamcast'),
				'placeholder' => 'https://',
				'default' => ''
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
				'placeholder' => 'https://',
				'default' => '',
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


			// --- Pro notes ---
			// One per player type: a plain list of the extra settings StreamCast Pro adds
			// for that type. Read-only text with a link to the pricing tab.

			// Minimal
			array(
				'type' => 'content',
				'content' => \StreamCast\Functions::pro_note(array(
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
				'content' => \StreamCast\Functions::pro_note(array(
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
				'content' => \StreamCast\Functions::pro_note(array(
					array(
						'name' => __('Custom artwork', 'streamcast'),
						'desc' => __('Show a station image at 94x94 px.', 'streamcast'),
					),
					array(
						'name' => __('Time & background', 'streamcast'),
						'desc' => __('Hide the play time, and pick this player\'s background colour on this screen. In the free plugin the shortcode\'s background attribute sets it.', 'streamcast'),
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
				'content' => \StreamCast\Functions::pro_note(array(
					array(
						'name' => __('More themes', 'streamcast'),
						'desc' => __('Bittersweet and Lightsea Green, next to the free Dodger Blue theme.', 'streamcast'),
					),
					array(
						'name' => __('Custom branding', 'streamcast'),
						'desc' => __('Your own poster, background image and colours.', 'streamcast'),
					),
				)),
				'dependency' => array('opt-radio', '==', 'ultimate'),
			),

			// EchoStream, AuroraPlay, Wooden
			array(
				'type' => 'content',
				'content' => \StreamCast\Functions::pro_note(array(
					array(
						'name' => __('Images', 'streamcast'),
						'desc' => __('Your own EchoStream background image and AuroraPlay artwork.', 'streamcast'),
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

		))
	));

}






