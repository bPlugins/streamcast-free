import { __ } from '@wordpress/i18n';

import './post.scss';

// Copies the whole shortcode, and says "Copied" only when the copy worked.
const copyText = (input) => {
    const text = input.value;
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).then(() => true, () => false);
    }
    input.select();
    input.setSelectionRange(0, text.length);
    let done = false;
    try {
        done = document.execCommand('copy');
    } catch (error) {
        done = false;
    }
    return Promise.resolve(done);
};

window.streamcastCopyShortcode = id => {
    const wrapper = document.getElementById('streamcast-admin-shortcode-' + id);
    const input = wrapper && wrapper.querySelector('input');
    const tooltip = wrapper && wrapper.querySelector('.streamcast-tooltip');
    if (!input || !tooltip) {
        return;
    }
    copyText(input).then(done => {
        tooltip.textContent = done ? __('Copied Successfully!', 'streamcast') : __('Press Ctrl+C to copy', 'streamcast');
        if (!done) {
            input.select();
        }
        setTimeout(() => {
            tooltip.textContent = __('Copy To Clipboard', 'streamcast');
        }, 1500);
    });
};

// Shortcode column on the players list: copy on click (no inline onclick in the markup).
document.addEventListener('click', (e) => {
    const input = e.target.closest && e.target.closest('.streamcast-admin-shortcode input');
    if (!input) {
        return;
    }
    const wrapper = input.closest('.streamcast-admin-shortcode');
    const id = wrapper && wrapper.id ? wrapper.id.replace('streamcast-admin-shortcode-', '') : '';
    if (id) {
        window.streamcastCopyShortcode(id);
    }
});
