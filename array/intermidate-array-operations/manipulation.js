const data = [1, [2, 3], [4, [5, 6]], 7];

// 1. Use flat() to flatten one level
// console.log("Flattened one level:", flattenedOne); // [1, 2, 3, 4, [5, 6], 7]

const flattenedOne = data.flat(1);
console.log('Flattened one level:', flattenedOne);

// 2. Use flat(2) to flatten completely
// console.log("Completely flattened:", flattenedComplete); // [1, 2, 3, 4, 5, 6, 7]

const flattenedComplete = data.flat(2);
console.log('Completely flattened:', flattenedComplete);

// 3. Create array [1,2,3,4,5] and use flatMap() to duplicate each number
// console.log("Duplicated numbers:", duplicated); // [1, 1, 2, 2, 3, 3, 4, 4, 5, 5]

const a = [1, 2, 3, 4, 5];
const duplicated = a.flatMap((num) => [num, num]);
console.log('Duplicated numbers:', duplicated);

// 4. Use join() to convert array to comma-separated string
// console.log("Joined string:", joinedString); // "1, 2, 3, 4, 5"

const b = [1, 2, 3, 4, 5];
const joinedString = b.join(', ');
console.log('Joined string:', joinedString);

// 5. Use slice() to get middle elements without modifying original
// console.log("Middle elements:", middleElements); // [2, 3, 4]
// console.log("Original unchanged:", simpleArray); // [1, 2, 3, 4, 5]

const simpleArray = [1, 2, 3, 4, 5];
const middleElements = simpleArray.slice(1, 4);
console.log('Middle elements:', middleElements);
console.log('Original unchanged:', simpleArray);
