const assert = require('assert');
const { greeting } = require('../src/app');

describe('Application Tests', () => {
  it('should have greeting function', () => {
    assert.ok(greeting);
    assert.strictEqual(typeof greeting, 'function');
  });

  it('should run without errors', () => {
    assert.doesNotThrow(() => {
      greeting();
    });
  });
});
