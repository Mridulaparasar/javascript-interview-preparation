//The entries() method returns a new array iterator object containing key-value pairs (index and value) for each element in an array.
// Hindi: Ye array ke har element ka index aur value dono return karta hai.
// Important points
//- entries() returns index and value pairs.
//- It returns an iterator, not a normal array.
//- It does not modify the original array.

// Question: Use entries() to print the index and value of each employee skill.
const skills = ["JavaScript", "React", "TypeScript", "Redux"];

const result = skills.entries();
 for (const [index, value] of result) {
  console.log(index, value);
}