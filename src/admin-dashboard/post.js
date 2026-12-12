import './post.scss';

const __ = (text) => (window.wp && window.wp.i18n ? window.wp.i18n.__(text, 'streamcast') : text);

window.copyBPlAdminShortcode = id => {
    var input = document.querySelector('#bPlAdminShortcode-' + id + ' input');
    var tooltip = document.querySelector('#bPlAdminShortcode-' + id + ' .tooltip');
    if (!input || !tooltip) {
        return;
    }
    input.select();
    input.setSelectionRange(0, 30);
    document.execCommand('copy');
    tooltip.innerHTML = __('Copied Successfully!');
    setTimeout(() => {
        tooltip.innerHTML = __('Copy To Clipboard');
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
        window.copyBPlAdminShortcode(id);
    }
});
