// The fill() method changes all or some elements in an array to a specified static value. It modifies the original array.

//Hindi: fill() array ke elements ko ek given value se replace karta hai.
// Syntax  array.fill(value, start, end);
// - value – Value to insert.
//- start – Starting index (default: 0).
//- end – Ending index (not included).

// Example 1: Fill all elements
const numbers = [10, 20, 30, 40];

numbers.fill(0);

console.log(numbers);
// op [0, 0, 0, 0]

// Example 2: Fill selected elements
const numbersA = [10, 20, 30, 40, 50];

numbersA.fill(100, 1, 3);

console.log(numbersA);
// op [10, 100, 100, 40, 50]
// Question: Replace the elements from index 2 to index 4 with 0 using fill().
const numbersB = [10, 20, 30, 40, 50, 60];
numbersB.fill(0, 2, 5);
console.log(numbersB)
