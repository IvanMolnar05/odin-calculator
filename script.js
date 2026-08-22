function add(a, b) {
    return a + b
}

function subtract(a, b) {
    return a - b
}

function multiply(a, b) {
    return a * b
}

function divide(a, b) {
    return a / b
}

let firstOperand = "";
let secondOperand = "";
let operator = "";

function operate(firstOperand, operator, secondOperand) {
    if (firstOperand == "." || secondOperand == ".") {
        return "ERROR!"
    }

    switch (operator) {
        case "+":
            return add(Number(firstOperand), Number(secondOperand))
        case "-":
            return subtract(Number(firstOperand), Number(secondOperand))
        case "*":
            return multiply(Number(firstOperand), Number(secondOperand))
        case "/":
            if (secondOperand == 0) {
                return "ERROR!"
            }
            return divide(Number(firstOperand), Number(secondOperand))
    }
}

const numberFieldText = document.querySelector(".field > p");

const numberButtons = document.querySelectorAll(".num");
numberButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        if (operator === "") {
            firstOperand += e.target.textContent;
            numberFieldText.textContent = firstOperand;
        } else {
            secondOperand += e.target.textContent;
            numberFieldText.textContent = secondOperand;
        }
    })
})

const operatorButtons = document.querySelectorAll(".op");
operatorButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        if (secondOperand) {
            firstOperand = operate(firstOperand, operator, secondOperand);
            if (firstOperand === "ERROR!") {
                numberFieldText.textContent = firstOperand
                firstOperand = "";
            } else {
                numberFieldText.textContent = Math.round(firstOperand * 1000) / 1000;
            }
            operator = "";
            secondOperand = "";
        }

        if (firstOperand) {
            operator = e.target.textContent;
        }
    })
})

const equals = document.querySelector("#equals");
equals.addEventListener("click", () => {
    if (firstOperand == "" || operator == "" || secondOperand == "") {
        return
    }
    firstOperand = operate(firstOperand, operator, secondOperand);
    if (firstOperand === "ERROR!") {
        numberFieldText.textContent = firstOperand
    } else {
        numberFieldText.textContent = Math.round(firstOperand * 1000) / 1000;
    }
    firstOperand = "";
    operator = "";
    secondOperand = "";
})

function clear() {
    firstOperand = ""
    secondOperand = ""
    operator = ""
    numberFieldText.textContent = ""
}

const clearButton = document.querySelector(".clear");
clearButton.addEventListener("click", clear);

const decimalButton = document.querySelector(".decimal");
decimalButton.addEventListener("click", (e) => {
    if (operator === "") {
        if (firstOperand.includes(".")) {
            return
        }
        firstOperand += e.target.textContent;
        numberFieldText.textContent = firstOperand;
    } else {
        if (secondOperand.includes(".")) {
            return
        }
        secondOperand += e.target.textContent;
        numberFieldText.textContent = secondOperand;
    }
})

const backspaceButton = document.querySelector(".backspace");
backspaceButton.addEventListener("click", () => {
    if (operator === "") {
        firstOperand = firstOperand.slice(0, -1)
        numberFieldText.textContent = firstOperand;
    } else {
        secondOperand = secondOperand.slice(0, -1)
        numberFieldText.textContent = secondOperand;
    }
})