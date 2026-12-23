'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const multiply = require('./multiply.js');

test('multiply returns the product of two numbers', () => {
  assert.equal(multiply(3, 4), 12);
  assert.equal(multiply(-2, 5), -10);
  assert.equal(multiply(0, 7), 0);
});
