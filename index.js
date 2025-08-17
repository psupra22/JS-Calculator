const display = document.getElementById("display");
const operators = ["/", "*", "+", "-"];
let expression = [];
let opCount = 0;

function addNum(num) {
    let lastInput = expression.at(-1);

    if (lastInput !== undefined && !operators.includes(lastInput)) {
        lastInput = String(lastInput) + num;
        expression[expression.length - 1] = lastInput;
    } else 
        expression.push(num);

    display.value = expression.join("");
}

function addOpp(opp) {
    if (operators.includes(expression.at(-1))) 
        expression[expression.length-1] = opp;
    else {
        expression.push(opp);
        opCount++;
    }

    if (opCount > 1)
        calculate();
    else
        display.value = expression.join("");
}

function calculate() {
    let result = Number(expression[0]);
    opCount = operators.includes(expression.at(-1)) ? 1 : 0;

    for (let i = 1; i < expression.length - 1 - opCount; i++) {
        switch (expression[i]) {
            case "/":
                result /= Number(expression[i+1]);
                i++;
                break;
            case "*":
                result *= Number(expression[i+1]);
                i++
                break;
            case "-":
                result -= Number(expression[i+1]);
                i++
                break;
            case "+":
                result += Number(expression[i+1]);
                i++
                break;
            default:
                display.value = "Error";
                expression = [];
                opCount = 0;
                break;
        }
    }

    if (opCount) {
        let op = expression.at(-1);
        expression = [];
        expression.push(result);
        expression.push(op);
    } else {
        expression = [];
        expression.push(result);
    }

    display.value = expression.join("");
}

function clearDisplay() {
    display.value = "0";
    expression = [];
    opCount = 0;
}

function changeSign() {
    let lastInput = expression.at(-1);
    if (!operators.includes(lastInput)) {
        lastInput *= -1;
        expression[expression.length-1] = lastInput;
        display.value = expression.join("");
    }
}

function toPercent() {
    let lastInput = expression.at(-1);
    if (!operators.includes(lastInput)) {
        lastInput /= 100;
        expression[expression.length-1] = lastInput;
        display.value = expression.join("");
    }
}

function addDecimal() {
    let lastInput = expression.at(-1);
    if (operators.includes(lastInput)) 
        expression.push("0.");
    else if (!String(lastInput).includes("."))
        expression[expression.length - 1] = String(lastInput) + ".";
    
    display.value = expression.join("");
}