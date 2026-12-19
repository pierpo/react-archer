import { defineConfig } from 'cypress';
import { addMatchImageSnapshotPlugin } from '@simonsmith/cypress-image-snapshot/plugin';

export default defineConfig({
  video: false,
  watchForFileChanges: false,
  // Pin the viewport so screenshots always have the same size.
  viewportWidth: 1000,
  viewportHeight: 660,
  e2e: {
    setupNodeEvents(on) {
      addMatchImageSnapshotPlugin(on);
    },
    baseUrl: 'http://localhost:8080',
  },
});
