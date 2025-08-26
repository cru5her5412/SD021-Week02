function calculator(operator, a, b) {
  //   if (operator === "+") {
  //     return add(a, b);
  //   } else if (operator === "-") {
  //     return subtract(a, b);
  //   } else if (operator === "*") {
  //     return multiply(a, b);
  //   } else if (operator === "/") {
  //     return divide(a, b);
  //   } else if (operator === "**") {
  //     return powerof(a, b);
  //   } else {
  //     console.log("Given operator is invalid");
  //   }
  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    case "**":
      return powerof(a, b);
    default:
      console.log("Given operator is invalid");
  }
}
function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}
function divide(a, b) {
  return a / b;
}
function powerof(a, b) {
  return a ** b;
}

console.log(calculator("+", 10, 4));
console.log(calculator("-", 10, 4));
console.log(calculator("*", 10, 4));
console.log(calculator("/", 10, 4));
console.log(calculator("**", 10, 4));
