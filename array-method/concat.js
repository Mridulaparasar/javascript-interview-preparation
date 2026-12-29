
//English definition: The concat() method merges two or more arrays and returns a new array.
// Hindi: Do ya usse zyada arrays ko combine karke ek new array banata hai.

// Question 1: Merge the following three arrays using concat().
// Expected output:["Apple", "Banana", "Potato", "Tomato", "Mango", "Orange"]
const fruits = ["Apple", "Banana"];
const vegetables = ["Potato", "Tomato"];
const otherFruits = ["Mango", "Orange"];
const result = fruits.concat(vegetables,otherFruits) 
console.log(result);