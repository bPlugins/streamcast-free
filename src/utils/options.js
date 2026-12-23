import { __ } from '@wordpress/i18n';

import { verticalLineIcon, horizontalLineIcon, LifeCirle, FileText, ThumbUp } from './icons';

export const layouts = [
    { label: __('Vertical', 'streamcast'), value: 'vertical', icon: verticalLineIcon },
    { label: __('Horizontal', 'streamcast'), value: 'horizontal', icon: horizontalLineIcon }
];

export const generalStyleTabs = [
    { name: 'general', title: __('General', 'streamcast') },
    { name: 'style', title: __('Style', 'streamcast') }
];

export const playerTypeOptions = [
    { label: __('Minimal', 'streamcast'), value: "minimal" },
    { label: __('Standard', 'streamcast'), value: "standard" },
    { label: __('Advanced', 'streamcast'), value: "advanced" },
    { label: __('Ultimate', 'streamcast'), value: "ultimate" },
    { label: __('EchoStream', 'streamcast'), value: "echoStream" },
    { label: __('AuroraPlay', 'streamcast'), value: "auroraPlay" },
    { label: __('Wooden', 'streamcast'), value: "wooden" }
]

// The Muses skins were removed in 2.4.10 (their license does not allow them in a GPL plugin).
// Players saved with one of them now use the Classic player, at the width they had.
export const skins = [
    { label: __('Classic', 'streamcast'), value: 'classic' },
    { label: __('B Circle', 'streamcast'), value: 'b_circle' },
];

export const helpfulLinks = [
    {
        title: 'Need any Assistance?',
        description: 'Our Expert Support Team is always ready to help you out promptly.',
        icon: <LifeCirle />,
        link: 'https://bplugins.com/support',
        linkText: 'Contact Support'
    },
    {
        title: 'Looking for Documentation?',
        description: 'We have detailed documentation on every aspects of the plugin.',
        icon: <FileText />,
        link: 'https://bplugins.com/docs/streamcast-radio-player/',
        linkText: 'Documentation'
    },
    {
        title: 'Liked This Plugin?',
        description: 'Glad to know that, you can support us by leaving a 5 &#11088; rating.',
        icon: <ThumbUp />,
        link: 'https://wordpress.org/support/plugin/streamcast/reviews/',
        linkText: 'Rate the Plugin'
    }
];