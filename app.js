const TAPE_KEY = 'calculator-tape';
const TAPE_LENGTH = 30;

const display = document.getElementById('display');
const message = document.getElementById('message');
const tape = document.getElementById('tape');
const roll = document.getElementById('roll');
const expression = new Expression();

function render(text = '') {
  display.textContent = pretty(expression.text) || '0';
  display.scrollLeft = display.scrollWidth;
  message.textContent = text;
}

const pretty = (text) => text.replaceAll('sqrt', '√').replaceAll('-', '−');

function readTape() {
  try {
    const saved = JSON.parse(localStorage.getItem(TAPE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function printLine({ sum, result }, animate) {
  const line = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `${sum} equals ${result}. Use this result`);
  for (const [name, text] of [['sum', pretty(sum)], ['result', pretty(result)]]) {
    const span = document.createElement('span');
    span.className = name;
    span.textContent = text;
    button.append(span);
  }
  button.addEventListener('click', () => {
    expression.set(result, true);
    render();
  });
  line.append(button);
  if (animate) line.className = 'printed';
  tape.append(line);
  while (tape.children.length > TAPE_LENGTH) tape.firstElementChild.remove();
  roll.scrollTop = roll.scrollHeight;
}

function saveTape(lines) {
  try {
    localStorage.setItem(TAPE_KEY, JSON.stringify(lines.slice(-TAPE_LENGTH)));
  } catch {
    // Storage is off or full: the tape still works until the page closes
  }
}

function calculate() {
  if (!expression.text || expression.isResult) return;
  let result;
  try {
    result = Calculator.format(Calculator.evaluate(expression.text));
  } catch {
    // Keep what was typed, so it can be corrected
    render('That sum has no answer. Check it and try again.');
    return;
  }
  const line = { sum: expression.text, result };
  printLine(line, true);
  saveTape([...readTape(), line]);
  expression.set(result, true);
  render();
}

function press(key) {
  if (key === 'equals') return calculate();
  expression.press(key);
  render();
}

const KEYBOARD = {
  '*': '×', '/': '÷', Enter: 'equals', '=': 'equals', Backspace: 'delete', Escape: 'clear',
};

document.getElementById('keys').addEventListener('click', (event) => {
  const key = event.target.closest('button')?.dataset.key;
  if (key) press(key);
});

document.getElementById('tear').addEventListener('click', () => {
  tape.replaceChildren();
  saveTape([]);
});

document.addEventListener('keydown', (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  // Enter on the tape or on "Tear off" should press that button, not equals
  if (event.key === 'Enter' && event.target.closest('button:not([data-key])')) return;
  const key = KEYBOARD[event.key] || event.key;
  const button = document.querySelector(`[data-key="${CSS.escape(key)}"]`);
  if (!button) return;
  event.preventDefault();
  button.classList.add('down');
  setTimeout(() => button.classList.remove('down'), 120);
  press(key);
});

readTape().forEach((line) => printLine(line, false));
render();
