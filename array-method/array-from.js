// English definition: Array.from() creates a new array from an iterable or array-like object.

//Hindi: Array.from() kisi iterable ya array-like object ko new array mein convert karta hai.
//  Important interview points
//- Array.from() returns a new array.
//- It can convert strings, Sets and array-like objects.
//- It can also apply a mapping function.
//- It does not modify the original iterable.

// Example 1: String to Array
//output ["R", "e", "a", "c", "t"]
const name = "React";

const result = Array.from(name);

console.log(result);
// Example 2: Set to Array
const numbers = new Set([10, 20, 30]);

const ans = Array.from(numbers);

console.log(ans);

//Question: Create an array containing numbers from 1 to 10 using Array.from().
// [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

const  outpurnumber= Array.from({ length: 10 }, (_, index) => index + 1);

console.log(outpurnumber);

