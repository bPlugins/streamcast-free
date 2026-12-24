/* StreamCast - Source code available at https://github.com/bPlugins/streamcast-free */
import { createRoot } from 'react-dom/client';

import './style.scss';
import StreamCast from './Components/Frontend/StreamCast';

document.addEventListener('DOMContentLoaded', () => {
	const streamCastBlockEls = document.querySelectorAll('.wp-block-scb-streamcast-block');
	streamCastBlockEls.forEach(streamCastBlockEl => {
		// Only players printed by render.php (id "streamcast-<number>") start; the id goes into a style sheet.
		if (!/^streamcast-\d+$/.test(streamCastBlockEl.id) || !streamCastBlockEl.dataset.attributes) {
			return;
		}
		let attributes;
		try {
			attributes = JSON.parse(streamCastBlockEl.dataset.attributes);
		} catch (error) {
			return;
		}
		if (!attributes || typeof attributes !== 'object') {
			return;
		}

		// StreamCast prints the player's styles itself.
		createRoot(streamCastBlockEl).render(
			<StreamCast attributes={attributes} id={streamCastBlockEl.id} postId={Number(streamCastBlockEl.dataset.postId) || 0} />
		);

		streamCastBlockEl?.removeAttribute('data-attributes');
	});
});