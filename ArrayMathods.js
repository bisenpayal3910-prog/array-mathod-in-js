// Array methods in javascript 



// filter() method creates a new array with all elements that pass the test implemented by the provided function.
// condition ke baises par elemnt ko select karta hai

let number = [10,15,20,25,30,35,40];
let even = number .filter(num => num % 2 ==0)

console.log(even);
console.log(number);


// exaple 2

let marks=[35,45,90,25,12]
let pass = marks.filter(mark => mark >= 40)
console.log(pass);


// find()
// sirf pehle matching element ko return karta hai

// let numbers = [10,20,30,40];
// let result = numbers.find(num => num > 10);
// console.log(result);


// reduce() Method
// array ke sare elsement ko ek single value me convert karta hai

let n = [10,20,30,40];

let sum = n.reduce((total,num) => total + num, 0)
console.log(sum); 

