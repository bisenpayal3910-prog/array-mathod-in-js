//MAP()
// har element ko modify karke new array create karta hai

// syntax : array.map((value) =>{})

let numbers = [10,20,30,40]
numbers.map((num => {
    console.log(num + 2)
}))
console.log(numbers) // original array remains unchanged
    
// let numbers = [10,20,30,40]
// let newarr = numbers.map((num => num + 1))
// console.log(newarr) //new array with modified values
// console.log(numbers) // original array remains unchanged


let prices = [100,200,300];
let gst = prices.map((price => price + 18))
console.log(gst);
console.log(prices)  // original array remains unchanged
