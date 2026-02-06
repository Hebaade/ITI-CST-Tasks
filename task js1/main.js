// Sum numbers until 0 is entered or sum exceeds 100
// var sum = 0;

// while (true) {
//   var value = prompt("Enter a number (0 to stop):");
//   value = Number(value);
// if (isNaN(value)) {
//     console.log("Please enter a valid number.");
//     continue;
//   }

//   if (value === 0) {
//     break;
//   }

//   sum += value;

//   if (sum > 100) {
//     break;
//   }
// }

// console.log("Total Sum = " + sum);

/////////

// Find the larger of two numbers
// const num1 = prompt("Enter first number:");
// const num2 = prompt("Enter second number:");
// const check = Number(num1) > Number(num2) ? num1 : num2;
// console.log("The larger number is: " + check);

/////////

// Check divisibility by two numbers
// const number = prompt("Enter a number:");
// const DNum1 = prompt("Enter first divisor:");
// const DNum2 = prompt("Enter second divisor:");
// if (number % DNum1 === 0 && number % DNum2 === 0) {
//   console.log(number, "is divisible by both", DNum1, "and", DNum2);
// } else if (number % DNum1 === 0 && number % DNum2 !== 0) {
//   console.log(number, "is divisible by ", DNum1, "only");
// } else if (number % DNum2 === 0 && number % DNum1 !== 0) {
//   console.log(number, "is divisible by ", DNum2, "only");
// } 

/////////

// Sum multiples of 3 or 5 in a given range
// const start = Number(prompt("Enter first number of range:"));
// const end = Number(prompt("Enter second number of range:"));
// let sumORange = 0;
// let mul3="";
// for (let i = start; i <= end; i++) {
//   if (i % 3 === 0) {
//     mul3+=i+",";
//     sumORange += i;
//   }
// }
// console.log("Number multiple of 3:",mul3);
// let mul5="";
// for (let i = start; i <= end; i++) {
//   if (i % 5 === 0) {
//    mul5+=i+",";
//     sumORange += i;
//   }
// }
// console.log("Number multiple of 5:",mul5);

// console.log("total sum is", sumORange);
/////////

// Print a right-angled triangle of stars
// const nRows = Number(prompt("Enter number of rows:"));
// for (let i = 1; i <= nRows; i++) {
//   let stars = "";
//   for (let j = 1; j <= i; j++) {
//     stars += "*";
//   }
//   console.log(stars);
// }

/////////

// Print numbers of a specified kind within a range and their sum
function kindOfNums(x, y, z) {

  let sum = 0;
  let step = x <= y ? 1 : -1;

  for (let i = x; step === 1 ? i <= y : i >= y; i += step) {
    if (
      z === "no" ||
      (z === "odd" && i % 2 !== 0) ||
      (z === "even" && i % 2 === 0)
    ) {
      console.log(i);
      sum += i;
    }
  }
  console.log("Total Sum = " + sum);
}
const numR1 = Number(prompt("Enter first number kindof:"));
const numR2 = Number(prompt("Enter second number:"));
const kind = prompt("Enter kind of numbers (odd / even / no):");

kindOfNums(numR1, numR2, kind);
// ///////
