export class Calculator {
    constructor() {
        this.currentExpression = '';
        this.result = null;
        this.displayElement = null;
        this.resultElement = null;
        this.display = '0'; // Current display value
        this.firstOperand = null;
        this.operator = null;
        this.waitingForSecondOperand = false;
        this.lastResult = null; // Store the last result
        this.equalsJustPressed = false; // Flag to track if equals was just pressed
    }

    add(a, b) {
        return a + b;
        console.log("Added");
    }

    subtract(a, b) {
        return a - b;
    }

    multiply(a, b) {
        return a * b;
    }

    divide(a, b) {
        if (b === 0) {
            throw new Error("Cannot divide by zero");
        }
        return a / b;
    }

    updateDisplay() {
        if (this.displayElement) {
            this.displayElement.textContent = this.currentExpression || '0';
        }
        if (this.resultElement) {
            this.resultElement.textContent = this.result !== null ? this.result : '';
        }
    }

    appendInput(value) {
        this.currentExpression += value;
        this.updateDisplay();
    }

    clear() {
        this.currentExpression = '';
        this.result = null;
        this.display = '0';
        this.firstOperand = null;
        this.operator = null;
        this.waitingForSecondOperand = false;
        this.lastResult = null;
        this.equalsJustPressed = false;
        this.updateDisplay();
    }

    evaluate() {
        try {
            // Basic validation
            if (!this.currentExpression) {
                return '0';
            }

            // Create tokens from expression
            const tokens = this.tokenize(this.currentExpression);
            
            // Convert to postfix notation (Shunting Yard algorithm)
            const postfix = this.toPostfix(tokens);
            
            // Evaluate postfix expression
            const result = this.evaluatePostfix(postfix);
            
            return typeof result === 'number' && isFinite(result) 
                ? result.toString() 
                : 'Error';
        } catch (error) {
            return 'Error';
        }
    }

    tokenize(expression) {
        const tokens = [];
        let current = '';
        
        for (let i = 0; i < expression.length; i++) {
            const char = expression[i];
            
            if ('0123456789.'.includes(char)) {
                current += char;
            } else if ('+-*/()'.includes(char)) {
                if (current) {
                    tokens.push(Number(current));
                    current = '';
                }
                tokens.push(char);
            }
        }
        
        if (current) {
            tokens.push(Number(current));
        }
        
        return tokens;
    }

    getPrecedence(operator) {
        switch (operator) {
            case '+':
            case '-':
                return 1;
            case '*':
            case '/':
                return 2;
            default:
                return 0;
        }
    }

    toPostfix(tokens) {
        const output = [];
        const operators = [];
        
        for (const token of tokens) {
            if (typeof token === 'number') {
                output.push(token);
            } else if (token === '(') {
                operators.push(token);
            } else if (token === ')') {
                while (operators.length && operators[operators.length - 1] !== '(') {
                    output.push(operators.pop());
                }
                operators.pop(); // Remove '('
            } else {
                while (
                    operators.length && 
                    operators[operators.length - 1] !== '(' && 
                    this.getPrecedence(operators[operators.length - 1]) >= this.getPrecedence(token)
                ) {
                    output.push(operators.pop());
                }
                operators.push(token);
            }
        }
        
        while (operators.length) {
            output.push(operators.pop());
        }
        
        return output;
    }

    evaluatePostfix(tokens) {
        const stack = [];
        
        for (const token of tokens) {
            if (typeof token === 'number') {
                stack.push(token);
            } else {
                const b = stack.pop();
                const a = stack.pop();
                
                switch (token) {
                    case '+':
                        stack.push(this.add(a, b));
                        break;
                    case '-':
                        stack.push(this.subtract(a, b));
                        break;
                    case '*':
                        stack.push(this.multiply(a, b));
                        break;
                    case '/':
                        stack.push(this.divide(a, b));
                        break;
                }
            }
        }
        
        return stack[0];
    }

    inputDigit(digit) {
        if (this.waitingForSecondOperand || this.display === '0' || this.equalsJustPressed) {
            this.display = digit;
            this.waitingForSecondOperand = false;
            this.equalsJustPressed = false;
        } else {
            this.display = this.display + digit;
        }
    }

    inputDecimal() {
        if (this.waitingForSecondOperand) {
            this.display = '0.';
            this.waitingForSecondOperand = false;
            return;
        }

        if (this.display.indexOf('.') === -1) {
            this.display = this.display + '.';
        }
    }

    handleOperator(nextOperator) {
        const inputValue = parseFloat(this.display);

        if (this.operator && this.waitingForSecondOperand) {
            this.operator = nextOperator;
            return;
        }

        if (this.firstOperand === null) {
            if (this.equalsJustPressed) {
                this.firstOperand = this.lastResult; // Use last result if equals was just pressed
            } else {
                this.firstOperand = inputValue;
            }
        } else if (this.operator) {
            const result = this.performCalculation();
            this.display = String(result);
            this.firstOperand = result;
        }

        this.waitingForSecondOperand = true;
        this.operator = nextOperator;
        this.equalsJustPressed = false;
    }

    performCalculation() {
        const secondOperand = parseFloat(this.display);
        let result = 0;

        switch (this.operator) {
            case '+':
                result = this.firstOperand + secondOperand;
                break;
            case '-':
                result = this.firstOperand - secondOperand;
                break;
            case '*':
                result = this.firstOperand * secondOperand;
                break;
            case '/':
                result = this.firstOperand / secondOperand;
                break;
            default:
                return secondOperand;
        }
        return result;
    }

    handleEquals() {
        if (!this.operator) return;

        const inputValue = parseFloat(this.display);
        const result = this.performCalculation();
        this.display = String(result);
        this.lastResult = result; // Store the result
        this.equalsJustPressed = true;
        this.firstOperand = null;
        this.operator = null;
        this.waitingForSecondOperand = false;
    }
}

export function initializeCalculator() {
    const calculator = new Calculator();
    
    // Get display elements
    calculator.displayElement = document.getElementById('expression');
    calculator.resultElement = document.getElementById('result');
    
    // Create calculator UI
    const buttons = [
        'C', '(', ')', '/',
        '7', '8', '9', '*',
        '4', '5', '6', '-',
        '1', '2', '3', '+',
        '0', '.', 'DEL', '='
    ];

    const keypad = document.querySelector('.keypad');
    buttons.forEach(btn => {
        const button = document.createElement('button');
        button.textContent = btn;
        button.classList.add('calc-btn');
        if (btn === 'C') button.classList.add('clear');
        if (btn === '=') button.classList.add('equals');
        button.setAttribute('aria-label', btn);
        
        button.addEventListener('click', () => {
            if (btn === 'C') {
                calculator.clear();
            } else if (btn === 'DEL') {
                calculator.currentExpression = calculator.currentExpression.slice(0, -1);
                calculator.updateDisplay();
            } else if (btn === '=') {
                calculator.result = calculator.evaluate();
                calculator.updateDisplay();
            } else {
                calculator.appendInput(btn);
            }
        });
        
        keypad.appendChild(button);
    });

    // Initialize display
    calculator.updateDisplay();
    return calculator;
}