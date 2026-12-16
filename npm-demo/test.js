const assert = require('node:assert/strict');
const { add, subtract } = require('./index');

assert.equal(add(2, 3), 5);
assert.equal(subtract(5, 2), 3);
assert.throws(() => add('abc', 2), TypeError);

console.log('All tests passed!');
