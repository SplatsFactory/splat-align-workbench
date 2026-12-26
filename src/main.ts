import { createAppMarkup } from './app/appMarkup';
import './app/app.css';

const root = document.querySelector<HTMLElement>('#app');

if (!root) {
  throw new Error('Missing app root');
}

// Show the page right away; the 3D engine behind it is most of the download.
root.innerHTML = createAppMarkup();

let closed = false;
let disposeApp: (() => void) | undefined;
const close = () => {
  closed = true;
  disposeApp?.();
};
window.addEventListener('pagehide', close, { once: true });
if (import.meta.hot) import.meta.hot.dispose(close);

void import('./app/App').then(({ createApp }) => {
  if (!closed) disposeApp = createApp(root);
});
