 // The copyWithin() method copies a sequence of array elements to another position within the same array without changing its length. It modifies the original array.
// Hindi: Ye same array ke elements ko copy karke kisi doosri position par replace karta hai. Original array change hota hai.
//   Syntax
//  array.copyWithin(target, start, end);

//- target – Index where copied elements will be placed.
//- start – Index from where copying starts.
//- end – Index where copying stops (excluded).

// Question: Copy elements from index 2 to index 3 and place them starting at index 0.
 const numbers = [10, 20, 30, 40, 50, 60];

 numbers.copyWithin(0,2,4)
 console.log(numbers)

