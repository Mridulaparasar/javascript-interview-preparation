// English definition: The join() method joins all elements of an array into a string, using a specified separator.
// Remember:
//- join() returns a string.
//- It does not modify the original array.
//- Default separator is comma (,).
// Question 1: Convert the following array into a single string separated by " - ".
// o/p = HTML - CSS - JavaScript - React
const skills = ["HTML", "CSS", "JavaScript", "React"];
const result = skills.join(" - ")
console.log(result)
console.log(typeof result);