#!/usr/bin/env sh
# Runs the E2E suite inside the official Cypress image, so screenshots are
# rendered with the same browser, fonts and settings locally and in CI.
# Snapshots taken outside this image (e.g. on macOS) will not match.
set -eu

CYPRESS_VERSION=$(node -p "require('cypress/package.json').version")

docker run --rm -t \
  -v "$PWD":/e2e \
  -w /e2e \
  -v react-archer-e2e-node-modules:/e2e/node_modules \
  -v react-archer-e2e-yarn-cache:/root/.yarn/berry \
  -e CYPRESS_updateSnapshots="${CYPRESS_updateSnapshots:-false}" \
  --entrypoint sh \
  "cypress/included:$CYPRESS_VERSION" \
  -c 'corepack enable && yarn install --immutable && yarn test:e2e:run'
