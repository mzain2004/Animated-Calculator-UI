# Printing calculator

A scientific calculator that prints every sum on a paper tape, like the desk calculators of the 1970s. Plain HTML, CSS and JavaScript, with nothing to install or build.

Open `index.html` in a browser.

## What it does

- Arithmetic, powers, percent, brackets, square root, base-10 logarithm, and sine, cosine and tangent in radians
- Prints each sum on the tape. Click a line to use its result again, or **Tear off** to start a new tape
- Keeps the last 30 lines in your browser
- Leaves a sum in place when it has no answer, so you can correct it

## Keyboard

| Key | Action |
| --- | --- |
| `0`–`9` `.` `+` `-` `*` `/` `%` `^` `(` `)` | Type a sum |
| `Enter` or `=` | Work it out |
| `Backspace` | Delete the last character |
| `Escape` | Clear |

## How it's built

| File | Job |
| --- | --- |
| `evaluator.js` | Parses a sum and works it out. It never runs input as code |
| `expression.js` | Decides what each key does to the sum being typed |
| `app.js` | Connects both to the page, the keyboard and the tape |
| `fonts/` | Jost and B612 Mono, under the SIL Open Font License |

The first two don't touch the page, so they are tested directly with Node 18 or newer:

```
node --test tests/evaluator.test.js tests/expression.test.js
```

## License

[MIT](LICENSE)
