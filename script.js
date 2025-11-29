var numberOne = parseInt(prompt("Enter first number"));
var operator = prompt("Enter operator");
var numberTwo = parseInt(prompt("Enter second number"));

if (operator === "+") {
  console.log(numberOne + numberTwo)
} else if (operator === "-") {
  console.log(numberOne - numberTwo)
} else if (operator === "*") {
  console.log(numberOne * numberTwo )
}else {
  console.log("Wrong operator!")
}