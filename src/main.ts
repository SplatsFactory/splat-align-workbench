import { createAppMarkup } from './app/appMarkup';
import './app/app.css';

const root = document.querySelector<HTMLElement>('#app');

if (!root) {
  throw new Error('Missing app root');
}

// Show the page right away; the 3D engine behind it is most of the download.
root.innerHTML = createAppMarkup();

// Buttons pressed before the engine arrives are pressed again once it is ready.
const earlyPresses: HTMLButtonElement[] = [];
const notePress = (event: MouseEvent) => {
  const button = (event.target as HTMLElement).closest('button');
  if (button) earlyPresses.push(button);
};
root.addEventListener('click', notePress);

let closed = false;
let disposeApp: (() => void) | undefined;
const close = () => {
  closed = true;
  disposeApp?.();
};
window.addEventListener('pagehide', close, { once: true });
if (import.meta.hot) import.meta.hot.dispose(close);

import('./app/App').then(({ createApp }) => {
  root.removeEventListener('click', notePress);
  if (closed) return;
  disposeApp = createApp(root);
  earlyPresses.forEach(button => button.click());
}).catch((error: unknown) => {
  console.error(error);
  const status = root.querySelector('[data-status]');
  if (status) status.textContent = 'The 3D viewer did not load. Reload the page to try again.';
});
