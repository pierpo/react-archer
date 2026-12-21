# Changelog

## [5.4.0](https://github.com/pierpo/react-archer/compare/v5.3.0...v5.4.0) (2026-12-21)

### Features

* add startShape to customize the start of the arrow ([#201](https://github.com/pierpo/react-archer/issues/201)) ([5f2b2e2](https://github.com/pierpo/react-archer/commit/5f2b2e25928470f38f6ad78152d1cf159edf4315)), closes [#79](https://github.com/pierpo/react-archer/issues/79)

## [5.3.0](https://github.com/pierpo/react-archer/compare/v5.2.0...v5.3.0) (2026-12-19)

### Features

* add corner anchors ([#228](https://github.com/pierpo/react-archer/issues/228)) ([9e28fbd](https://github.com/pierpo/react-archer/commit/9e28fbd934e78b6b759ac8788806aaf77519fc2e)), closes [#118](https://github.com/pierpo/react-archer/issues/118)

### Bug Fixes

* honor the container endShape when the relation declares none ([#226](https://github.com/pierpo/react-archer/issues/226)) ([894b8d3](https://github.com/pierpo/react-archer/commit/894b8d340765adc9b69fd91d8f469ba65899f481)), closes [#166](https://github.com/pierpo/react-archer/issues/166)
* keep the ref set on the ArcherElement child ([#227](https://github.com/pierpo/react-archer/issues/227)) ([7878c80](https://github.com/pierpo/react-archer/commit/7878c806c63c5b06f1a6fceb349a3ad3974c62ef)), closes [#180](https://github.com/pierpo/react-archer/issues/180)

## [5.2.0](https://github.com/pierpo/react-archer/compare/v5.1.0...v5.2.0) (2026-12-19)

### Features

* bundle type declarations and export public types from the root ([#224](https://github.com/pierpo/react-archer/issues/224)) ([95dd4fe](https://github.com/pierpo/react-archer/commit/95dd4fe75f4af941ce43a4f0d5dd1d4a5b5022e3)), closes [#223](https://github.com/pierpo/react-archer/issues/223)

## [5.1.0](https://github.com/pierpo/react-archer/compare/v5.0.0...v5.1.0) (2026-06-05)

### Features

* add automatic anchors ([#215](https://github.com/pierpo/react-archer/issues/215)) ([939eafc](https://github.com/pierpo/react-archer/commit/939eafc4ea705066f3ded62c050ec7977b443de0))

### Bug Fixes

* fix overlapping edge cases ([#216](https://github.com/pierpo/react-archer/issues/216)) ([e618d5d](https://github.com/pierpo/react-archer/commit/e618d5d535a86921a39694b7d5f27b5f6a5a66f6))
* honor explicit zero values in markers ([#218](https://github.com/pierpo/react-archer/issues/218)) ([2797335](https://github.com/pierpo/react-archer/commit/279733563b3d6f0ef993102037c3f0ae4cbc85f7))
* use useId() instead of Math.random() for marker ids ([#220](https://github.com/pierpo/react-archer/issues/220)) ([9318321](https://github.com/pierpo/react-archer/commit/93183213b5010dbb8d6f3875df8e8f284ab3a761))
