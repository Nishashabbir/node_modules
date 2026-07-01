

import {  getproducts  } from "./product.js";
import { addtocart,  getcart  } from "./cart.js";
import { formatPrice } from "./utils.js";

console.log("the list of products : ")
console.log(getproducts())
const products= getproducts()
// addtocart(getproducts([1])) //you can't do this , it will return the whole list of products , you should store the list somewhere and then add any of it to cart 

addtocart(products[0])
addtocart(products[1])
console.log(getcart())
console.log(formatPrice(900))