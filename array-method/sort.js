// English definition: The sort() method sorts the elements of an array and returns the sorted array.

//Hindi explanation: sort() array ke elements ko ascending ya descending order mein arrange karta hai.

// Write a function to sort the given numbers in ascending order using sort().
//const numbers = [45, 10, 80, 5, 25, 60];
// const numbers = [45, 10, 80, 5, 25, 60];
//o/p= [5, 10, 25, 45, 60, 80]

function sortAscending(arr) {
 let result=arr.sort(
    (a,b)=>a-b)
    return result

}

console.log(sortAscending([45, 10, 80, 5, 25, 60]));


function sortDescending(arr) {
 let result=arr.sort(
    (a,b)=>b-a)
    return result

}

console.log(sortDescending([45, 10, 80, 5, 25, 60]));

// Remember this interview point
//- sort() → modifies original array.
//- toSorted() → creates a new sorted array.

// 1. sort() kab use karein?
//Jab tum original array ko hi sort karna chahti ho aur original order preserve karna zaroori nahi hai.

//Example: Admin dashboard mein employees ko salary ke according sort karna.

const salaries = [30000, 50000, 20000, 40000];

salaries.sort((a, b) => a - b);

console.log(salaries);
// [20000, 30000, 40000, 50000]

// 2. toSorted() kab use karein?
// Jab original array ko safe rakhna ho aur sorted copy chahiye.

//Example: E-commerce website mein products ko price ke according sort karna, lekin original product list change nahi karni.
const products = [500, 200, 1000, 300];

const sortedProducts = products.toSorted((a, b) => a - b);

console.log(sortedProducts);
// [200, 300, 500, 1000]

console.log(products);
// [500, 200, 1000, 300]