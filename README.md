# iPhone-Style Calculator

A sleek, responsive calculator inspired by the iPhone's liquid glass design. Features a black background, glowing orange equals button, and smooth liquid display animations.

## Features

- **Liquid Display** — glass-like display with subtle animated light refractions
- **iPhone Layout** — circular buttons with the classic 4-column grid
- **Orange Equals** — glowing `=` button matching the iPhone accent
- **Keyboard Support** — type numbers, operators, Enter for equals, Esc to clear
- **Responsive** — full-screen on mobile, centered card on desktop
- **Ripple Animation** — button press feedback effect

## Tech Stack

- HTML5
- CSS3 — custom properties, grid layout, animations, glassmorphism
- Vanilla JavaScript — no libraries

## Running Locally

```bash
# Any static server works
npx serve .
python3 -m http.server 3000
```

Open `http://localhost:3000` in your browser.

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Input number |
| `.` | Decimal point |
| `+ - * /` | Operators |
| `Enter` or `=` | Calculate |
| `Esc` or `C` | Clear |
| `%` | Percentage |
| `Backspace` | Delete last digit |
