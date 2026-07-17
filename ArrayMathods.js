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






