// Interview question: Find all even numbers from an array.
// [10, 15, 20, 25, 30, 35, 40]
//op [10, 20, 30, 40]

function filterMehod(numbers){
    let result = numbers.filter((num) => num % 2 === 0 );
    return result
}
console.log(filterMehod( [10, 15, 20, 25, 30, 35, 40]))