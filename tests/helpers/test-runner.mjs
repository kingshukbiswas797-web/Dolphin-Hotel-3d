/**
 * tests/helpers/test-runner.mjs
 * Lightweight, zero-dependency async test framework for Node.js.
 * Supports describe, it, before, after, beforeEach, afterEach, and expect assertions.
 */

import assert from 'node:assert/strict';

// ANSI escape codes for clear, professional terminal output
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
  gray: '\x1b[90m'
};

class Expectation {
  constructor(actual, isNot = false) {
    this.actual = actual;
    this.isNot = isNot;
  }

  get not() {
    return new Expectation(this.actual, !this.isNot);
  }

  toBe(expected) {
    if (this.isNot) {
      assert.notStrictEqual(this.actual, expected);
    } else {
      assert.strictEqual(this.actual, expected);
    }
  }

  toEqual(expected) {
    if (this.isNot) {
      assert.notDeepStrictEqual(this.actual, expected);
    } else {
      assert.deepStrictEqual(this.actual, expected);
    }
  }

  toBeTruthy() {
    const passed = Boolean(this.actual);
    if (this.isNot ? passed : !passed) {
      assert.fail(`Expected ${this.actual} ${this.isNot ? 'not ' : ''}to be truthy`);
    }
  }

  toBeFalsy() {
    const passed = !Boolean(this.actual);
    if (this.isNot ? passed : !passed) {
      assert.fail(`Expected ${this.actual} ${this.isNot ? 'not ' : ''}to be falsy`);
    }
  }

  toBeNull() {
    if (this.isNot) {
      assert.notStrictEqual(this.actual, null);
    } else {
      assert.strictEqual(this.actual, null);
    }
  }

  toBeUndefined() {
    if (this.isNot) {
      assert.notStrictEqual(this.actual, undefined);
    } else {
      assert.strictEqual(this.actual, undefined);
    }
  }

  toBeDefined() {
    if (this.isNot) {
      assert.strictEqual(this.actual, undefined);
    } else {
      assert.notStrictEqual(this.actual, undefined);
    }
  }

  toContain(expected) {
    let passed = false;
    if (typeof this.actual === 'string' || Array.isArray(this.actual)) {
      passed = this.actual.includes(expected);
    } else if (this.actual && typeof this.actual === 'object') {
      passed = expected in this.actual;
    }
    if (this.isNot ? passed : !passed) {
      assert.fail(
        `Expected ${JSON.stringify(this.actual)} ${this.isNot ? 'not ' : ''}to contain ${JSON.stringify(expected)}`
      );
    }
  }

  toMatch(pattern) {
    const passed = typeof pattern === 'string' ? this.actual.includes(pattern) : pattern.test(String(this.actual));
    if (this.isNot ? passed : !passed) {
      assert.fail(
        `Expected "${this.actual}" ${this.isNot ? 'not ' : ''}to match ${pattern}`
      );
    }
  }

  toBeGreaterThan(expected) {
    const passed = this.actual > expected;
    if (this.isNot ? passed : !passed) {
      assert.fail(`Expected ${this.actual} ${this.isNot ? 'not ' : ''}to be > ${expected}`);
    }
  }

  toBeGreaterThanOrEqual(expected) {
    const passed = this.actual >= expected;
    if (this.isNot ? passed : !passed) {
      assert.fail(`Expected ${this.actual} ${this.isNot ? 'not ' : ''}to be >= ${expected}`);
    }
  }

  toBeLessThan(expected) {
    const passed = this.actual < expected;
    if (this.isNot ? passed : !passed) {
      assert.fail(`Expected ${this.actual} ${this.isNot ? 'not ' : ''}to be < ${expected}`);
    }
  }

  toBeLessThanOrEqual(expected) {
    const passed = this.actual <= expected;
    if (this.isNot ? passed : !passed) {
      assert.fail(`Expected ${this.actual} ${this.isNot ? 'not ' : ''}to be <= ${expected}`);
    }
  }

  toHaveLength(expected) {
    const length = this.actual?.length;
    if (this.isNot ? length === expected : length !== expected) {
      assert.fail(`Expected length ${length} ${this.isNot ? 'not ' : ''}to be ${expected}`);
    }
  }

  toThrow(expectedError) {
    if (typeof this.actual !== 'function') {
      assert.fail('toThrow requires a function');
    }
    let threw = false;
    let thrownError = null;
    try {
      this.actual();
    } catch (err) {
      threw = true;
      thrownError = err;
    }

    if (this.isNot && threw) {
      assert.fail(`Expected function not to throw, but it threw: ${thrownError?.message}`);
    } else if (!this.isNot && !threw) {
      assert.fail('Expected function to throw, but it did not throw');
    }

    if (!this.isNot && expectedError && thrownError) {
      if (typeof expectedError === 'string') {
        assert(thrownError.message.includes(expectedError));
      } else if (expectedError instanceof RegExp) {
        assert(expectedError.test(thrownError.message));
      }
    }
  }
}

export function expect(actual) {
  return new Expectation(actual);
}

// Suite registry
class TestSuiteRegistry {
  constructor() {
    this.suites = [];
    this.currentSuite = null;
    this.globalBeforeHooks = [];
    this.globalAfterHooks = [];
  }

  describe(title, fn) {
    const suite = {
      title,
      tests: [],
      beforeHooks: [],
      afterHooks: [],
      beforeEachHooks: [],
      afterEachHooks: []
    };
    this.suites.push(suite);
    const prevSuite = this.currentSuite;
    this.currentSuite = suite;
    fn();
    this.currentSuite = prevSuite;
  }

  it(title, fn) {
    if (!this.currentSuite) {
      this.describe('Default Suite', () => {});
    }
    this.currentSuite.tests.push({ title, fn });
  }

  before(fn) {
    if (this.currentSuite) {
      this.currentSuite.beforeHooks.push(fn);
    } else {
      this.globalBeforeHooks.push(fn);
    }
  }

  after(fn) {
    if (this.currentSuite) {
      this.currentSuite.afterHooks.push(fn);
    } else {
      this.globalAfterHooks.push(fn);
    }
  }

  beforeEach(fn) {
    if (this.currentSuite) this.currentSuite.beforeEachHooks.push(fn);
  }

  afterEach(fn) {
    if (this.currentSuite) this.currentSuite.afterEachHooks.push(fn);
  }

  reset() {
    this.suites = [];
    this.currentSuite = null;
    this.globalBeforeHooks = [];
    this.globalAfterHooks = [];
  }

  async run(tierName = 'Test Suite') {
    const startTime = Date.now();
    let passed = 0;
    let failed = 0;
    const errors = [];

    console.log(`\n${colors.bold}${colors.cyan}======================================================${colors.reset}`);
    console.log(`${colors.bold}${colors.cyan}  RUNNING: ${tierName}${colors.reset}`);
    console.log(`${colors.bold}${colors.cyan}======================================================${colors.reset}\n`);

    // Run global before hooks
    for (const hook of this.globalBeforeHooks) {
      try {
        await hook();
      } catch (err) {
        console.error(`  ${colors.red}Error in global before hook: ${err.message}${colors.reset}`);
      }
    }

    for (const suite of this.suites) {
      console.log(`  ${colors.bold}${colors.blue}● ${suite.title}${colors.reset}`);

      // Run before hooks
      for (const hook of suite.beforeHooks) {
        try {
          await hook();
        } catch (err) {
          console.error(`    ${colors.red}Error in before hook: ${err.message}${colors.reset}`);
        }
      }

      for (const test of suite.tests) {
        // Run beforeEach hooks
        for (const hook of suite.beforeEachHooks) {
          try {
            await hook();
          } catch (err) {
            console.error(`    ${colors.red}Error in beforeEach hook: ${err.message}${colors.reset}`);
          }
        }

        const testStart = Date.now();
        try {
          await test.fn();
          const duration = Date.now() - testStart;
          passed++;
          console.log(`    ${colors.green}✔${colors.reset} ${colors.dim}${test.title}${colors.reset} ${colors.gray}(${duration}ms)${colors.reset}`);
        } catch (err) {
          const duration = Date.now() - testStart;
          failed++;
          console.log(`    ${colors.red}✖${colors.reset} ${colors.bold}${colors.red}${test.title}${colors.reset} ${colors.gray}(${duration}ms)${colors.reset}`);
          errors.push({ suite: suite.title, test: test.title, error: err });
        }

        // Run afterEach hooks
        for (const hook of suite.afterEachHooks) {
          try {
            await hook();
          } catch (err) {
            console.error(`    ${colors.red}Error in afterEach hook: ${err.message}${colors.reset}`);
          }
        }
      }

      // Run after hooks
      for (const hook of suite.afterHooks) {
        try {
          await hook();
        } catch (err) {
          console.error(`    ${colors.red}Error in after hook: ${err.message}${colors.reset}`);
        }
      }

      console.log('');
    }

    // Run global after hooks
    for (const hook of this.globalAfterHooks) {
      try {
        await hook();
      } catch (err) {
        console.error(`  ${colors.red}Error in global after hook: ${err.message}${colors.reset}`);
      }
    }

    const totalDuration = Date.now() - startTime;
    const total = passed + failed;

    if (errors.length > 0) {
      console.log(`${colors.bold}${colors.red}------------------------------------------------------${colors.reset}`);
      console.log(`${colors.bold}${colors.red}  FAILURES (${errors.length}):${colors.reset}`);
      errors.forEach(({ suite, test, error }, index) => {
        console.log(`\n  ${colors.bold}${index + 1}) [${suite}] -> ${test}:${colors.reset}`);
        console.log(`     ${colors.red}${error.stack || error.message}${colors.reset}`);
      });
      console.log(`${colors.bold}${colors.red}------------------------------------------------------${colors.reset}\n`);
    }

    console.log(`${colors.bold}Results for ${tierName}:${colors.reset}`);
    console.log(`  Total:  ${total}`);
    console.log(`  Passed: ${colors.green}${passed}${colors.reset}`);
    console.log(`  Failed: ${failed > 0 ? colors.red + failed + colors.reset : colors.green + '0' + colors.reset}`);
    console.log(`  Time:   ${(totalDuration / 1000).toFixed(2)}s\n`);

    return {
      name: tierName,
      total,
      passed,
      failed,
      duration: totalDuration,
      errors
    };
  }
}

export const registry = new TestSuiteRegistry();
export const describe = registry.describe.bind(registry);
export const it = registry.it.bind(registry);
export const before = registry.before.bind(registry);
export const after = registry.after.bind(registry);
export const beforeEach = registry.beforeEach.bind(registry);
export const afterEach = registry.afterEach.bind(registry);
