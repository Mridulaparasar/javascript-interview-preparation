// English: flatMap() first applies a function to each array element (like map()), then flattens the result by one level (like flat()).
// Question: Extract all students' subjects into a single array using flatMap().

const students = [
  { name: "Amit", subjects: ["HTML", "CSS"] },
  { name: "Riya", subjects: ["JavaScript", "React"] },
  { name: "Sam", subjects: ["Node.js", "MongoDB"] }
];



function getAllSubjects(students) {
  return students.flatMap((student) => student.subjects);
}

console.log(getAllSubjects(students));