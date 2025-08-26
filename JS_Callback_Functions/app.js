function addition(a, b) {
  return a + b;
}
function subtraction(a, b) {
  return a - b;
}
function multiplication(a, b) {
  return a * b;
}
function division(a, b) {
  return a / b;
}
function sameValue(a, b) {
  switch (a) {
    case b:
      return true;
    default:
      return false;
  }
}
function powerOf(a, b) {
  return a ** b;
}
function calculator(a, b, operatorCallback) {
  console.log(`doing calculation with ${a} and ${b}`);
  return operatorCallback(a, b);
}
const result = calculator(10, 20, addition);
console.log(result);
const result2 = calculator(10, 20, multiplication);
console.log(result2);
const result3 = calculator(result, result2, addition);
console.log(result3);
console.log(calculator(10, 11, sameValue));
