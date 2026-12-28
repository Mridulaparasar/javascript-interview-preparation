// Interview definition: The splice() method changes the contents of an array by adding, removing, or replacing elements.
// Syntax:
// array.splice(start, deleteCount, item1, item2);
//      start – Kis index se operation start hoga.
//      deleteCount – Kitne elements delete karne hain.
//      item1, item2 – Kaun se new elements add karne hain.

// Question 1: Replace an element
//Task: Use the splice() method to remove "Banana" and replace it with "Grapes".

const fruits = ["Apple", "Banana", "Mango", "Orange"];
fruits.splice(1,1,"Grapes")
console.log(fruits)


//Question 2: Remove elements
//Task: Use splice() to remove two elements starting from index 2.
//Expected output:[10, 20, 50, 60]
const numbers = [10, 20, 30, 40, 50, 60];
numbers.splice(2,2)
console.log(numbers)

//Question 3: Insert Elements
// Task: Use splice() to insert "Green" and "Black" at index 1 without removing any existing elements.
// Expected output:["Red", "Green", "Black", "Blue", "Yellow"]

const colors = ["Red", "Blue", "Yellow"];

colors.splice(1,0,"Green","Black")
console.log(colors)
