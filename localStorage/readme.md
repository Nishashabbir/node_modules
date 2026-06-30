
Local Storage — Step 1: What is it?

Imagine your JavaScript variables:

let name = "Ali";

You refresh the page:

console.log(name);

❌ Gone. The variable is recreated from scratch.

Sometimes we want data to survive:

page refresh
closing and reopening the browser
coming back tomorrow

The browser gives us a small storage area called Local Storage.

Think of it as a tiny notebook that belongs to your website:

mywebsite.com
---------------
theme = dark
username = Ali
cart = [items]

The data stays there until:

you delete it manually,
your code removes it,
or the user clears browser data.
First thing to know

Local Storage stores data as:

key → value

Like a Python dictionary:

{
    "theme": "dark",
    "username": "Ali"
}

or a JavaScript object:

{
    theme: "dark",
    username: "Ali"
}

except it's stored inside the browser itself.

Your first command

Open the browser console (F12 → Console) and type:

localStorage.setItem("name", "Ali");

Then type:

localStorage.getItem("name");

You should see:

"Ali"

//////////////////////////////////////////////// chapter 2 

everything in Local Storage becomes a string  .. 

Step 2: Understanding setItem() and getItem()

Forget Local Storage for a minute. Think of a Python dictionary:

data = {}

data["name"] = "Ali"
print(data["name"])

Output:

Ali

Local Storage works almost the same way.

setItem()

Syntax:

localStorage.setItem(key, value);

Example:

localStorage.setItem("name", "Ali");

This means:

Key   → "name"
Value → "Ali"

The browser stores:

name = Ali
getItem()

Syntax:

localStorage.getItem(key);

Example:

localStorage.getItem("name");

The browser looks for the key "name" and returns its value.

Output:

"Ali"
Visualize it

After this:

localStorage.setItem("name", "Ali");
localStorage.setItem("city", "Lahore");
localStorage.setItem("theme", "dark");

The browser's storage looks like:

name  → Ali
city  → Lahore
theme → dark

Now:

localStorage.getItem("city");

returns:

"Lahore"
What if the key doesn't exist?
localStorage.getItem("age");

Output:

null

because there is no "age" key.

Small exercise

Run these one by one:

localStorage.setItem("language", "JavaScript");
localStorage.setItem("editor", "VS Code");

Then:

localStorage.getItem("language");
localStorage.getItem("editor");
localStorage.getItem("something");

/////////////////////////////////////////////// CHAPTER 3 
Step 3: Everything in Local Storage is a String

This is probably the most important concept to understand early.

You might think this:

localStorage.setItem("age", 20);

stores the number 20.

It doesn't.

The browser actually stores:

"20"

a string, not a number.

Let's prove it

Run:

localStorage.setItem("age", 20);

let age = localStorage.getItem("age");

console.log(age);
console.log(typeof age);

Output:

20
"string"

Notice:

typeof age

is:

"string"
Another example
localStorage.setItem("isLoggedIn", true);

let logged = localStorage.getItem("isLoggedIn");

console.log(logged);
console.log(typeof logged);

Output:

true
"string"

It's actually:

"true"

not:

true
Why does this matter?

Suppose:

localStorage.setItem("age", 20);

let age = localStorage.getItem("age");

console.log(age + 5);

You might expect:

25

But you get:

"205"

because JavaScript sees:

"20" + 5

which means string concatenation.

Converting back to a number

You can do:

let age = Number(localStorage.getItem("age"));

console.log(age + 5);

Output:

25
Rule to remember
Local Storage stores EVERYTHING as strings.

Even if you save:

numbers
booleans
arrays
objects

they all eventually become strings.

Mini challenge

Predict the output before running:

localStorage.setItem("score", 100);

let score = localStorage.getItem("score");

console.log(score);
console.log(typeof score);
console.log(score + 50);

What do you think the three outputs will be?

/////////////////////////////////////////////////// CHAPTER 4 

Keys can be anything meaningful
localStorage.setItem("username", "Ali");
localStorage.setItem("age", "20");
localStorage.setItem("theme", "dark");
localStorage.setItem("cart", "...");
localStorage.setItem("settings", "...");

The key is just a label, like a variable name.

Think of it as:

key            value
--------------------------------
username    →  Ali
theme       →  dark
cart        →  [...]
settings    →  {...}
Can it store data structures?

Yes! That's actually one of its main uses.

You can store:

Strings ✅
Numbers ✅ (but become strings)
Booleans ✅ (but become strings)
Arrays ✅
Objects ✅

But arrays and objects need a special technique because Local Storage doesn't understand them directly.

For example:

let cart = ["Apple", "Banana"];

You cannot properly save this directly. We need:

JSON.stringify(cart)

We'll learn that now.
///////////////////////////////////////////////////////////   CHAPTER 5 


The browser didn't store an array. It converted the array into a plain string.

Why is this a problem?

Suppose you save:

let cart = ["apple", "orange", "banana"];

Later, you do:

let cart = localStorage.getItem("cart");

console.log(cart[0]);

Output:

"a"

Why?

Because now cart is:

"apple,orange,banana"

which is a string, not an array.

So you can't do things like:

cart.push("mango");     // ❌ Error
cart.length;            // Gives string length, not number of items
cart.map(...);          // ❌ Error
The solution: JSON.stringify()

Before storing the array, convert it into a special JSON string:

let cart = ["apple", "orange", "banana"];

localStorage.setItem(
    "cart",
    JSON.stringify(cart)
);

Now look at what's stored:

console.log(localStorage.getItem("cart"));

Output:

'["apple","orange","banana"]'

Notice something?

This still is a string, but it's a string that preserves the structure of the array.

Think of JSON.stringify() as:
JavaScript Object/Array
            ↓
      JSON String

Example:

["apple", "orange"]

becomes

'["apple","orange"]'
Small exercise

Run this:

let fruits = ["apple", "orange", "banana"];

console.log(typeof fruits);

let data = JSON.stringify(fruits);

console.log(data);
console.log(typeof data);
Before running it, predict:
What is the first typeof?
What is the second typeof?

Try it and tell me the two outputs. Then we'll learn the other half of the story:

JSON.parse()

which converts the JSON string back into a real array or object.


////////////////////////////////////////////////// CHAPTER 6 
5: JSON.parse()

We learned:

JSON.stringify()

takes:

["apple", "orange", "banana"]

and turns it into:

'["apple","orange","banana"]'

which is a string.

But how do we get our array back?

We use:

JSON.parse()

Think of it like this:

Array
  ↓ stringify
JSON String
  ↓ parse
Array again
Example
Save:
let fruits = ["apple", "orange", "banana"];

localStorage.setItem(
  "fruits",
  JSON.stringify(fruits)
);
Read:
let fruits =
  JSON.parse(
    localStorage.getItem("fruits")
  );

console.log(fruits);

Output:

["apple", "orange", "banana"]
Now it's a real array again
fruits.push("mango");

console.log(fruits);

Output:

["apple", "orange", "banana", "mango"]

No errors, because fruits is an actual array.

Verify it
console.log(typeof fruits);
console.log(Array.isArray(fruits));

Output:

object
true

(The typeof of arrays in JavaScript is a weird historical thing—it says "object".)

The pattern you'll use all the time
Save
localStorage.setItem(
  "fruits",
  JSON.stringify(fruits)
);
Load
let fruits =
  JSON.parse(
    localStorage.getItem("fruits")
  );
Tiny challenge

Predict the output:

let numbers = [1, 2, 3];

localStorage.setItem(
  "nums",
  JSON.stringify(numbers)
);

let data =
  JSON.parse(
    localStorage.getItem("nums")
  );

console.log(data[1]);

What will it print?










//////////////////////////////////////////////
JSON.stringify and JSON.parse  

console.log(typeof cart)
VM1231:1 object

console.log( typeof JSON.stringify(cart))
VM1401:1 string
console.log( typeof JSON.parse())



//////////////////////////////////

