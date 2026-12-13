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
				version: '2.4.10 - 14 December 2026',
				type: 'Fix',
				list: [
					'<strong>Removed:</strong> The Muses Radio Player and its skins: their licence does not allow them in a GPL plugin, and part of the code was obfuscated. Standard players that used a Muses skin now use the new Classic skin; saved settings are kept.',
					'<strong>Removed:</strong> Pro-only code from the free player (extra Ultimate themes, images, per-element colours, typography, position, auto play and volume). A player saved with Pro settings shows the free look and keeps its settings.',
					'<strong>Removed:</strong> The Freemius "Upgrade" submenu and the lock icons. The settings list what StreamCast Pro adds as plain text.',
					'<strong>Changed:</strong> New players have no demo stream from another site. Until you enter a stream URL, visitors see nothing and editors see a notice.',
					'<strong>Security:</strong> [radio_player] shows only published players that are not password-protected. Colour and size values are checked before they are used in CSS.',
					'<strong>Security:</strong> The title lookup (Fetch From URL) asks only for the title addresses of a saved stream. .pls and .m3u8 uploads must be real playlists.',
					'<strong>Security:</strong> Permission checks in the Codestar framework: settings, icon list, select search and backups.',
					'<strong>Privacy:</strong> The dashboard makes no request to bPlugins servers and loads no Google Fonts. Images are local files.',
					'<strong>Performance:</strong> Player scripts and styles load only on pages that show a player.',
					'<strong>Fix:</strong> [radio_player] uses the "Fetch From URL" setting, several [stream] players work on one page, and [stream] shows no PHP 8.1+ notice.',
					'<strong>Update:</strong> Plyr 3.8.5, React Router 7.18.7 and Immer 11.2.14.',
					'<strong>Tweak:</strong> All texts use the "streamcast" text domain. The readme lists the bundled libraries and external services. Requires WordPress 6.3 and PHP 7.1.',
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
