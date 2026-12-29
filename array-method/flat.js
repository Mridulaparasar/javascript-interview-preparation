// English definition: The flat() method creates a new array with all sub-array elements concatenated into it recursively up to the specified depth.
// Hindi: Agar array ke andar nested arrays hain, toh flat() unhe ek single-level array mein convert karta hai.
//Question 1: Flatten a Nested Array
// Task: Use flat() to convert the nested array into a single-level array.
//Expected output:  [1, 2, 3, 4, 5, 6, 7]
const numbers = [1, 2, [3, 4], 5, [6, 7]];

const result = numbers.flat(Infinity)
console.log(result)
//console.log(numbers.flat(2));
//console.log(numbers.flat());

