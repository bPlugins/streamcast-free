import { __, sprintf } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon } from './icons';
import logoImg from '../images/icon-128x128.png';
import bannerImg from '../images/banner-772x250.png';

const slug = 'streamcast';

export const dashboardInfo = ( info ) => {
	const { version, adminUrl = '', pluginUrl = '' } = info;

	return {
		name: 'StreamCast',
		displayName: __( 'StreamCast - Live Radio Streaming Player', 'streamcast' ),
		description: __( 'A simple, accessible, user-friendly and fully customizable radio player for WordPress. You can play iceCast, Shoutcast, Radionomy, Radiojar, RadioCo Live stream in WordPress website using shortcode.', 'streamcast' ),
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
			featureRequest: `https://bplugins.com/products/streamcast-radio-player/roadmap-and-ideas/`,
		},
		freemius: {
			product_id: '6433',
			plan_id: '10492',
			public_key: 'pk_a19d159db561c020210345da466f1',
		},
		startButton: {
			label: __( 'Start Now', 'streamcast' ),
			url: `post-new.php?post_type=streamcast`,
		},
	};
};

export const welcomeInfo = ( adminUrl ) => {
	const base = adminUrl ? adminUrl.replace( /\/+$/, '' ) : '';
	return {
		keywords: [ __( 'Radio', 'streamcast' ), __( 'Live', 'streamcast' ), __( 'Stream', 'streamcast' ), 'Shoutcast', 'Icecast' ],
		keywordsLabel: __( 'Features', 'streamcast' ),
		gettingStarted: {
			tabs: [
				{
					key: 'gutenberg',
					label: __( 'Gutenberg', 'streamcast' ),
					icon: gutenbergTabIcon,
					steps: [
						{
							num: 1,
							title: __( 'Add the StreamCast Block', 'streamcast' ),
							body: __( 'Open the block editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or type <strong>/StreamCast</strong> to find and insert the StreamCast Block.', 'streamcast' ),
							link: {
								url: `${ base }/post-new.php?post_type=page`,
								label: __( 'Open Editor', 'streamcast' ),
							},
						},
						{
							num: 2,
							title: __( 'Configure Block Settings', 'streamcast' ),
							body: __( 'Select the block to open settings in the sidebar. Enter your live stream URL, then choose the stream provider, skin, width and colours.', 'streamcast' ),
						},
						{
							num: 3,
							title: __( 'Publish Page', 'streamcast' ),
							body: __( 'Publish the page when ready. Your visitors can now play your live radio stream directly from your site.', 'streamcast' ),
						},
					],
				},
				{
					key: 'shortcode',
					label: __( 'ShortCode', 'streamcast' ),
					icon: shortcodeTabIcon,
					steps: [
						{
							num: 1,
							title: __( 'Copy StreamCast Shortcode', 'streamcast' ),
							body: __( 'You can use the shortcode anywhere on your site: <code>[stream url="YOUR_STREAM_URL"]</code>. Customize options like background color by adding attributes.', 'streamcast' ),
						},
						{
							num: 2,
							title: __( 'Paste Shortcode', 'streamcast' ),
							body: __( 'Paste the shortcode into any post, page, widget, or page builder template.', 'streamcast' ),
						},
					],
				},
			],
		},
		changelogs: [
			{
				version: '2.4.11 - 23 December 2026',
				type: 'Fix',
				list: [
					'<strong>Security:</strong> Block and shortcode colours and widths accept only real colour and size values. Player data is encoded safely, so a quote in a station name no longer stops the players. The title lookup rejects malformed requests, uses only 200 answers and remembers failed lookups for a minute.',
					'<strong>Security:</strong> The bundled Codestar framework escapes its output and reads form data safely. Its unused parts (Font Awesome, flatpickr, Chosen and unused option types) are removed.',
					'<strong>Privacy:</strong> The B Circle skin, [stream] and .pls playlists connect to the stream only when Play is pressed.',
					'<strong>Changed:</strong> Freemius opens its opt-in page only on the first activation and shows its notice only on the Plugins and StreamCast screens.',
					'<strong>Changed:</strong> New shortcode names [streamcast_player] and [streamcast_stream]. [radio_player] and [stream] keep working.',
					'<strong>Changed:</strong> The default ON AIR and play/pause images are redrawn by bPlugins (GPLv2 or later).',
					'<strong>Removed:</strong> The bundled background image with a radio brand logo, the crown icons, unused code and styles, and a duplicate old Plyr stylesheet.',
					'<strong>Fix:</strong> Several Ultimate and B Circle players work on one page, B Circle stops downloading when paused, Ultimate adds the port to the right place, EchoStream text stays readable on the default background, and the Our Plugins tab works on WordPress 6.3.',
					'<strong>Update:</strong> Freemius 2.13.5, Immer 11.2.16 and React Router 7.18.8. All texts can be translated.',
				],
			},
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
			},
		],
		changelogsLimit: 1,
		changelogsReadMoreLabel: __( 'View More Changelogs', 'streamcast' ),
		proFeatures: [
			__(
				'More Ultimate player themes: Bittersweet and Lightsea Green.',
				'streamcast'
			),
			__(
				'Background images for the Ultimate and EchoStream players, and your own Ultimate poster.',
				'streamcast'
			),
			__(
				'Your own artwork image for the Advanced and AuroraPlay players.',
				'streamcast'
			),
			__(
				'Colours for each part of the player, hover colours and custom Ultimate colours.',
				'streamcast'
			),
			__(
				'Typography for the station name, artist name and time.',
				'streamcast'
			),
			__(
				'Player position (left, center, right) and show or hide the play time.',
				'streamcast'
			),
			__( 'Autoplay and initial volume.', 'streamcast' ),
			__( 'Standard player with 80+ radio skins.', 'streamcast' ),
		],
	};
};

// Texts of the Feature Compare page: everything in the Free column works in the free plugin.
export const compareHero = {
	eyebrow: __( 'Compare', 'streamcast' ),
	title: __( 'Free vs Pro at a glance', 'streamcast' ),
	description: __(
		'Everything in the Free column works in this plugin. The Pro column shows what StreamCast Pro adds.',
		'streamcast'
	),
};

export const compareCta = {
	title: __( 'Need the Pro features?', 'streamcast' ),
	description: __(
		'StreamCast Pro adds more player themes, images, colours, typography and skins, with updates and support.',
		'streamcast'
	),
	ctaLabel: __( 'See Pro plans', 'streamcast' ),
};

export const demoInfo = {
	allInOneLabel: __( 'See All Demos', 'streamcast' ),
	allInOneLink: 'https://wpradioplayer.com/demo/all-radio-player/',
	demos: [
		{
			icon: '',
			title: __( 'Minimal Player (Default)', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-6-minimal-default/',
		},
		{
			icon: '',
			title: __( 'Ultimate Player', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-1-ultimate-default/',
		},
		{
			icon: '',
			title: __( 'Ultimate Bittersweet Theme (Pro)', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-2-ultimate-bittersweet-theme/',
		},
		{
			icon: '',
			title: __( 'Ultimate Lightsea Green Theme (Pro)', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-3-ultimate-lightsea-green-theme/',
		},
		{
			icon: '',
			title: __( 'Ultimate Custom Color (Pro)', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-4-ultimate-custom-color/',
		},
		{
			icon: '',
			title: __( 'Ultimate Icecast Station', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-5-ultimate-icecast-station/',
		},
		{
			icon: '',
			title: __( 'Advanced Default', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-7-advanced-default/',
		},
		{
			icon: '',
			title: __( 'Advanced Custom Color & Align Right (Pro)', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-8-advanced-custom-color-and-align-right/',
		},
		{
			icon: '',
			title: __( 'EchoPlayer', 'streamcast' ),
			description: '',
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-13/',
		},
		{
			icon: '',
			title: __( 'AuroraPlay', 'streamcast' ),
			type: 'iframe',
			url: 'https://wpradioplayer.com/demo/demo-14-aurora-play/',
		},
		{
			icon: '',
			title: __( 'Wooden Player', 'streamcast' ),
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
		label: __( 'Buy Now ➜', 'streamcast' ),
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
	id: '6433',
	plans: [
		{
			id: '10491',
			name: 'free',
			title: __( 'Free', 'streamcast' ),
			description: null,
			features: [
				{
					title: __( 'Standard Stream Support (SHOUTcast, Icecast, Other)', 'streamcast' ),
				},
				{
					title: __( 'Gutenberg Block Support', 'streamcast' ),
				},
				{
					title: __( 'ShortCode to use StreamCast anywhere', 'streamcast' ),
				},
				{
					title: __( 'Minimal Player', 'streamcast' ),
				},
				{
					title: __( 'Standard Player (Classic and B Circle skins)', 'streamcast' ),
				},
				{
					title: __( 'Advanced Player', 'streamcast' ),
				},
				{
					title: __( 'Ultimate Player', 'streamcast' ),
				},
				{
					title: __( 'AuroraPlay', 'streamcast' ),
				},
				{
					title: __( 'EchoStream Player', 'streamcast' ),
				},
				{
					title: __( 'Wooden Player', 'streamcast' ),
				},
				{
					title: __( 'Fetch Station Name from URL', 'streamcast' ),
				},
				{
					title: __( 'Full Metadata Fetching (Artist &amp; Track Name)', 'streamcast' ),
				},
				{
					title: __( 'Audio Visualizer', 'streamcast' ),
				},
				{
					title: __( 'Background Color (AuroraPlay, Wooden; Advanced via the shortcode background attribute)', 'streamcast' ),
				},
				{
					title: __( 'Responsive Player Layouts', 'streamcast' ),
				},
			],
		},
		{
			id: '10492',
			name: 'pro',
			title: __( 'Pro', 'streamcast' ),
			description: '',
			pricing: [
				{
					licenses: 1,
					monthly: 4.99,
					annual: 49.99,
					lifetime: 99.99,
				},
				{
					licenses: 3,
					monthly: 8.99,
					annual: 83.88,
					lifetime: 259.99,
				},
				{
					licenses: 5,
					monthly: 12.99,
					annual: 119.88,
					lifetime: 359.99,
				},
				{
					licenses: null,
					monthly: 33.99,
					annual: 323.88,
					lifetime: 979.99,
				},
			],
			features: [
				{
					title: __( 'Standard Stream Support (SHOUTcast, Icecast, Other)', 'streamcast' ),
				},
				{
					title: __( 'Gutenberg Block Support', 'streamcast' ),
				},
				{
					title: __( 'ShortCode to use StreamCast anywhere', 'streamcast' ),
				},
				{
					title: __( 'Minimal Player', 'streamcast' ),
				},
				{
					title: __( 'Standard Player (80+ Radio Skins)', 'streamcast' ),
				},
				{
					title: __( 'Advanced Player', 'streamcast' ),
				},
				{
					title: __( 'Ultimate Player', 'streamcast' ),
				},
				{
					title: __( 'AuroraPlay', 'streamcast' ),
				},
				{
					title: __( 'EchoStream Player', 'streamcast' ),
				},
				{
					title: __( 'Wooden Player', 'streamcast' ),
				},
				{
					title: __( 'Responsive Player Layouts', 'streamcast' ),
				},
				{
					title: __( 'Player Position (Left, Center, Right)', 'streamcast' ),
				},
				{
					title: __( 'Auto Play &amp; Initial Volume Control', 'streamcast' ),
				},
				{
					title: __( 'Fetch Station Name from URL', 'streamcast' ),
				},
				{
					title: __( 'Full Metadata Fetching (Artist &amp; Track Name)', 'streamcast' ),
				},
				{
					title: __( 'Custom Artwork Image (94x94 px)', 'streamcast' ),
				},
				{
					title: __( 'Show/Hide Play Time', 'streamcast' ),
				},
				{
					title: __( 'Background Color (AuroraPlay, Wooden; Advanced via the shortcode background attribute)', 'streamcast' ),
				},
				{
					title: __( 'Background Color Picker for the Advanced Player', 'streamcast' ),
				},
				{
					title: __( 'Background Image Support', 'streamcast' ),
				},
				{
					title: __( 'Custom Branding (Poster Image)', 'streamcast' ),
				},
				{
					title: __( 'Audio Visualizer', 'streamcast' ),
				},
				{
					title: __( 'More Ultimate Themes (Bittersweet, Lightsea Green)', 'streamcast' ),
				},
				{
					title: __( 'Custom Color Overlays (Visualizer &amp; Buttons)', 'streamcast' ),
				},
				{
					title: __( 'Advanced Color Control for UI Elements', 'streamcast' ),
				},
				{
					title: __( 'Hover Background Colors &amp; Styles', 'streamcast' ),
				},
				{
					title: __( 'Typography Control (Station Name &amp; Artist Name)', 'streamcast' ),
				},
				{
					title: __( 'Station Name Typography (Font Control)', 'streamcast' ),
				},
				{
					title: __( 'Timestamp Typography &amp; Color', 'streamcast' ),
				},
				{
					title: __( 'Vintage Textures &amp; Custom Premium Textures', 'streamcast' ),
				},
				{
					title: __( 'Player Metadata &amp; Timestamp Styling', 'streamcast' ),
				},
				{
					title: __( 'Hover Effects', 'streamcast' ),
				},
				{
					title: __( 'Priority Expert Support', 'streamcast' ),
				},
			],
		},
		{
			id: '13418',
			name: 'proplus',
			title: __( 'Pro +', 'streamcast' ),
			description: null,
			pricing: [
				{
					licenses: 3,
					monthly: 13.99,
					annual: 131.88,
					lifetime: 399.99,
				},
			],
			features: [
				{
					title: __( 'Standard Stream Support (SHOUTcast, Icecast, Other)', 'streamcast' ),
				},
				{
					title: __( 'Gutenberg Block Support', 'streamcast' ),
				},
				{
					title: __( 'ShortCode to use StreamCast anywhere', 'streamcast' ),
				},
				{
					title: __( 'Minimal Player', 'streamcast' ),
				},
				{
					title: __( 'Standard Player (80+ Radio Skins)', 'streamcast' ),
				},
				{
					title: __( 'Advanced Player', 'streamcast' ),
				},
				{
					title: __( 'Ultimate Player', 'streamcast' ),
				},
				{
					title: __( 'AuroraPlay', 'streamcast' ),
				},
				{
					title: __( 'EchoStream Player', 'streamcast' ),
				},
				{
					title: __( 'Wooden Player', 'streamcast' ),
				},
				{
					title: __( 'Responsive Player Layouts', 'streamcast' ),
				},
				{
					title: __( 'Player Position (Left, Center, Right)', 'streamcast' ),
				},
				{
					title: __( 'Auto Play &amp; Initial Volume Control', 'streamcast' ),
				},
				{
					title: __( 'Fetch Station Name from URL', 'streamcast' ),
				},
				{
					title: __( 'Full Metadata Fetching (Artist &amp; Track Name)', 'streamcast' ),
				},
				{
					title: __( 'Custom Artwork Image (94x94 px)', 'streamcast' ),
				},
				{
					title: __( 'Show/Hide Play Time', 'streamcast' ),
				},
				{
					title: __( 'Background Color (AuroraPlay, Wooden; Advanced via the shortcode background attribute)', 'streamcast' ),
				},
				{
					title: __( 'Background Color Picker for the Advanced Player', 'streamcast' ),
				},
				{
					title: __( 'Background Image Support', 'streamcast' ),
				},
				{
					title: __( 'Custom Branding (Poster Image)', 'streamcast' ),
				},
				{
					title: __( 'Audio Visualizer', 'streamcast' ),
				},
				{
					title: __( 'More Ultimate Themes (Bittersweet, Lightsea Green)', 'streamcast' ),
				},
				{
					title: __( 'Custom Color Overlays (Visualizer &amp; Buttons)', 'streamcast' ),
				},
				{
					title: __( 'Advanced Color Control for UI Elements', 'streamcast' ),
				},
				{
					title: __( 'Hover Background Colors &amp; Styles', 'streamcast' ),
				},
				{
					title: __( 'Typography Control (Station Name &amp; Artist Name)', 'streamcast' ),
				},
				{
					title: __( 'Station Name Typography (Font Control)', 'streamcast' ),
				},
				{
					title: __( 'Timestamp Typography &amp; Color', 'streamcast' ),
				},
				{
					title: __( 'Vintage Textures &amp; Custom Premium Textures', 'streamcast' ),
				},
				{
					title: __( 'Player Metadata &amp; Timestamp Styling', 'streamcast' ),
				},
				{
					title: __( 'Hover Effects', 'streamcast' ),
				},
				{
					title: __( 'Priority Expert Support', 'streamcast' ),
				},
			],
		},
		{
			id: '13419',
			name: 'developer',
			title: __( 'Developer', 'streamcast' ),
			description: __( 'Description text goes here.', 'streamcast' ),
			pricing: [
				{
					licenses: null,
					monthly: 53.99,
					annual: 515.88,
					lifetime: 1549.99,
				},
			],
			features: [
				{
					title: __( 'Standard Stream Support (SHOUTcast, Icecast, Other)', 'streamcast' ),
				},
				{
					title: __( 'Gutenberg Block Support', 'streamcast' ),
				},
				{
					title: __( 'ShortCode to use StreamCast anywhere', 'streamcast' ),
				},
				{
					title: __( 'Minimal Player', 'streamcast' ),
				},
				{
					title: __( 'Standard Player (80+ Radio Skins)', 'streamcast' ),
				},
				{
					title: __( 'Advanced Player', 'streamcast' ),
				},
				{
					title: __( 'Ultimate Player', 'streamcast' ),
				},
			],
		},
	],
};
