'use strict';

(function () {
  const display = document.getElementById('display');
  const buttons = document.querySelectorAll('.btn');

  let current = '0';
  let previous = '';
  let operator = '';
  let resetNext = false;

  function updateDisplay() {
    let text = current;
    if (text.length > 9) {
      display.classList.add('small');
    } else {
      display.classList.remove('small');
    }
    display.textContent = text;
  }

  function inputNumber(val) {
    if (resetNext) {
      current = val;
      resetNext = false;
    } else {
      if (current === '0' && val !== '.') {
        current = val;
      } else {
        if (current.replace(/[^0-9]/g, '').length >= 10) return;
        current += val;
      }
    }
    updateDisplay();
  }

  function inputDecimal() {
    if (resetNext) {
      current = '0.';
      resetNext = false;
      updateDisplay();
      return;
    }
    if (!current.includes('.')) {
      current += '.';
      updateDisplay();
    }
  }

  function inputOperator(op) {
    if (operator && !resetNext) {
      calculate();
    }
    previous = current;
    operator = op;
    resetNext = true;

    buttons.forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`.btn-op[data-op="${op}"]`);
    if (activeBtn) activeBtn.classList.add('active');
  }

  function calculate() {
    if (!operator || !previous) return;

    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;

    switch (operator) {
      case '+': result = a + b; break;
      case '-': result = a - b; break;
      case '*': result = a * b; break;
      case '/': result = b === 0 ? 'Error' : a / b; break;
      default: return;
    }

    if (result === 'Error') {
      current = 'Error';
    } else {
      result = parseFloat(result.toPrecision(10));
      current = String(result);
    }

    operator = '';
    previous = '';
    resetNext = true;

    buttons.forEach(b => b.classList.remove('active'));
    updateDisplay();
  }

  function clear() {
    current = '0';
    previous = '';
    operator = '';
    resetNext = false;
    buttons.forEach(b => b.classList.remove('active'));
    updateDisplay();
  }

  function toggleSign() {
    if (current === '0' || current === 'Error') return;
    current = String(parseFloat(current) * -1);
    updateDisplay();
  }

  function percent() {
    if (current === 'Error') return;
    current = String(parseFloat(current) / 100);
    updateDisplay();
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Ripple effect
      btn.classList.remove('ripple');
      void btn.offsetWidth;
      btn.classList.add('ripple');

      const action = btn.dataset.action;

      switch (action) {
        case 'number':
          inputNumber(btn.dataset.val);
          break;
        case 'decimal':
          inputDecimal();
          break;
        case 'operator':
          inputOperator(btn.dataset.op);
          break;
        case 'equals':
          calculate();
          break;
        case 'clear':
          clear();
          break;
        case 'toggle':
          toggleSign();
          break;
        case 'percent':
          percent();
          break;
      }
    });
  });

  // Keyboard support
  document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
    else if (e.key === '.') inputDecimal();
    else if (e.key === '+') inputOperator('+');
    else if (e.key === '-') inputOperator('-');
    else if (e.key === '*') inputOperator('*');
    else if (e.key === '/') { e.preventDefault(); inputOperator('/'); }
    else if (e.key === 'Enter' || e.key === '=') calculate();
    else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') clear();
    else if (e.key === '%') percent();
    else if (e.key === 'Backspace') {
      if (current.length > 1) {
        current = current.slice(0, -1);
      } else {
        current = '0';
      }
      updateDisplay();
    }
  });

  updateDisplay();
})();
