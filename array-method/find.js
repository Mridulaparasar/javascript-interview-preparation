//Definition: find() returns the first element that satisfies a given condition. Agar koi element match nahi hota, toh undefined return karta hai.

//Question: Write a JavaScript function to find the first even number from an array using find().
//[11, 13, 15, 18, 20, 22]
// 18
function findFirstEvenNumber(arr){
        let result = arr.find((num)=>num%2===0)
        return result;
 
}
console.log(findFirstEvenNumber([11, 13, 15, 18, 20, 22]
));