//  English Definition: The values() method returns a new array iterator object containing the values of an array.
// Question: Use the values() method to print all the values of the given array.

const fruits = ["Apple", "Banana", "Mango", "Orange"];
for (const value of fruits.values()) {
  console.log(value);
}