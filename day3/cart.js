


// add to cart system and get cart 

let cart =[]
export function addtocart(product)  {
    cart.push(product)
    return cart
}

export function getcart() {
    console.log("here is the cart : ")
    return cart; 
}

// addtocart("apple")
// addtocart("banana")
// console.log(getcart())
