// The keys() method returns a new array iterator object containing the keys (indexes) of an array.
// Important points
//- keys() returns array indexes, not values.
//- It does not modify the original array.
//- It returns an iterator object.

// Question: Use the keys() method to print all indexes of the following array.

const skills = ["HTML", "CSS", "JavaScript", "React"];
const result = skills.keys();

for (const key of result) {
  console.log(key);
}