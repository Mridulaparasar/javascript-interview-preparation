// English Definition: The reduceRight() method executes a reducer function on each element of an array from right to left, reducing the array to a single value.

// reduceRight() method array ke har element par reducer function ko right to left  execute karta hai aur array ko reduce karke ek single value return karta hai.
// - reduce() → Left to Right
//- reduceRight() → Right to Left

// - acc = Accumulator (previous calculation ka result).
//- num = Current element.
//- reduceRight() = Right to Left processing.
//- Final result = Single value.

// Question: Use reduceRight() to subtract all numbers from right to left.

const numbers = [5, 10, 15, 20];

const result = numbers.reduceRight((acc, num) => {
  return acc - num;
});

console.log(result);