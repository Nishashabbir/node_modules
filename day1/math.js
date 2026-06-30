
// creating the functions for multiple  parameters without guessing the number of parameters




export function add(...numbers) {
    return numbers.reduce((sum , n)=>{ return sum+n} , 0)
    
}

// export means that we are making this function available to be used in otherfile

export function sub( a, b) {
    return a-b ; 
    
}
// console.log(sub(10 , 8))


export function multiply(...numbers) {
    return numbers.reduce((mul , n )=> mul*n , 1)
    
}


export default function findremainder( a, b) {
    return a%b ; 
    
}