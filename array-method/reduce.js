// Find the sum of all numbers in an array.
// [10, 20, 30, 40, 50]
// 150
function totalSum(numbers){
    let result = numbers.reduce((acc,curr)=>{
         return acc+curr
     },0);
     return result;
}
console.log(totalSum([10, 20, 30, 40, 50])) 
console.log(totalSum([10, 20, 30, 40, 50])) 