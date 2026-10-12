/**
 * tests/run-all-tests.mjs
 * Master E2E Test Suite Runner.
 * Coordinates execution of all 4 test tiers, aggregates metrics, and outputs certified summary.
 *
 * Usage:
 *   node tests/run-all-tests.mjs
 */

import { spawn } from 'node:child_process';
import path from 'node:path';

const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  gray: '\x1b[90m',
  white: '\x1b[37m'
};

const tiers = [
  { name: 'Tier 1: Feature Coverage', script: 'tests/tier1_features.test.mjs' },
  { name: 'Tier 2: Boundary & Corner Cases', script: 'tests/tier2_boundary.test.mjs' },
  { name: 'Tier 3: Cross-Feature Combinations', script: 'tests/tier3_combinations.test.mjs' },
  { name: 'Tier 4: Real-World Scenarios', script: 'tests/tier4_real_world.test.mjs' }
];

function runTierProcess(tier) {
  return new Promise((resolve) => {
    const startTime = Date.now();
    const child = spawn(process.execPath, [path.resolve(tier.script)], {
      stdio: 'inherit',
      env: process.env
    });

    child.on('close', (code) => {
      const duration = Date.now() - startTime;
      resolve({
        name: tier.name,
        script: tier.script,
        code,
        duration,
        passed: code === 0
      });
    });

    child.on('error', (err) => {
      console.error(`Failed to launch ${tier.script}: ${err.message}`);
      resolve({
        name: tier.name,
        script: tier.script,
        code: 1,
        duration: 0,
        passed: false,
        error: err
      });
    });
  });
}

async function main() {
  const suiteStartTime = Date.now();

  console.log(`\n${colors.bold}${colors.magenta}╔══════════════════════════════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.bold}${colors.magenta}║      MODULAR LUXURY RESTAURANT TEMPLATE — E2E TEST SUITE         ║${colors.reset}`);
  console.log(`${colors.bold}${colors.magenta}║                   4-Tier Comprehensive Runner                    ║${colors.reset}`);
  console.log(`${colors.bold}${colors.magenta}╚══════════════════════════════════════════════════════════════════╝${colors.reset}\n`);

  const results = [];

  for (const tier of tiers) {
    const res = await runTierProcess(tier);
    results.push(res);
  }

  const totalDuration = Date.now() - suiteStartTime;
  const allPassed = results.every((r) => r.passed);

  console.log(`\n${colors.bold}${colors.cyan}====================================================================${colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}                      FINAL TEST SUITE SUMMARY                      ${colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}====================================================================${colors.reset}\n`);

  console.log(`${colors.bold}  Tier Summary:${colors.reset}`);
  results.forEach((r) => {
    const badge = r.passed
      ? `${colors.bold}${colors.green}✔ PASSED${colors.reset}`
      : `${colors.bold}${colors.red}✖ FAILED${colors.reset}`;
    const durationStr = `${colors.gray}(${(r.duration / 1000).toFixed(2)}s)${colors.reset}`;
    console.log(`    ${badge}  ${r.name.padEnd(38)} ${durationStr}`);
  });

  console.log(`\n${colors.bold}  Total Time:${colors.reset}   ${(totalDuration / 1000).toFixed(2)}s`);
  console.log(`${colors.bold}  Status:${colors.reset}       ${allPassed ? colors.bold + colors.green + 'ALL TIERS PASSED (100% SUCCESS)' + colors.reset : colors.bold + colors.red + 'SOME TIERS FAILED' + colors.reset}`);
  console.log(`${colors.bold}${colors.cyan}====================================================================${colors.reset}\n`);

  process.exit(allPassed ? 0 : 1);
}

main();
