import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const require = createRequire(import.meta.url)
const file = require.resolve('@lezer/lr')
const digest = createHash('sha256').update(readFileSync(file)).digest('hex')
const version = require('../node_modules/@lezer/lr/package.json').version

test('Uppy Parcel build', () => {
  console.log(process.platform, process.arch, process.version, '@lezer/lr', version)
  console.log('npx parcel build lib/index.js')
  const result = spawnSync('npx', ['parcel', 'build', 'lib/index.js'], {
    env: { ...process.env, NODE_OPTIONS: '--require=' + resolve('demo/loaded.cjs') },
    encoding: 'utf8'
  })
  if (result.error) throw result.error
  const output = result.stdout + result.stderr
  console.log(output)
  assert.ok(output.includes('LOADED ' + file + ' ' + digest), 'Missing runtime proof for ' + file)
  if (result.status !== 0) throw new Error(output.trim())
  assert.ok(statSync('output.mjs').size > 0)
})
