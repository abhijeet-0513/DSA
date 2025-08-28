// create a function which take 2 parameter students array and a specific student name and return that student object if found, otherwise return null

// write short solution

const students = [
  { id: 1, name: "Emma Thompson", age: 20, grade: "A" },
  { id: 2, name: "James Wilson", age: 19, grade: "B+" },
  { id: 3, name: "Sarah Davis", age: 21, grade: "A-" },
  { id: 4, name: "Michael Chen", age: 20, grade: "B" },
  { id: 5, name: "Isabella Garcia", age: 19, grade: "A" },
  { id: 6, name: "Lucas Brown", age: 22, grade: "B+" },
  { id: 7, name: "Sophia Kim", age: 20, grade: "A-" },
  { id: 8, name: "Oliver Smith", age: 21, grade: "B" },
  { id: 9, name: "Ava Johnson", age: 19, grade: "A" },
  { id: 10, name: "Ethan Williams", age: 20, grade: "B+" },
];

// function findStudent(students, studentName) {
//   for (let i = 0; i < students.length; i++) {
//     if (students[i].name === studentName) {
//       return students[i];
//     }
//     return null;
//   }
// }

function findStudent(students, studentName) {
  return students.find((student) => student.name === studentName) || null;
}

console.log(findStudent(students, "Emma Thompson")); // { id: 1, name: "Emma Thompson", age: 20, grade: "A" }
console.log(findStudent(students, "John Doe")); // null
