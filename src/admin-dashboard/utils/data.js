import { __, sprintf } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon } from './icons';
import standardSkinsImg from '../images/standard-skins.png';
import logoImg from '../images/icon-128x128.png';
import bannerImg from '../images/banner-772x250.png';

const slug = 'streamcast';

export const dashboardInfo = ( info ) => {
	const {
		version,
		isPremium,
		hasPro,
		adminUrl = '',
		pluginUrl = '',
	} = info;

	const proSuffix = isPremium ? ' Pro' : '';

	return {
		name: `StreamCast${ proSuffix }`,
		displayName: `StreamCast${ proSuffix } - Live Radio Streaming Player`,
		description:
			'A simple, accessible, user-friendly and fully customizable radio player for WordPress. You can play iceCast, Shoutcast, Radionomy, Radiojar, RadioCo Live stream in WordPress website using shortcode.',
		slug,
		version,
		isPremium,
		hasPro,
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
				version: '2.4.10 - 12 December 2026',
				type: 'Fix',
				list: [
					'<strong>Security:</strong> The player no longer loads anything from muses.org: the Standard player skins are bundled with the plugin and the statistics reporting is turned off.',
					'<strong>Security:</strong> [radio_player] shows only published players, and colour and size values are checked before they are used in CSS.',
					'<strong>Security:</strong> Added permission checks to the Codestar options framework.',
					'<strong>Privacy:</strong> The pricing, feature-compare and "Our Plugins" screens are bundled in the plugin; the dashboard makes no request to api.bplugins.com. Default artwork, icon and banner are local files.',
					'<strong>Removed:</strong> The sale banner and the admin promo notice.',
					'<strong>Fix:</strong> Text domain is "streamcast" for every string.',
					'<strong>Fix:</strong> The [radio_player] shortcode now uses the "Fetch From URL" setting of the Advanced, Ultimate, EchoStream, AuroraPlay and Wooden players. Turn it on in the player settings; it is off for existing players, so they look the same.',
					'<strong>Tweak:</strong> Removed the Auto Play and Initial Volume code, which only Pro could set, from the free player. Players start at 65% volume and do not autoplay, as before.',
					'<strong>Tweak:</strong> The Standard player shows the station name you enter; reading the name from the stream is part of Pro for this player.',
					'<strong>Tweak:</strong> The "Standard Player Skins" picture on the dashboard page is now part of the plugin instead of loading from an image host.',
					'<strong>Tweak:</strong> The readme lists the live demos on the dashboard page as an external service, and no longer lists AniView, which the plugin never calls.',
					'<strong>Tweak:</strong> The plugin dashboard no longer loads Google Fonts.',
					'<strong>Tweak:</strong> Added "Requires PHP: 7.1" to the plugin header.',
				],
			},
			{
				version: '2.4.7 - 27 October 2026',
				type: 'Fix',
				list: [
					'<strong>Security:</strong> Completed the SSRF fix from 2.4.6 (CVE-2026-62030).',
					"<strong>Security:</strong> Fixed a stored XSS in the Standard player's title and welcome message.",
					'<strong>Fix:</strong> Restored now-playing metadata for streams on ports like 8000.',
					"<strong>Fix:</strong> Fixed the Standard player's B Circle skin not loading (broken since 2.4.0).",
					'<strong>Tweak:</strong> Resolved WordPress Plugin Check warnings.',
				],
			},
			{
				version: '2.4.6 - 15 October 2026',
				type: 'Fix',
				list: [
					'<strong>Fix:</strong> Server-Side Request Forgery (SSRF) vulnerability in the stream metadata AJAX endpoint.',
				],
			},
		],
		changelogsLimit: 3,
		changelogsReadMoreLabel: 'View More Changelogs',
		proFeatures: [
			__(
				'Customize You Player with some awesome options',
				'streamcast'
			),
			__(
				'Enhance your player using 85+ radio player skins.',
				'streamcast'
			),
			__(
				'Works great with Shoutcast, Icecast, and other compatible streaming servers.',
				'streamcast'
			),
			__(
				'This plugin creates ShortCode for Each radio. So that you can play radio anywhere without coding.',
				'streamcast'
			),
			__(
				'Collect Stream Name or Title or Artist Name from you streaming name.',
				'streamcast'
			),
			__(
				'Alignment your player like left, center, right.',
				'streamcast'
			),
			__(
				'Set image for player background, player poster or art image.',
				'streamcast'
			),
		],
	};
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
			title: 'Standard Player Skins (80+ Skins)',
			type: 'image',
			url: standardSkinsImg,
		},
		{
			icon: '',
			title: 'Ultimate Player (Customized)',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-1-ultimate-default/',
		},
		{
			icon: '',
			title: 'Ultimate Bittersweet Theme',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-2-ultimate-bittersweet-theme/',
		},
		{
			icon: '',
			title: 'Ultimate Lightsea Green Theme',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-3-ultimate-lightsea-green-theme/',
		},
		{
			icon: '',
			title: 'Ultimate Custom Color',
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
			title: 'Advanced Custom Color & Align Right',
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
                    "title": "Background Color Styling"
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
                    "title": "Advanced Themes (Dodger Blue, Bittersweet)"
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
                    "title": "Background Color Styling"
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
                    "title": "Advanced Themes (Dodger Blue, Bittersweet)"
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
