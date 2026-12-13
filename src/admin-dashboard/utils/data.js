import { __, sprintf } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon } from './icons';
import logoImg from '../images/icon-128x128.png';
import bannerImg from '../images/banner-772x250.png';

const slug = 'streamcast';

export const dashboardInfo = ( info ) => {
	const {
		version,
		adminUrl = '',
		pluginUrl = '',
	} = info;

	return {
		name: 'StreamCast',
		displayName: 'StreamCast - Live Radio Streaming Player',
		description:
			'A simple, accessible, user-friendly and fully customizable radio player for WordPress. You can play iceCast, Shoutcast, Radionomy, Radiojar, RadioCo Live stream in WordPress website using shortcode.',
		slug,
		version,
		adminUrl,
		displayOurPlugins: true,
		media: {
			logo: logoImg,
			banner: bannerImg,
			thumbnail: `${ pluginUrl }assets/overview.svg`,
		},
		pages: {
			org: `https://wordpress.org/plugins/${ slug }/`,
			landing: `https://bplugins.com/products/${ slug }/`,
			docs: `https://bplugins.com/docs/${ slug }/`,
			pricing: `https://bplugins.com/products/${ slug }/pricing`,
			featureRequest: `https://bplugins.com/products/streamcast-radio-player/roadmap-and-ideas/`
		},
		freemius: {
			product_id: '6433',
			plan_id: '10492',
			public_key: 'pk_a19d159db561c020210345da466f1',
		},
		startButton: {
			label: 'Start Now',
			url: `post-new.php?post_type=streamcast`,
		},
	};
};

export const welcomeInfo = ( adminUrl ) => {
	const base = adminUrl ? adminUrl.replace( /\/+$/, '' ) : '';
	return {
		keywords: [ 'Radio', 'Live', 'Stream', 'Shoutcast', 'Icecast' ],
		keywordsLabel: 'Features',
		gettingStarted: {
			tabs: [
				{
					key: 'gutenberg',
					label: 'Gutenberg',
					icon: gutenbergTabIcon,
					steps: [
						{
							num: 1,
							title: 'Add the StreamCast Block',
							body: 'Open the block editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or type <strong>/StreamCast</strong> to find and insert the StreamCast Block.',
							link: {
								url: `${ base }/post-new.php?post_type=page`,
								label: 'Open Editor',
							},
						},
						{
							num: 2,
							title: 'Configure Block Settings',
							body: 'Select the block to open settings in the sidebar. Enter your live stream URL, select stream provider, skin, custom colors, and artwork.',
						},
						{
							num: 3,
							title: 'Publish Page',
							body: 'Publish the page when ready. Your visitors can now play your live radio stream directly from your site.',
						},
					],
				},
				{
					key: 'shortcode',
					label: 'ShortCode',
					icon: shortcodeTabIcon,
					steps: [
						{
							num: 1,
							title: 'Copy StreamCast Shortcode',
							body: 'You can use the shortcode anywhere on your site: <code>[stream url="YOUR_STREAM_URL"]</code>. Customize options like background color by adding attributes.',
						},
						{
							num: 2,
							title: 'Paste Shortcode',
							body: 'Paste the shortcode into any post, page, widget, or page builder template.',
						},
					],
				},
			],
		},
		changelogs: [
			{
				version: '2.4.10 - 13 December 2026',
				type: 'Fix',
				list: [
					'<strong>Removed:</strong> The Pro-only player looks (the Bittersweet and Lightsea Green Ultimate themes, custom artwork, background images, per-element colours, typography and player position) are no longer in the free player code. A player saved with Pro settings shows the free look; its saved settings are kept.',
					'<strong>Changed:</strong> New players no longer come with a demo stream from another site. Until you enter your stream URL, visitors see nothing and editors see a short notice.',
					'<strong>Update:</strong> React Router 7.18.7 and Immer 11.2.14 in the dashboard and block editor scripts.',
					'<strong>Security:</strong> The stream title lookup (Fetch From URL) only asks for the two title addresses of a stream saved in a published post or player, uses wp_safe_remote_get(), and caches each answer for 20 seconds.',
					'<strong>Security:</strong> .pls and .m3u8 uploads are accepted only when the file really is a playlist.',
					'<strong>Security:</strong> Codestar framework: the search in select fields only allows its built-in option types, and backup export, import and reset only work for this plugin\'s own settings panels.',
					'<strong>Security:</strong> Escaped the Help & Demos link in the admin menu.',
					'<strong>Fix:</strong> Several [stream] players on one page each get their own player and background colour.',
					'<strong>Tweak:</strong> The Pro notes, the side column and the readme name exactly what StreamCast Pro adds. The dashboard\'s Free plan lists the features the free plugin has.',
					'<strong>Tweak:</strong> The radio player post type has no front-end pages. Save, Updated and list column texts can be translated.',
					'<strong>Tweak:</strong> Removed unused files: an old stylesheet, PNG icons, the promo icon, the musicPlayer helper and old Advanced player code. Generated build files are no longer kept in the GitHub repository.',
					'<strong>Tweak:</strong> The Advanced player\'s Pro note names only what Pro adds (its background colour picker), and the dashboard says where the background colour is free. The "Fetch From URL" label, the https help text and the Demo & Help menu can be translated.',
					'<strong>Tweak:</strong> The readme lists library versions, explains when the title lookup runs, links to StreamCast\'s own Patchstack disclosure page and to the terms of the share-button networks. Requires WordPress 6.3 or later.',
					'<strong>Removed:</strong> The Muses Radio Player and its skins (their license does not allow them in a GPL plugin). A Standard player that used a Muses skin now uses the new Classic skin at about the same width; B Circle is unchanged and saved settings are kept.',
					'<strong>Security:</strong> [radio_player] shows only published players, and colour and size values are checked before they are used in CSS.',
					'<strong>Security:</strong> [radio_player] also hides password-protected players.',
					'<strong>Security:</strong> Added permission checks to the Codestar options framework.',
					'<strong>Privacy:</strong> The pricing, feature-compare and "Our Plugins" screens are bundled in the plugin; the dashboard makes no request to api.bplugins.com. Default artwork, icon and banner are local files.',
					'<strong>Fix:</strong> Text domain is "streamcast" for every string.',
					'<strong>Fix:</strong> The [radio_player] shortcode now uses the "Fetch From URL" setting of the Advanced, Ultimate, EchoStream, AuroraPlay and Wooden players. Turn it on in the player settings; it is off for existing players, so they look the same.',
					'<strong>Tweak:</strong> Removed the Auto Play and Initial Volume code, which only Pro could set, from the free player. Players start at 65% volume and do not autoplay, as before.',
					'<strong>Tweak:</strong> The Standard player shows the station name you enter; reading the name from the stream is part of Pro for this player.',
					'<strong>Removed:</strong> The "Standard Player Skins" picture from the Demos page.',
					'<strong>Tweak:</strong> The readme lists the live demos on the dashboard page as an external service, and no longer lists AniView, which the plugin never calls.',
					'<strong>Tweak:</strong> The plugin dashboard no longer loads Google Fonts.',
					'<strong>Performance:</strong> The player scripts and styles load only on pages that show a player, not on every page.',
					'<strong>Tweak:</strong> Added "Requires PHP: 7.1" to the plugin header.',
					'<strong>Removed:</strong> The Freemius "Upgrade" submenu. Links to Pro go to the dashboard Pricing tab.',
					'<strong>Tweak:</strong> The player settings list what StreamCast Pro adds as plain text, without lock icons.',
				],
			}
		],
		changelogsLimit: 1,
		changelogsReadMoreLabel: 'View More Changelogs',
		proFeatures: [
			__( 'More Ultimate player themes: Bittersweet and Lightsea Green.', 'streamcast' ),
			__( 'Background images for the Ultimate and EchoStream players, and your own Ultimate poster.', 'streamcast' ),
			__( 'Your own artwork image for the Advanced and AuroraPlay players.', 'streamcast' ),
			__( 'Colours for each part of the player, hover colours and custom Ultimate colours.', 'streamcast' ),
			__( 'Typography for the station name, artist name and time.', 'streamcast' ),
			__( 'Player position (left, center, right) and show or hide the play time.', 'streamcast' ),
			__( 'Autoplay and initial volume.', 'streamcast' ),
			__( 'Standard player with 80+ radio skins.', 'streamcast' ),
		],
	};
};

// Texts of the Feature Compare page: everything in the Free column works in the free plugin.
export const compareHero = {
	eyebrow: __( 'Compare', 'streamcast' ),
	title: __( 'Free vs Pro at a glance', 'streamcast' ),
	description: __( 'Everything in the Free column works in this plugin. The Pro column shows what StreamCast Pro adds.', 'streamcast' ),
};

export const compareCta = {
	title: __( 'Need the Pro features?', 'streamcast' ),
	description: __( 'StreamCast Pro adds more player themes, images, colours, typography and skins, with updates and support.', 'streamcast' ),
	ctaLabel: __( 'See Pro plans', 'streamcast' ),
};

export const demoInfo = {
	allInOneLabel: 'See All Demos',
	allInOneLink: 'https://wpradioplayer.com/demo/all-radio-player/',
	demos: [
		{
			icon: '',
			title: 'Minimal Player (Default)',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-6-minimal-default/',
		},
		{
			icon: '',
			title: 'Ultimate Player',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-1-ultimate-default/',
		},
		{
			icon: '',
			title: 'Ultimate Bittersweet Theme (Pro)',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-2-ultimate-bittersweet-theme/',
		},
		{
			icon: '',
			title: 'Ultimate Lightsea Green Theme (Pro)',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-3-ultimate-lightsea-green-theme/',
		},
		{
			icon: '',
			title: 'Ultimate Custom Color (Pro)',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-4-ultimate-custom-color/',
		},
		{
			icon: '',
			title: 'Ultimate Icecast Station',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-5-ultimate-icecast-station/',
		},
		{
			icon: '',
			title: 'Advanced Default',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-7-advanced-default/',
		},
		{
			icon: '',
			title: 'Advanced Custom Color & Align Right (Pro)',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-8-advanced-custom-color-and-align-right/',
		},
		{
			icon: '',
			title: 'EchoPlayer',
			description: '',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-13/',
		},
		{
			icon: '',
			title: 'AuroraPlay',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-14-aurora-play/',
		},
		{
			icon: '',
			title: 'Wooden Player',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-15-wooden-player/',
		},
	],
};

export const pricingInfo = {
	logo: logoImg, // Optional
	pluginId: 6433,
	planId: 10492,
	licenses: [ 1, 3, null ],
	button: {
		label: 'Buy Now ➜',
	},
	featured: {
		selected: 3, // choose from licenses item
	},
};

/**
 * Copy of https://api.bplugins.com/wp-json/bpl/v1/products/6433 with only what the Pricing and Feature Compare
 * pages read. It is bundled so the pages need no request to another server. Refresh it when plans or prices change.
 * The checkout always shows the real price.
 */
export const productInfo = {
    "id": "6433",
    "plans": [
        {
            "id": "10491",
            "name": "free",
            "title": "Free",
            "description": null,
            "features": [
                {
                    "title": "Standard Stream Support (SHOUTcast, Icecast, Other)"
                },
                {
                    "title": "Gutenberg Block Support"
                },
                {
                    "title": "ShortCode to use StreamCast anywhere"
                },
                {
                    "title": "Minimal Player"
                },
                {
                    "title": "Standard Player (Classic and B Circle skins)"
                },
                {
                    "title": "Advanced Player"
                },
                {
                    "title": "Ultimate Player"
                },
                {
                    "title": "AuroraPlay"
                },
                {
                    "title": "EchoStream Player"
                },
                {
                    "title": "Wooden Player"
                },
                {
                    "title": "Fetch Station Name from URL"
                },
                {
                    "title": "Full Metadata Fetching (Artist &amp; Track Name)"
                },
                {
                    "title": "Audio Visualizer"
                },
                {
                    "title": "Background Color (EchoStream, AuroraPlay, Wooden and the shortcode background attribute)"
                },
                {
                    "title": "Responsive Player Layouts"
                }
            ]
        },
        {
            "id": "10492",
            "name": "pro",
            "title": "Pro",
            "description": "",
            "pricing": [
                {
                    "licenses": 1,
                    "monthly": 4.99,
                    "annual": 49.99,
                    "lifetime": 99.99
                },
                {
                    "licenses": 3,
                    "monthly": 8.99,
                    "annual": 83.88,
                    "lifetime": 259.99
                },
                {
                    "licenses": 5,
                    "monthly": 12.99,
                    "annual": 119.88,
                    "lifetime": 359.99
                },
                {
                    "licenses": null,
                    "monthly": 33.99,
                    "annual": 323.88,
                    "lifetime": 979.99
                }
            ],
            "features": [
                {
                    "title": "Standard Stream Support (SHOUTcast, Icecast, Other)"
                },
                {
                    "title": "Gutenberg Block Support"
                },
                {
                    "title": "ShortCode to use StreamCast anywhere"
                },
                {
                    "title": "Minimal Player"
                },
                {
                    "title": "Standard Player (80+ Radio Skins)"
                },
                {
                    "title": "Advanced Player"
                },
                {
                    "title": "Ultimate Player"
                },
                {
                    "title": "AuroraPlay"
                },
                {
                    "title": "EchoStream Player"
                },
                {
                    "title": "Wooden Player"
                },
                {
                    "title": "Responsive Player Layouts"
                },
                {
                    "title": "Player Position (Left, Center, Right)"
                },
                {
                    "title": "Auto Play &amp; Initial Volume Control"
                },
                {
                    "title": "Fetch Station Name from URL"
                },
                {
                    "title": "Full Metadata Fetching (Artist &amp; Track Name)"
                },
                {
                    "title": "Custom Artwork Image (94x94 px)"
                },
                {
                    "title": "Show/Hide Play Time"
                },
                {
                    "title": "Background Color (EchoStream, AuroraPlay, Wooden and the shortcode background attribute)"
                },
                {
                    "title": "Background Color Picker for the Advanced Player"
                },
                {
                    "title": "Background Image Support"
                },
                {
                    "title": "Custom Branding (Poster Image)"
                },
                {
                    "title": "Audio Visualizer"
                },
                {
                    "title": "More Ultimate Themes (Bittersweet, Lightsea Green)"
                },
                {
                    "title": "Custom Color Overlays (Visualizer &amp; Buttons)"
                },
                {
                    "title": "Advanced Color Control for UI Elements"
                },
                {
                    "title": "Hover Background Colors &amp; Styles"
                },
                {
                    "title": "Typography Control (Station Name &amp; Artist Name)"
                },
                {
                    "title": "Station Name Typography (Font Control)"
                },
                {
                    "title": "Timestamp Typography &amp; Color"
                },
                {
                    "title": "Vintage Textures &amp; Custom Premium Textures"
                },
                {
                    "title": "Player Metadata &amp; Timestamp Styling"
                },
                {
                    "title": "Hover Effects"
                },
                {
                    "title": "Priority Expert Support"
                }
            ]
        },
        {
            "id": "13418",
            "name": "proplus",
            "title": "Pro +",
            "description": null,
            "pricing": [
                {
                    "licenses": 3,
                    "monthly": 13.99,
                    "annual": 131.88,
                    "lifetime": 399.99
                }
            ],
            "features": [
                {
                    "title": "Standard Stream Support (SHOUTcast, Icecast, Other)"
                },
                {
                    "title": "Gutenberg Block Support"
                },
                {
                    "title": "ShortCode to use StreamCast anywhere"
                },
                {
                    "title": "Minimal Player"
                },
                {
                    "title": "Standard Player (80+ Radio Skins)"
                },
                {
                    "title": "Advanced Player"
                },
                {
                    "title": "Ultimate Player"
                },
                {
                    "title": "AuroraPlay"
                },
                {
                    "title": "EchoStream Player"
                },
                {
                    "title": "Wooden Player"
                },
                {
                    "title": "Responsive Player Layouts"
                },
                {
                    "title": "Player Position (Left, Center, Right)"
                },
                {
                    "title": "Auto Play &amp; Initial Volume Control"
                },
                {
                    "title": "Fetch Station Name from URL"
                },
                {
                    "title": "Full Metadata Fetching (Artist &amp; Track Name)"
                },
                {
                    "title": "Custom Artwork Image (94x94 px)"
                },
                {
                    "title": "Show/Hide Play Time"
                },
                {
                    "title": "Background Color (EchoStream, AuroraPlay, Wooden and the shortcode background attribute)"
                },
                {
                    "title": "Background Color Picker for the Advanced Player"
                },
                {
                    "title": "Background Image Support"
                },
                {
                    "title": "Custom Branding (Poster Image)"
                },
                {
                    "title": "Audio Visualizer"
                },
                {
                    "title": "More Ultimate Themes (Bittersweet, Lightsea Green)"
                },
                {
                    "title": "Custom Color Overlays (Visualizer &amp; Buttons)"
                },
                {
                    "title": "Advanced Color Control for UI Elements"
                },
                {
                    "title": "Hover Background Colors &amp; Styles"
                },
                {
                    "title": "Typography Control (Station Name &amp; Artist Name)"
                },
                {
                    "title": "Station Name Typography (Font Control)"
                },
                {
                    "title": "Timestamp Typography &amp; Color"
                },
                {
                    "title": "Vintage Textures &amp; Custom Premium Textures"
                },
                {
                    "title": "Player Metadata &amp; Timestamp Styling"
                },
                {
                    "title": "Hover Effects"
                },
                {
                    "title": "Priority Expert Support"
                }
            ]
        },
        {
            "id": "13419",
            "name": "developer",
            "title": "Developer",
            "description": "Description text goes here.",
            "pricing": [
                {
                    "licenses": null,
                    "monthly": 53.99,
                    "annual": 515.88,
                    "lifetime": 1549.99
                }
            ],
            "features": [
                {
                    "title": "Standard Stream Support (SHOUTcast, Icecast, Other)"
                },
                {
                    "title": "Gutenberg Block Support"
                },
                {
                    "title": "ShortCode to use StreamCast anywhere"
                },
                {
                    "title": "Minimal Player"
                },
                {
                    "title": "Standard Player (80+ Radio Skins)"
                },
                {
                    "title": "Advanced Player"
                },
                {
                    "title": "Ultimate Player"
                }
            ]
        }
    ]
};
