// some() checks whether at least one element in an array satisfies a condition.output will true or false.
//- Match mil gaya → true
// Koi match nahi mila → false

//Question: Write a function to check whether an array contains at least one negative number using some().
//[10, 20, -5, 30, 40]
// o/p true

function hasNegativeNumber(arr){
    let result = arr.some((num)=>num<0)
    return result;
}
console.log(hasNegativeNumber([10, 20, -5, 30, 40]
));
