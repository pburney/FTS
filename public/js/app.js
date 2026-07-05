'use strict';

import { renderHome } from './pages/home.js';
import { renderJoin } from './pages/join.js';
import { renderAbout } from './pages/about.js';
import { renderWhy } from './pages/why.js';

const app = document.getElementById('app');

function getDeviceId() {
  let id = localStorage.getItem('fts_device_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('fts_device_id', id);
  }
  return id;
}

async function route() {
  const hash = location.hash.replace('#', '') || '/';
  const deviceId = getDeviceId();

  if (hash === '/about') {
    renderAbout(app);
  } else if (hash === '/why') {
    renderWhy(app);
  } else if (hash === '/join') {
    await renderJoin(app, deviceId);
  } else {
    await renderHome(app, deviceId);
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}
