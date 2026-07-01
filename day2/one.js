

// const password="1234"

// export function getpasswd() {
//     return password
// }
// console.log(getpasswd()) const password = "12345";

// belongs only to secret.js.
// Other files cannot access it directly.
// They can only access what you export.
// This is called:
// Module encapsulation.

// or better version 
// add to cart system 

// const cart=[]

// export function addtocart(item) {
//     console.log("item is pushed")
//     return cart.push(item)
    // we wanted to know either the item is pushed or not but we can't see it because we are returning the cart and not the console.log statement so we can just remove the return statement and then it will work
// }

// export function getcart() {
//     console.log("here is the cart : ")
//     return cart; 
// }

// now the users can just view the cart and can add an item to cart , but can't do anything else 
    // the print statements should always be before the return statement because the return statement will end the function and nothing after it will be executed so if we want to see the print statements we should always put them before the return statement
