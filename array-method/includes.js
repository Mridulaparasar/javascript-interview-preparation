// English definition: The includes() method checks whether an array contains a specific element. It returns true or false.
//Hindi: Ye check karta hai ki array mein koi particular value present hai ya nahi.


//Important interview points
//1. includes() returns a Boolean (true or false).
//2. It does not modify the original array.
//3. It is case-sensitive.
// Syntax: array.includes(searchElement);


// Question 1: Check whether the number 30 exists in the given array.
const numbers = [10, 20, 30, 40, 50];
console.log(numbers.includes(30)
)

//Question 2: Check whether "React" exists in the given array.
const skills = ["HTML", "CSS", "JavaScript", "React"];
console.log(skills.includes("React"))
