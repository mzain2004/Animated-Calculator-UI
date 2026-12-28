# Modern Scientific Calculator

A sleek, animated scientific calculator built with HTML, CSS, and JavaScript. Features a glassmorphism UI design with smooth animations and full keyboard support.

## Features

- **Basic Arithmetic**: Addition, subtraction, multiplication, division
- **Scientific Functions**: Sine, cosine, tangent, logarithm, square root, power
- **Keyboard Support**: Type numbers and operators directly from your keyboard
- **History Display**: Shows the previous calculation
- **Responsive Design**: Works on desktop and mobile devices
- **Glassmorphism UI**: Modern, translucent design with backdrop blur effects
- **Animated Background**: Dynamic gradient animation

## How to Use

1. Open `index.html` in your web browser
2. Click buttons or use your keyboard to input calculations
3. Press `=` or `Enter` to calculate
4. Use `AC` to clear or `Backspace` to delete last character

### Keyboard Shortcuts

- Numbers: `0-9`
- Operators: `+`, `-`, `*`, `/`, `%`, `^`, `(`, `)`
- Functions: use the on-screen buttons (`sin`, `cos`, `tan`, `log`, `√`). Angles are in radians
- Calculate: `Enter` or `=`
- Clear: `Escape`
- Delete: `Backspace`

## Tests

The expression parser in `evaluator.js` has unit tests (Node 18 or newer, nothing to install):

```
node --test tests/evaluator.test.js
```

## Technologies Used

- HTML5
- CSS3 (with animations and glassmorphism effects)
- JavaScript (ES6+)

## Browser Support

Works in all modern browsers that support CSS backdrop-filter.

## Contributing

Feel free to fork and submit pull requests for improvements!

## License

This project is open source and available under the [MIT License](LICENSE).