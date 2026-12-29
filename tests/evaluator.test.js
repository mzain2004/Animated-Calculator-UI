const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluate, format } = require('../evaluator.js');

const cases = {
  '1+2×3': 7,
  '8÷4÷2': 1,
  '(1+2)×3': 9,
  '-2^2': -4,
  '2^3^2': 512,
  '2^-1': 0.5,
  '50%': 0.5,
  '200×10%': 20,
  'sqrt(16)+log(1000)': 7,
  'sin(0)+cos(0)': 1,
  '2(3+4)': 14,
  '2sqrt(9)': 6,
  '5--3': 8,
  'sqrt(9': 3,
  '1e+21×1': 1e21,
};
for (const [text, expected] of Object.entries(cases)) {
  test(`${text} = ${expected}`, () => assert.equal(Number(format(evaluate(text))), expected));
}
test('0.1+0.2 is shown as 0.3', () => assert.equal(format(evaluate('0.1+0.2')), '0.3'));
for (const bad of ['1÷0', 'sqrt(-1)', '2+', '()', '1.2.3)', 'alert(1)', '×3']) {
  test(`${bad} is an error`, () => assert.throws(() => evaluate(bad)));
}
