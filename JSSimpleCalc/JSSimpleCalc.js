var total = '';
var lhsValue = '';
var operatorForCalc;
var operatorJustBeenSet;

function initialise() {
    clear();
    resetTotal();
    updateCalcDisplay();
}

function clear() {
    lhsValue = 0;
    operatorForCalc = null;
}

function resetTotal() {
    total = 0;
}

function clearAndResetTotal() {
    clear();
    resetTotal();
    updateCalcDisplay();
}

function updateCalcDisplay() {
    document.getElementById("calc_answer_display").value = total.toString();
    document.getElementsByClassName("calc_operator")[0].innerText  = operatorForCalc;
}

function addToTotalString(valueToAdd) {
    if(total.toString().length == 1 && total == 0 || operatorJustBeenSet) {
        total = valueToAdd.toString();
        operatorJustBeenSet = false;
    }
    else {
        total += valueToAdd.toString();
    }
    updateCalcDisplay();
}

function addDecimalPoint() {
    var point = ".";
    if(total.toString().indexOf(point) == -1) {
        total += point;
        operatorJustBeenSet = false;
        updateCalcDisplay();
    }
}

function setOperator(op) {
    operatorForCalc = op;
    lhsValue = parseFloat(total);
    operatorJustBeenSet = true;
    updateCalcDisplay();
}

function calculate() {
    var rhsValue = parseFloat(total);
    var result = rhsValue;
    switch (operatorForCalc) {
        case '+':
            result = lhsValue + rhsValue;
            break;
        case '-':
            result = lhsValue - rhsValue;
            break;
        case '/':
            result = lhsValue / rhsValue;
            break;
        case '*':
            result = lhsValue * rhsValue;
            break;
    }
    total = result;
    clear();
    updateCalcDisplay();
}