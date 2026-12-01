/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { NotFound } from './components/NotFound';

const rawPath = (() => {
  try {
    return decodeURIComponent(window.location.pathname);
  } catch {
    return window.location.pathname;
  }
})();
const path = (rawPath.replace(/\/+$/, '') || '/').toLowerCase();
const known = ['/', '/index.html'].includes(path);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    {known ? <App /> : <NotFound name='LevelFlight' source='levelflight.levelup-ecosystem.com' bg='#0A1220' fg='#F5F2EB' accent='#C6A66B' accentText='#0A1220' />}
  </React.StrictMode>
);