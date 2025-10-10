// const numbers = [1, 2, 3, 4, 5];
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
// // 1. Use forEach() to log each number multiplied by 2
// console.log("Numbers multiplied by 2:");
const multiplied = numbers.forEach((multiplied) => multiplied * 2);
console.log('Numbers multiplied by 2:' + multiplied);
// // 2. Use map() to create a new array with each number squared
// console.log("Squared numbers:", squared); // [1, 4, 9, 16, 25]
const squared = numbers.map((squared) => squared * squared);
console.log('Squared numbers:' + squared);
// // 3. Use filter() to get only even numbers
// console.log("Even numbers:", evenNumbers); // [2, 4]
const evenNumbers = numbers.filter((evenNumbers) => evenNumbers % 2 === 0);
console.log('Even numbers:' + evenNumbers);
// // 4. Use some() to check if any number is greater than 3
// console.log("Any number > 3:", hasGreaterThanThree); // true
const hasGreaterThanThree = numbers.some(
  (hasGreaterThanThree) => hasGreaterThanThree > 3
);
console.log(hasGreaterThanThree);
// // 5. Use every() to check if all numbers are positive
// console.log("All numbers positive:", allPositive); // true
const allPositive = numbers.every((allPositive) => allPositive > 0);
console.log('Any number > 3:' + allPositive);
