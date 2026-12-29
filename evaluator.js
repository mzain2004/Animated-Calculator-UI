// Small expression parser, so the calculator never has to run typed text as code.
// Grammar (loosest to tightest): + -  |  * / and implicit multiplication  |  unary -  |  ^  |  postfix %
(function (root) {
  const FUNCTIONS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    log: Math.log10,
    sqrt: Math.sqrt,
  };

  function tokenize(text) {
    const source = text.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
    const pattern = /\s*(?:(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)|(sin|cos|tan|log|sqrt)|([-+*/^%()]))/iy;
    const tokens = [];
    while (pattern.lastIndex < source.length) {
      const match = pattern.exec(source);
      if (!match) throw new Error('Unexpected input');
      if (match[1] !== undefined) tokens.push({ type: 'number', value: Number(match[1]) });
      else if (match[2]) tokens.push({ type: 'function', value: match[2].toLowerCase() });
      else tokens.push({ type: match[3] });
    }
    return tokens;
  }

  function evaluate(text) {
    const tokens = tokenize(text);
    let position = 0;
    const peek = () => tokens[position]?.type;

    function sum() {
      let value = product();
      while (peek() === '+' || peek() === '-') {
        const operator = tokens[position++].type;
        const right = product();
        value = operator === '+' ? value + right : value - right;
      }
      return value;
    }

    function product() {
      let value = unary();
      for (;;) {
        const next = peek();
        if (next === '*' || next === '/') {
          position++;
          const right = unary();
          value = next === '*' ? value * right : value / right;
        } else if (next === '(' || next === 'number' || next === 'function') {
          value *= unary(); // 2(3+4) and 2sin(1)
        } else {
          return value;
        }
      }
    }

    function unary() {
      if (peek() === '-') { position++; return -unary(); }
      if (peek() === '+') { position++; return unary(); }
      return power();
    }

    function power() {
      const base = percent();
      if (peek() !== '^') return base;
      position++;
      return Math.pow(base, unary()); // right-associative: 2^3^2 = 2^9
    }

    function percent() {
      let value = primary();
      while (peek() === '%') { position++; value /= 100; }
      return value;
    }

    function primary() {
      const token = tokens[position++];
      if (!token) throw new Error('Incomplete expression');
      if (token.type === 'number') return token.value;
      if (token.type === 'function') {
        if (peek() !== '(') throw new Error('Expected (');
        position++;
        return FUNCTIONS[token.value](group());
      }
      if (token.type === '(') return group();
      throw new Error('Unexpected operator');
    }

    // Reads up to the closing bracket. A bracket left open at the end is closed for you.
    function group() {
      const value = sum();
      if (peek() === ')') position++;
      else if (position < tokens.length) throw new Error('Expected )');
      return value;
    }

    const result = sum();
    if (position < tokens.length) throw new Error('Unexpected input');
    if (!Number.isFinite(result)) throw new Error('Result is not a finite number');
    return result;
  }

  function format(value) {
    return String(Number(value.toPrecision(12)));
  }

  root.Calculator = { evaluate, format };
  if (typeof module !== 'undefined') module.exports = root.Calculator;
})(typeof globalThis !== 'undefined' ? globalThis : this);
