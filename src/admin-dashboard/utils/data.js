import { __, sprintf } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon } from './icons';

const slug = 'streamcast';

export const dashboardInfo = ( info ) => {
	const {
		version,
		isPremium,
		hasPro,
		licenseActiveNonce,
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
			logo: `https://ps.w.org/${ slug }/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${ slug }/assets/banner-772x250.png`,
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
		licenseActiveNonce,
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
			url: 'https://i.ibb.co.com/nsgPvyzT/bg.png',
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
	logo: `https://ps.w.org/${ slug }/assets/icon-128x128.png`, // Optional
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


// Sale page (the "Black Friday" submenu). Dates, discount and coupon come from PHP (StreamCast\Admin\Deal).
export const dealPageInfo = ( info ) => {
	const {
		version,
		endTime = 0,
		discount = 0,
		upTo = 0,
		coupon = '',
		dashboardUrl = '',
	} = info;
	const { media, freemius } = dashboardInfo( { version } );
	const productSlug = 'streamcast-radio-player';
	const utm =
		'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

	const endDate = new Date( endTime ).toLocaleDateString( undefined, {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC',
	} );

	return {
		name: 'StreamCast',
		version,
		media,
		freemius,
		deal: {
			endTime,
			discount,
			upTo,
			coupon,
			label: __( 'Black Friday · Cyber Monday', 'streamcast' ),
			licenses: [ 1, 3, null ],
			featured: 3,
			hero: {
				description: __(
					'You are on the free version. Upgrade at our lowest price of the year and unlock 80+ radio skins, an audio visualizer, live now-playing metadata and more.',
					'streamcast'
				),
			},
			spotlight: {
				licenses: 1,
				cycle: 'lifetime',
				items: [
					{ title: __( 'Professional Skin Library', 'streamcast' ), description: __( 'Choose from 80+ ready-made radio player skins', 'streamcast' ) },
					{ title: __( 'Audio Visualizer', 'streamcast' ), description: __( 'Show animated bars that move with the music', 'streamcast' ) },
					{ title: __( 'Full Metadata Fetching', 'streamcast' ), description: __( 'Show the artist and track name that are playing now', 'streamcast' ) },
					{ title: __( 'Background Image Support', 'streamcast' ), description: __( 'Put your own image behind the player', 'streamcast' ) },
					{ title: __( 'Typography Control', 'streamcast' ), description: __( 'Pick the fonts of the station name, artist and time', 'streamcast' ) },
					{ title: __( 'Priority Expert Support', 'streamcast' ), description: __( 'Get answers from our team first', 'streamcast' ) },
				],
			},
			secondaryBtn: {
				label: __( 'View Demos', 'streamcast' ),
				link: `https://bplugins.com/products/${ productSlug }/#demos`,
			},
			pricingUrl: `https://bplugins.com/products/${ productSlug }/pricing/?${ utm }`,
			supportUrl: 'https://bplugins.com/support/',
			dashboardUrl,
			terms: sprintf(
				/* translators: %s: Last day of the sale. */
				__( 'Sale ends %s. Prices are in USD.', 'streamcast' ),
				endDate
			),
		},
	};
};
