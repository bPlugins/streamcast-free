import { __ } from '@wordpress/i18n';

import './post.scss';

window.streamcastCopyShortcode = id => {
    var input = document.querySelector('#bPlAdminShortcode-' + id + ' input');
    var tooltip = document.querySelector('#bPlAdminShortcode-' + id + ' .streamcast-tooltip');
    if (!input || !tooltip) {
        return;
    }
    input.select();
    input.setSelectionRange(0, 30);
    document.execCommand('copy');
    tooltip.textContent = __('Copied Successfully!', 'streamcast');
    setTimeout(() => {
        tooltip.textContent = __('Copy To Clipboard', 'streamcast');
    }, 1500);
}

// Shortcode column on the players list: copy on click (no inline onclick in the markup).
document.addEventListener('click', (e) => {
    const input = e.target.closest && e.target.closest('.bPlAdminShortcode input');
    if (!input) {
        return;
    }
    const wrapper = input.closest('.bPlAdminShortcode');
    const id = wrapper && wrapper.id ? wrapper.id.replace('bPlAdminShortcode-', '') : '';
    if (id) {
        window.streamcastCopyShortcode(id);
    }
});
