const display = document.getElementById('display');
const digitButtons = document.querySelectorAll('.digit');
const operationButtons = document.querySelectorAll('.operation');
const equalButton = document.querySelector('.equal');
const clearButton = document.querySelector('.clear');

let num1 = '';
let num2 = '';
let operation = '';

digitButtons.forEach(button => {
  button.addEventListener('click', () => {
    const digit = button.value;
    if (operation === '') {
      num1 += digit;
      display.value = num1;
    } else {
      num2 += digit;
      display.value = num2;
    }
  });
});

operationButtons.forEach(button => {
  button.addEventListener('click', () => {
    operation = button.value;
    display.value = '';
  });
});

equalButton.addEventListener('click', () => {
  const result = parseFloat(num1) + (operation === '+' ? parseFloat(num2) : 
                                    operation === '-' ? -parseFloat(num2) : 
                                    operation === '*' ? parseFloat(num1) * parseFloat(num2) : 
                                    operation === '/' ? parseFloat(num1) / parseFloat(num2) : 0);
  display.value = result;
  num1 = result.toString();
  num2 = '';
  operation = '';
});

clearButton.addEventListener('click', () => {
  num1 = '';
  num2 = '';
  operation = '';
  display.value = '';
});