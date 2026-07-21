#!/usr/bin/env node
// Run after `next build`: npm run check:leaks (or npm run verify to do both).
//
// This is the automated version of "search the client bundle for a
// secret." It scans every file Next.js actually ships to the browser
// (.next/static, plus the client reference manifests) for:
//   1. Server-only values that must NEVER appear there (a real leak).
//   2. A NEXT_PUBLIC_ value that SHOULD appear there (a sanity check that
//      inlining is working the way Problem 01 and 07 describe).
//
// It intentionally does not scan .next/server — server-only chunks are
// expected to contain server-only values; that's not a leak.

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import nextEnv from '@next/env'

const { loadEnvConfig } = nextEnv
const projectDir = process.cwd()
loadEnvConfig(projectDir)

const CLIENT_DIR = path.join(projectDir, '.next', 'static')

const SERVER_ONLY_VARS = [
  'DATABASE_URL',
  'STRIPE_SECRET_KEY',
  'OPENAI_API_KEY',
  'SESSION_SECRET',
  'SUPABASE_SERVICE_ROLE_KEY',
  'SECRET_LEAK_MARKER',
]

const PUBLIC_VARS_EXPECTED_INLINE = ['NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY']

function walk(dir, files = []) {
  if (!existsSync(dir)) return files
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) {
      walk(full, files)
    } else if (/\.(js|json|txt)$/.test(entry)) {
      files.push(full)
    }
  }
  return files
}

function main() {
  if (!existsSync(path.join(projectDir, '.next'))) {
    console.error('No .next build output found. Run `npm run build` first.')
    process.exit(1)
  }

  const files = walk(CLIENT_DIR)
  if (files.length === 0) {
    console.error(`No client files found under ${CLIENT_DIR}. Did the build succeed?`)
    process.exit(1)
  }

  console.log(`Scanning ${files.length} client-shipped files under .next/static ...\n`)

  let leakCount = 0
  const findings = []

  for (const varName of SERVER_ONLY_VARS) {
    const value = process.env[varName]
    if (!value) continue
    for (const file of files) {
      const content = readFileSync(file, 'utf8')
      if (content.includes(value)) {
        leakCount++
        findings.push({ varName, file: path.relative(projectDir, file) })
      }
    }
  }

  let missingPublic = []
  for (const varName of PUBLIC_VARS_EXPECTED_INLINE) {
    const value = process.env[varName]
    if (!value) continue
    const found = files.some((f) => readFileSync(f, 'utf8').includes(value))
    if (!found) missingPublic.push(varName)
  }

  if (leakCount > 0) {
    console.error('✕ LEAK DETECTED — a server-only value was found in client-shipped code:\n')
    for (const f of findings) {
      console.error(`  ${f.varName}  →  ${f.file}`)
    }
    console.error(
      '\nThis means a Server Component, Route Handler, Middleware/proxy, or Server Action ' +
        'printed a secret into something sent to the browser. See the relevant /problems ' +
        'route for the fix.'
    )
  } else {
    console.log('✓ No server-only values found in client-shipped code.')
  }

  if (missingPublic.length > 0) {
    console.warn(
      `\n⚠ Expected NEXT_PUBLIC_ value(s) not found inlined: ${missingPublic.join(', ')}. ` +
        'If this is unexpected, confirm the variable is set before running `next build`.'
    )
  } else {
    console.log('✓ Expected NEXT_PUBLIC_ values are inlined as expected.')
  }

  if (leakCount > 0) {
    process.exit(1)
  }
}

main()
