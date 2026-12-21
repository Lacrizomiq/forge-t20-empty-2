'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { toRoman } = require('./roman');

test('converts basic numerals', () => {
  assert.equal(toRoman(1), 'I');
  assert.equal(toRoman(4), 'IV');
  assert.equal(toRoman(9), 'IX');
  assert.equal(toRoman(14), 'XIV');
  assert.equal(toRoman(40), 'XL');
  assert.equal(toRoman(90), 'XC');
  assert.equal(toRoman(400), 'CD');
  assert.equal(toRoman(900), 'CM');
});

test('converts known values', () => {
  assert.equal(toRoman(58), 'LVIII');
  assert.equal(toRoman(1994), 'MCMXCIV');
  assert.equal(toRoman(2024), 'MMXXIV');
  assert.equal(toRoman(3999), 'MMMCMXCIX');
});

test('throws RangeError outside 1..3999', () => {
  for (const invalid of [0, -1, 4000, 1.5, NaN, '10']) {
    assert.throws(() => toRoman(invalid), RangeError);
  }
});
