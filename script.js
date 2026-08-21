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
let operator;

function operate(firstOperand, operator, secondOperand) {
    switch (operator) {
        case "+":
            return add(firstOperand, secondOperand)
        case "-":
            return subtract(firstOperand, secondOperand)
        case "*":
            return multiply(firstOperand, secondOperand)
        case "/":
            return divide(firstOperand, secondOperand)
    }
}

const numberFieldText = document.querySelector(".field > p")

const numberButtons = document.querySelectorAll(".num");
numberButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        firstOperand += e.target.textContent;
        numberFieldText.textContent = firstOperand;
    })
})

const operatorButtons = document.querySelectorAll(".op")
operatorButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        operator = e.target.textContent;
    })
})