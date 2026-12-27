// Definition: forEach() executes a callback function once for each element in an array.
// Simple Hindi: Array ke har element par ek-ek karke operation perform karta hai.
// Interview point: forEach() is used when you want to perform an action for each element, not create a new array.


// Question: Write a function using forEach() to calculate the sum of all numbers in an array.
//[10, 20, 30, 40, 50]
//150
function findSumMethodforEach(arr){
    let sum =0;
     arr.forEach((num)=> {sum = sum+num });
    return sum;
}
console.log(findSumMethodforEach([10,20,30,40,50,]))

// Question: Write a function that counts how many even numbers are present in an array using forEach().
//countEvenNumbers([10, 15, 20, 25, 30, 35, 40])
//O/P=4

function findcountEvenNumbersforEach(arr){
    let count =0;
    arr.forEach((num)=>{ if
        (num%2===0)
{        count++;
}
    })
    return count 
}
console.log(findcountEvenNumbersforEach([10, 15, 20, 25, 30, 35, 40]))