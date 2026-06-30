

// one by one 
// import {add } from './math.js'


// console.log(add(3 , 2, 5))


// together use 
// import {add , sub } from "./math.js"
// console.log(add(20 ,10))
// console.log(sub(20 ,10))

// import * as math  from "./math.js"
// console.log(math.multiply(2 ,4 , 9))


// import {add as sum} from './math.js' //as simply renames the import locally.

// console.log(sum(3 , 2, 5))


// sometimes we use braces to import function and sometimes not 

// why ? becuase when we have named exports we call it inside braces like we already did 
// but when we use another keyword default with export in a function ,  then we can easily export it without the braces 

// like here : 

// import findremainder from './math.js'
// console.log(findremainder( 20 , 10))



// so default exports can be named anything 

// import fr from "./math.js" //here fr is the name that we have given , we could have used anything 
// console.log(fr(10 , 20))

// import banana from "./math.js"
// console.log(banana(10 , 20)) //it still works 


// you can export both named and default functions together , named in braces and default as simply 


// import findremainder , {add , sub} from "./math.js";

// console.log(findremainder(20 , 10)) //it still works 
// console.log(add(10 , 20)) //it still works 
// console.log(sub(20 , 2)) //it still works 



