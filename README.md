# Uppy’s Parcel build with Lezer

[Commitkin](https://www.commitkin.com) uses this independent demo to run a real downstream build against [Lezer’s dialect validation change](https://github.com/commitkin/demo-lezer-lr). This is a historical reconstruction of one bundler job, with no upstream affiliation.

## Fixture and command

[Parcel (latest)](https://github.com/transloadit/uppy/actions/runs/49265069488/job/151569409103) failed on [Uppy 449bf71c7c48e5d47aa377824de8549667fcc209](https://github.com/transloadit/uppy/blob/449bf71c7c48e5d47aa377824de8549667fcc209/.github/workflows/bundlers.yml#L163-L189). That job downloaded artifact 16738954214 from run 49265069488. The downloaded ZIP matched the SHA-256 in both [GitHub’s metadata](demo/artifact.json) and the job log, `e92c8ef5b985feae5276f71d832b72b5ad3f8b7c0f27538b11ee010ea2f0c0a6`. The extracted tarballs are preserved in packages with [digests](demo/SHA256SUMS). Run `sha256sum -c demo/SHA256SUMS` from this directory.

The root is the extracted uppy tarball with the original [README](demo/UPPY.md) moved. As in [bundlers.yml](demo/bundlers.yml), remove main and types and set module to output.mjs. For portability, replace /tmp/packages/ with file:packages/ in dependencies and overrides. The job installed parcel@latest with no lock. We reconstructed the lock on Linux with Node 26.13.1, npm 11.20.0 and `npm i --save-dev parcel@2.16.4 --before=2026-12-14T10:28:52Z` using the logged Parcel version and install time. The original full dependency tree is unknown. No monorepo build, other bundlers or browser tests run here.

After npm ci, `node --test --test-isolation=none demo/parcel.test.mjs` runs **npx parcel build lib/index.js**. The wrapper reports the real exit result, checks the bundle exists on success and verifies that Parcel loaded the installed Lezer CommonJS file by observing the module cache at exit. Commitkin substitutes only the packed Lezer dependency in each fresh install. A plain npm ci uses published 1.4.14 instead.

## Why this build

Parcel 2.16.4 reads package.json with @mischnic/json-sourcemap 0.1.1, which allows @lezer/lr ^1.0.0. Its parser declares only json5 but requests json for ordinary JSON. Lezer intentionally started rejecting unsupported names. [Uppy #7065](https://github.com/transloadit/uppy/pull/7065) pinned 1.4.13, replacing the workflow fixture’s overrides. This is distinct from our isolated control, which reverses only the Lezer change and rebuilds the package. See [upstream licensing](LICENSE).
