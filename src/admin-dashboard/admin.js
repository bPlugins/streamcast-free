import { createRoot } from 'react-dom/client';

import DealPage from '../../../bpl-tools/Admin/DealPage';

import './admin.scss';
import App from './Components/App';
import { dashboardInfo, dealPageInfo } from './utils/data';

// Reads the JSON printed on the container, renders into it, then removes the attribute
const mount = (id, render) => {
  const el = document.getElementById(id);
  if (!el) return;

  let info = {};
  try {
    const raw = el.dataset.info;
    if (raw && raw !== 'undefined' && raw !== '') {
      info = JSON.parse(raw);
    }
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn('StreamCast: Invalid data JSON', e);
  }

  createRoot(el).render(render(info));

  el.removeAttribute('data-info');
};

document.addEventListener('DOMContentLoaded', () => {
  mount('streamcastAdminDashboardWrapper', (info) => <App {...dashboardInfo(info)} />);

  // The sale page, shown under its own submenu while a sale runs
  mount('streamcastDeal', (info) => <DealPage {...dealPageInfo(info)} />);
});
