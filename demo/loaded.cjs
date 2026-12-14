// Observe only the CommonJS module cache at exit, without loading Lezer ourselves.
const { createHash } = require('node:crypto')
const { readFileSync } = require('node:fs')
process.on('exit', () => {
  for (const path of Object.keys(require.cache)) {
    if (path.endsWith('/node_modules/@lezer/lr/dist/index.cjs')) {
      const digest = createHash('sha256').update(readFileSync(path)).digest('hex')
      console.log('LOADED', path, digest)
    }
  }
})
