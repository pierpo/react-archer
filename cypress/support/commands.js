// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add("login", (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add("drag", { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add("dismiss", { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This is will overwrite an existing command --
// Cypress.Commands.overwrite("visit", (originalFn, url, options) => { ... })

import { addMatchImageSnapshotCommand } from '@simonsmith/cypress-image-snapshot/command';

// No tolerance: the suite runs in a pinned Docker image (see
// scripts/e2e-docker.sh), so rendering is identical between runs and any
// differing pixel is a real change.
addMatchImageSnapshotCommand();

// Take screenshots only once web fonts are ready, so text is never captured
// mid-swap.
Cypress.Commands.overwrite('matchImageSnapshot', (originalFn, ...args) => {
  cy.document().its('fonts.status').should('equal', 'loaded');
  return originalFn(...args);
});
