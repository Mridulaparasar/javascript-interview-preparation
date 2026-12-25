 //– Shopping Cart


 // Your tasks:
//1. filter() – Select only active products.
//2. map() – Extract their prices.
//3. reduce() – Calculate the total price.
//Expected output:
//60500
const cart = [
    { name: "Laptop", price: 50000, active: true },
    { name: "Mouse", price: 500, active: true },
    { name: "Keyboard", price: 1500, active: false },
    { name: "Monitor", price: 10000, active: true }
];

function CalculateToyal(cart){
    return cart
    .filter((item)=>item.active)
    .map((item)=> item.price)
    .reduce((acc,item)=> acc+item,0)

}
console.log(CalculateToyal(cart));