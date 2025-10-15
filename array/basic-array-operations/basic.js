// CHECKOUT TO ANOTHER BRANCH TO START PRACTICE, RULE OF BRANCH NAME LEARNING/YOUR_NAME
// IF DON'T FOLLOW UP, I WILL REMOVE YOUR BRANCH
const arr = [1, 2, 3, 4, 5];
// const arr2 = [2, 3];

// không sử dụng 2 vòng for, không sử dụng hàm set, độ phức tạp là o(n)
//loại bỏ phần tử ở arr2 ra khỏi arr

// let arr = [1, 2, 3, 4, 5];
console.log('Initial array:', arr);

// // 1. Add 6 to the end using push()
arr.push(6);
console.log('After push(6):', arr); // [1, 2, 3, 4, 5, 6]

// // 2. Remove the first element using shift()

const removed = arr.shift();
console.log('After shift():', arr, 'Removed:', removed); // [2, 3, 4, 5, 6]

// // 3. Add 0 to the beginning using unshift()
arr.unshift(0);
console.log('After unshift(0):', arr); // [0, 2, 3, 4, 5, 6]

// // 4. Remove the last element using pop()

const popped = arr.pop();
console.log('After pop():', arr, 'Removed:', popped); // [0, 2, 3, 4, 5]
arr.length;
console.log('Final length:', arr.length); // 5
