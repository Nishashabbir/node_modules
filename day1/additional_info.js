

// Step 2: What does reduce() do?
// reduce() takes an array and reduces it to a single value.

// Syntax:

array.reduce((accumulator, currentValue) => {
    // do something
}, initialValue)


// reduce() takes an array and reduces it to a single value.

// Syntax:

// array.reduce((accumulator, currentValue) => {
//     // do something
// }, initialValue)

// In your case:

// numbers.reduce((sum, n) => sum + n, 0)

// means:

// sum → accumulator (running total)
// n → current number
// 0 → starting value of sum

// as an alternative for : 

// let sum = 0;

// for (let n of numbers) {
//     sum = sum + n;
// }

// return sum;

// which gives:

// 10

// Another example: finding maximum
// [3, 7, 2, 9].reduce((max, n) => {
//     return n > max ? n : max;
// }, 3);

// Result:

// 9


// function add(...numbers) {}

// means:

// ... = rest operator
// numbers = just a variable name (you can call it anything).

// For example, these are all valid:

// function add(...numbers) {}
// function add(...args) {}
// function add(...values) {}
// function add(...x) {}


// arrow functions with and without return requirements 

// while using braces you must explicitly return the output 
export function add(...numbers) {
    return numbers.reduce((sum , n)=>{ return sum+n;} , 0)
    
}

console.log(add(1 ,2 , 3, 4))

// while there are chances that you can forget to return the output so better not using braces here 


// export function add(...numbers) {
//     return numbers.reduce((sum , n)=> sum+n , 0)
    
// }
// console.log(add(1 ,2 , 3, 4))