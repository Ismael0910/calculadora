let displayValue = '0';
let firstOperand = null;
let waitingForSecondOperand = false;
let operator = null;

function updateDisplay() {
    const display = document.getElementById('result');
    display.textContent = displayValue;
}

function appendToDisplay(value) {
    if (waitingForSecondOperand) {
        displayValue = value;
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === '0' ? value : displayValue + value;
    }
    updateDisplay();
}

function clearDisplay() {
    displayValue = '0';
    firstOperand = null;
    waitingForSecondOperand = false;
    operator = null;
    updateDisplay();
}

function deleteLast() {
    if (displayValue.length > 1) {
        displayValue = displayValue.slice(0, -1);
    } else {
        displayValue = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        // Evaluación segura de la expresión
        const result = evaluateExpression(displayValue);
        displayValue = String(result);
        updateDisplay();
    } catch (error) {
        displayValue = 'Error';
        updateDisplay();
        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}

function evaluateExpression(expression) {
    // Reemplazar símbolos para evaluación
    expression = expression.replace(/×/g, '*').replace(/÷/g, '/');

    // Validar que solo contenga caracteres permitidos
    if (!/^[0-9+\-*/.() ]+$/.test(expression)) {
        throw new Error('Expresión inválida');
    }

    // Evaluar la expresión
    try {
        const result = Function('"use strict"; return (' + expression + ')')();

        // Validar el resultado
        if (!isFinite(result)) {
            throw new Error('Resultado inválido');
        }

        // Redondear el resultado a 10 decimales para evitar problemas de precisión
        return Math.round(result * 10000000000) / 10000000000;
    } catch (e) {
        throw new Error('Error de cálculo');
    }
}

// Soporte para teclado
document.addEventListener('keydown', function(event) {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+' || key === '-') {
        appendToDisplay(key);
    } else if (key === '*') {
        appendToDisplay('*');
    } else if (key === '/') {
        event.preventDefault(); // Prevenir búsqueda del navegador
        appendToDisplay('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        event.preventDefault();
        deleteLast();
    } else if (key === '(' || key === ')') {
        appendToDisplay(key);
    }
});

// Inicializar display
updateDisplay();
