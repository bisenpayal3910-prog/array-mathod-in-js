// reduce() Method
// array ke sare elsement ko ek single value me convert karta hai

let n = [10,20,30,40];

let sum = n.reduce((total,num) => total + num, 0)
console.log(sum); 