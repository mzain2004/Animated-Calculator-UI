// What the keys do to the sum being typed. No page code here, so it can be tested alone.
(function (root) {
  const OPERATORS = ['+', '-', '×', '÷', '%', '^'];
  const FUNCTIONS = ['sin', 'cos', 'tan', 'log', 'sqrt'];

  class Expression {
    constructor() {
      this.text = '';
      this.isResult = false;
    }

    press(key) {
      if (key === 'clear') this.set('');
      else if (key === 'delete') this.deleteLast();
      else if (FUNCTIONS.includes(key)) this.addFunction(key);
      else if (OPERATORS.includes(key)) this.addOperator(key);
      else this.addValue(key);
    }

    set(text, isResult = false) {
      this.text = text;
      this.isResult = isResult;
    }

    // Digits, the decimal point and brackets
    addValue(key) {
      // A digit after a result starts a new sum; an operator carries the result on
      if (this.isResult && key !== ')') this.set('');
      if (key === '.' && /\d*\.\d*$/.test(this.text)) return;
      if (this.text === '0' && /\d/.test(key)) this.text = '';
      this.set(this.text + key);
    }

    addOperator(key) {
      const last = this.text.slice(-1);
      // A second operator replaces the first, but a minus may follow one to make a negative.
      // A percent sign ends a number, so an operator may follow it.
      const replaces = OPERATORS.includes(last) && last !== '%' && key !== '-';
      if (!this.text && key !== '-') this.text = '0';
      this.set((replaces ? this.text.slice(0, -1) : this.text) + key);
    }

    addFunction(name) {
      const start = this.isResult || this.text === '0' ? '' : this.text;
      this.set(`${start}${/[\d)%.]$/.test(start) ? '×' : ''}${name}(`);
    }

    deleteLast() {
      const name = FUNCTIONS.find((f) => this.text.endsWith(`${f}(`));
      this.set(this.isResult ? '' : this.text.slice(0, name ? -(name.length + 1) : -1));
    }
  }

  if (typeof module !== 'undefined') module.exports = { Expression };
  else root.Expression = Expression;
})(this);
