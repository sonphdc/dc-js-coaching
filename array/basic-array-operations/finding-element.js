// const fruits = ['apple', 'banana', 'orange', 'grape', 'apple'];
const fruits = ['apple', 'banana', 'orange', 'grape', 'apple'];
console.log(fruits);
// // 1. Find the index of 'orange' using indexOf()
// console.log("Index of 'orange':", orangeIndex); // 2
console.log(fruits.indexOf('orange'));
// // 2. Check if 'banana' exists using includes()
// console.log("Has banana:", hasBanana); // true
console.log(fruits.includes('banana'));
// // 3. Find the last index of 'apple' using lastIndexOf()
// console.log("Last index of 'apple':", lastAppleIndex); // 4
console.log(fruits.lastIndexOf('apple'));
// // 4. Use find() to get the first fruit that starts with 'g'
// console.log("First fruit starting with 'g':", fruitStartingWithG); // grape
const fruit = fruits.find((fruit) => fruit.startsWith('g'));
console.log(fruit);
