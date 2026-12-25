//squareNumbers([1, 2, 3, 4, 5]);
// [1, 4, 9, 16, 25]

//squareNumbers([2, 3, 6]);
// [4, 9, 36]


//squareNumbers([]);
// []
function squareNumbers(numbers){
let result = numbers.map((num)=>{
    return num * num;
})
    return result;
}
console.log(squareNumbers([1, 2, 3, 4, 5]));
console.log(squareNumbers([2,3,9]));
console.log(squareNumbers([]));


