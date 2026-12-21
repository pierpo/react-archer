// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';

// Remove the sources of visual noise between runs and machines: scrollbars
// (their presence and width depend on the OS), animations, and the blinking
// text caret.
const STABLE_RENDERING_CSS = `
  html, body, * { scrollbar-width: none !important; }
  ::-webkit-scrollbar { display: none !important; }
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    caret-color: transparent !important;
  }
`;

// Injected before the app renders, so arrows are measured with the final layout.
Cypress.on('window:before:load', (win) => {
  win.document.addEventListener('DOMContentLoaded', () => {
    const style = win.document.createElement('style');
    style.textContent = STABLE_RENDERING_CSS;
    win.document.head.appendChild(style);
  });
});

// Alternatively you can use CommonJS syntax:
// require('./commands')

const resizeObserverLoopErrRe = /^[^(ResizeObserver loop limit exceeded)]/;
Cypress.on('uncaught:exception', (err) => {
  /* returning false here prevents Cypress from failing the test because of ResizeObserver
   * according to the cypress team, it can be done safely
   * https://github.com/quasarframework/quasar/issues/2233
   */
  if (resizeObserverLoopErrRe.test(err.message)) {
    return false;
  }
});
