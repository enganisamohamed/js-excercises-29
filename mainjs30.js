function operate(a, b, callback) {
    return callback(a, b);
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

// 🔥 New functions
function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// Existin
console.log("Addition:", operate(5, 3, add));        
console.log("Subtraction:", operate(5, 3, subtract)); 

// New (Exercise answer)
console.log("Multiplication:", operate(5, 3, multiply)); 
console.log("Division:", operate(6, 3, divide));         