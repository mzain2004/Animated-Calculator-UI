const test = require('node:test');
const assert = require('node:assert/strict');
const { Expression } = require('../expression.js');

const typed = (...keys) => {
  const expression = new Expression();
  keys.forEach((key) => expression.press(key));
  return expression.text;
};

test('builds numbers with one decimal point and no leading zero', () => {
  assert.equal(typed('0', '7', '.', '5', '.', '2'), '7.52');
  assert.equal(typed('0', '.', '5'), '0.5');
});

test('replaces a repeated operator but allows a negative number', () => {
  assert.equal(typed('4', '+', '×', '2'), '4×2');
  assert.equal(typed('4', '×', '-', '2'), '4×-2');
  assert.equal(typed('5', '%', '+', '1'), '5%+1');
  assert.equal(typed('+', '1'), '0+1');
});

test('multiplies when a function follows a number', () => {
  assert.equal(typed('2', 'sqrt', '9', ')'), '2×sqrt(9)');
  assert.equal(typed('sin'), 'sin(');
});

test('deletes a whole function name at once', () => {
  assert.equal(typed('2', '+', 'sqrt', 'delete'), '2+');
});

test('a digit after a result starts again, an operator carries on', () => {
  const next = (key) => {
    const expression = new Expression();
    expression.set('12', true);
    expression.press(key);
    return expression.text;
  };
  assert.equal(next('3'), '3');
  assert.equal(next('+'), '12+');
  assert.equal(next('delete'), '');
});
