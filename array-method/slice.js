// Definition: slice() returns a shallow copy of a portion of an array without modifying the original array.

//Hindi: Array ke kisi specific part ko nikal kar new array deta hai, original array change nahi hota.

//Important: slice(start, end) mein end index include nahi hota.

// Create a function getFirstThreeElements(arr) using slice().
//[10, 20, 30, 40, 50, 60]
//op=[10, 20, 30]

function getFirstThreeElements(arr){
    return arr.slice((0,3))
}
console.log(getFirstThreeElements([10, 20, 30, 40, 50, 60]));