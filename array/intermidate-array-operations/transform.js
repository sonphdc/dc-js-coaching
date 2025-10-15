const students = [
  { name: 'Alice', age: 20, grade: 85 },
  { name: 'Bob', age: 22, grade: 92 },
  { name: 'Charlie', age: 19, grade: 78 },
  { name: 'Diana', age: 21, grade: 88 },
];

// // 1. Use map() to create an array of student names only
// console.log("Student names:", names); // ['Alice', 'Bob', 'Charlie', 'Diana']

const names = students.map((student) => student.name);
console.log('Student names:', names);

// // 2. Use filter() to get students with grade > 80
// console.log("Students with grade > 80:", highGradeStudents);

const highGradeStudents = students.filter((student) => student.grade > 80);
console.log('Students with grade > 80:', highGradeStudents);

// // 3. Use find() to get the student named 'Bob'
// console.log("Student Bob:", bob);

const bob = students.find((student) => student.name === 'Bob');
console.log('Student Bob:', bob);

// // 4. Use sort() to sort students by age
// console.log("Sorted by age:", sortedByAge);

const sortedByAge = [...students].sort((a, b) => a.age - b.age);
console.log('Sorted by age:', sortedByAge);

// // 5. Use reduce() to calculate the average grade
// console.log("Average grade:", averageGrade); // 85.75

const averageGrade =
  students.reduce((sum, student) => sum + student.grade, 0) / students.length;
console.log('Average grade:', averageGrade);
