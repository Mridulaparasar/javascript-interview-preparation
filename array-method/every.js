// - some() → At least one element condition satisfy kare toh true.
//- every() → All elements condition satisfy karein tabhi true.


// Write a function to check whether all numbers in an array are positive using every().
// input [10, 20, 30, 40, 50]
//o/p  Expected output: true

function hasAllPositive(arr){
    let result = arr.every((num)=>num>0)
    return result

}
console.log(hasAllPositive([10, 20, 30, 40, 50]))