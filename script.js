const display = document.getElementById('display');
const historyDisplay = document.getElementById('history');
let currentExpression = '';

function updateDisplay() {
    display.textContent = currentExpression || '0';
}

// "Error" is only a message: typing anything replaces it
function clearError() {
    if (currentExpression === 'Error') currentExpression = '';
}

function appendNumber(number) {
    clearError();
    // Only one decimal point per number
    if (number === '.' && /\d*\.\d*$/.test(currentExpression)) return;
    if (currentExpression === '0' && number !== '.') {
        currentExpression = number;
    } else {
        currentExpression += number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    clearError();
    // Prevent multiple operators in a row, but allow minus for negative numbers
    const lastChar = currentExpression.slice(-1);
    const operators = ['+', '-', '*', '/', '%', '^', '×', '÷'];
    const isBracket = operator === '(' || operator === ')';
    if (operators.includes(lastChar) && lastChar !== '%' && operator !== '-' && !isBracket) {
        currentExpression = currentExpression.slice(0, -1) + operator;
    } else {
        currentExpression += operator;
    }
    updateDisplay();
}

function appendFunction(func) {
    clearError();
    if (currentExpression === '0') {
        currentExpression = func + '(';
    } else {
        // If the last character is a number, add a multiplication sign
        const lastChar = currentExpression.slice(-1);
        if (/\d/.test(lastChar) || lastChar === ')') {
            currentExpression += '*' + func + '(';
        } else {
            currentExpression += func + '(';
        }
    }
    updateDisplay();
}

function clearDisplay() {
    currentExpression = '';
    historyDisplay.textContent = '';
    updateDisplay();
}

function deleteLast() {
    if (currentExpression === 'Error') {
        currentExpression = '';
    } else {
        // Handle deleting functions like 'sin('
        const functions = ['sin(', 'cos(', 'tan(', 'log(', 'sqrt('];
        let deleted = false;
        for (let func of functions) {
            if (currentExpression.endsWith(func)) {
                currentExpression = currentExpression.slice(0, -func.length);
                deleted = true;
                break;
            }
        }
        if (!deleted) {
            currentExpression = currentExpression.slice(0, -1);
        }
    }
    updateDisplay();
}

function calculate() {
    if (!currentExpression) return;

    try {
        const formattedResult = Calculator.format(Calculator.evaluate(currentExpression));

        historyDisplay.textContent = currentExpression + ' =';
        currentExpression = formattedResult;
        updateDisplay();
    } catch (error) {
        historyDisplay.textContent = currentExpression + ' =';
        currentExpression = 'Error';
        updateDisplay();
        setTimeout(() => {
            if (currentExpression === 'Error') {
                currentExpression = '';
                updateDisplay();
            }
        }, 2000);
    }
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (/^[0-9.]$/.test(key)) {
        appendNumber(key);
    } else if (['+', '-', '*', '/', '%', '(', ')', '^'].includes(key)) {
        let op = key;
        if (op === '*') op = '×';
        if (op === '/') op = '÷';
        appendOperator(op);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        deleteLast();
    } else if (key === 'Escape') {
        clearDisplay();
    }
});
