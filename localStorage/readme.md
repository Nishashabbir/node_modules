

What is Local Storage technically?
Think of it as:
A small persistent storage provided by the browser for a website.
Each website gets its own storage.
For example:
youtube.com     → its own local storage
github.com      → its own local storage
facebook.com    → its own local storage
They cannot normally access each other's data.
Why do developers use it?
Because JavaScript variables die.
let theme = "dark";
Refresh:
💀 Gone.
But sometimes we want information to survive refreshes and browser restarts.
That's where Local Storage comes in.
Real Use Case #1: Dark Mode
You choose:
🌙 Dark Mode
You refresh.
Should the website forget your preference?
No.
So developers do:
localStorage.setItem("theme", "dark");
Next time:
const theme = localStorage.getItem("theme");
and automatically apply dark mode.
Real Use Case #2: Shopping Cart

Imagine an e-commerce website.

You add:

Laptop
Mouse
Keyboard

Then accidentally refresh.

Should your cart become empty?

No.

So websites save the cart:

localStorage.setItem(
    "cart",
    JSON.stringify(cart)
);
Real Use Case #3: Draft Saving

You're writing a long post on:

Reddit

Your browser crashes.

You reopen the page.

The draft is still there.

Very often, that's Local Storage.

Real Use Case #4: User Preferences
Language: English
Font size: Large
Animations: Off
Sidebar: Collapsed

All these little settings are often stored in Local Storage.

Real Use Case #5: Remembering UI State

Suppose on your dashboard:

✓ Sidebar open
✓ Last selected tab = Analytics
✓ Grid view enabled

Refresh.

Everything remains the same.
That's frequently Local Storage.
Is it used for databases?
No.
Never.
It is:
tiny
browser-only
easy to clear
accessible by JavaScript

A real database lives on the server.

Is it used for authentication?

Sometimes beginners do this:

localStorage.setItem("token", token);

It works.

But for serious applications, storing sensitive authentication data in Local Storage has security concerns, so many applications prefer other approaches like secure cookies depending on their requirements.

Is it just for testing?

No, not at all.

It's used in production websites everywhere.

A good mental model

Think:

Database
    ↓
Server data
Local Storage
    ↓
Small browser-side preferences and temporary app data
When should YOU think of using it?

Whenever you say:

"I want this information to still be there after a page refresh."

Examples:

Theme
Cart
Draft text
User preferences
Remembering UI choices
Small offline data
When should you NOT use it?
Passwords
Credit card data
Large amounts of data
Entire databases
Sensitive information
////////////////////////////////////////////////////////////// EXTENSIVE CONCEPTS 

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

//////////////////////////////////////////////////

The answer to the challenge is:

2

because:

data = [1, 2, 3]

and:

data[1]
is the second element → 2.
Step 6: Storing Objects (Super Important 🚀)
In real applications, we usually store objects, not just arrays.
Example:
let user = {
  name: "Ali",
  age: 22,
  isAdmin: false
};
What happens if we store it directly?
localStorage.setItem("user", user);

Now check:

console.log(localStorage.getItem("user"));

Output:

"[object Object]"

😬 That's useless.

The browser converted the object into a string in a bad way.

The correct way
Save
let user = {
  name: "Ali",
  age: 22,
  isAdmin: false
};

localStorage.setItem(
  "user",
  JSON.stringify(user)
);

Now the stored value becomes:

'{"name":"Ali","age":22,"isAdmin":false}'

This is a JSON string.

Get it back
let user =
  JSON.parse(
    localStorage.getItem("user")
  );

console.log(user);

Output:

{
  name: "Ali",
  age: 22,
  isAdmin: false
}
Access its properties
console.log(user.name);
console.log(user.age);

Output:

Ali
22
Modify it
user.age = 23;

But here's something important:

Does Local Storage update automatically?

❌ No.

This:

user.age = 23;

changes only the variable in memory.

To save the change permanently, you must do:

localStorage.setItem(
  "user",
  JSON.stringify(user)
);
This is the workflow you'll use everywhere
// 1. Get data
let user = JSON.parse(
  localStorage.getItem("user")
);

// 2. Modify it
user.age = 23;

// 3. Save it again
localStorage.setItem(
  "user",
  JSON.stringify(user)
);
Mini challenge

Without running it, tell me what this prints:

let student = {
  name: "Ahmed",
  marks: 90
};

localStorage.setItem(
  "student",
  JSON.stringify(student)
);

let data = JSON.parse(
  localStorage.getItem("student")
);
console.log(data.marks);
//////////////////////////////////////////////////////// CHAPTER 8 
The output is:
90
because:
data = {
  name: "Ahmed",
  marks: 90
}

and:

data.marks

is 90.

Step 7: Deleting Data

There are two ways:

Delete one item.
Delete everything.
removeItem()

Suppose Local Storage contains:

username → Ali
theme    → dark
cart     → [...]

Delete only the theme:

localStorage.removeItem("theme");

Now:

username → Ali
cart     → [...]

Only "theme" is gone.

What happens now?
localStorage.getItem("theme");
Output:
null
because the key no longer exists.
clear()
This removes everything for your website.
localStorage.clear();
Before:

username → Ali
theme    → dark
cart     → [...]

After:

(empty)
Important ⚠️
Be careful with:
localStorage.clear();
because it deletes all Local Storage data for that website, not just one item.
Checking if something exists
let user = localStorage.getItem("user");
If the key doesn't exist:
user === null
So we often do:
if (localStorage.getItem("user")) {
  console.log("User exists");
} else {
  console.log("No user found");
}
Very common pattern

Suppose you're storing a cart.

If no cart exists:

localStorage.getItem("cart");

returns:

null

That's why you'll often see:

let cart =
  JSON.parse(
    localStorage.getItem("cart")
  ) || [];

This means:

"If there is a cart, use it. Otherwise, start with an empty array."

We'll break down this line slowly next because you'll see it in almost every JavaScript project that uses Local Storage.

Question before we proceed:

Can you explain, in your own words, what this does?

JSON.parse(localStorage.getItem("cart")) || []

///////////////////////////////////////// AVOID THIS MISTAKE 
What did you store?
let user = {
  name: "nisha",
  age: "20",
  gender: "female"
};

localStorage.setItem("user", JSON.stringify(user));

This creates ONE key in Local Storage:

user
  ↓
'{"name":"nisha","age":"20","gender":"female"}'
Notice:
Local Storage
-------------
user → '{"name":"nisha","age":"20","gender":"female"}'
There is NO separate key called:
age
gender
name
Why is this null?
localStorage.getItem("age")

Because Local Storage looks like:

user → '{...}'

There is no key named "age".

So:

localStorage.getItem("age")

returns:

null
Why is this also null?
localStorage.getItem(user)

Here you're doing something strange.
getItem() expects a string key, like:
localStorage.getItem("user")
But you're passing the whole object:

{
  name: "nisha",
  age: "20",
  gender: "female"
}

JavaScript converts that object into:

"[object Object]"

So the browser is actually doing:

localStorage.getItem("[object Object]")
There is no key called:
"[object Object]"
Therefore:

null
The correct way

First get the object:

let data = JSON.parse(
  localStorage.getItem("user")
);

Then access its properties:

data.age
data.gender
data.name

or:

console.log(data.age);

Output:

"20"
Visualize it
Local Storage
-------------
user
 ↓
'{"name":"nisha","age":"20","gender":"female"}'

After parsing:

{
  name: "nisha",
  age: "20",
  gender: "female"
}

Now you can do:

data.age

////////////////////////////////////// CHAPTER 9 
Step 8: The Most Common Local Storage Line You'll Ever See

You'll see this everywhere:

let cart = JSON.parse(localStorage.getItem("cart")) || [];

At first, it looks scary, but it's actually doing three simple things.

Step 1: Get the cart
localStorage.getItem("cart")
Suppose Local Storage contains:
cart → '["apple","banana"]'
Then:

localStorage.getItem("cart")

returns:

'["apple","banana"]'
Step 2: Convert it back into an array
JSON.parse(localStorage.getItem("cart"))

becomes:

["apple", "banana"]
But what if no cart exists?

Then:

localStorage.getItem("cart")

returns:

null

So you have:
JSON.parse(null)
Interestingly, this returns:
null
(not an error).

Step 3: || []

The || means:

"If the thing on the left is falsy, use the thing on the right."

So:

null || []

becomes:

[]
Therefore:
let cart = JSON.parse(localStorage.getItem("cart")) || [];

means:

"Load the cart from Local Storage. If there isn't one, start with an empty array."

Example 1: Cart exists
Local Storage:
cart → '["apple","banana"]'
Then:
cart
becomes:

["apple", "banana"]
Example 2: Cart doesn't exist

Local Storage:

(no cart key)

Then:

cart

becomes:

[]
This pattern is used everywhere
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let users = JSON.parse(localStorage.getItem("users")) || [];
Tiny challenge 🧠

Without running it, what is the value of cart here?

localStorage.removeItem("cart");

let cart =
  JSON.parse(localStorage.getItem("cart")) || [];

console.log(cart);

What will be printed?

//////////////////////////////////////////////
AVOID THIS MISTAKE 

removeItem() removes a KEY from Local Storage.
Syntax:
localStorage.removeItem("someKey");
It does not remove properties inside an object.

Example 1: It works here
localStorage.setItem("theme", "dark");
localStorage.setItem("username", "Ali");

Local Storage:

theme    → dark
username → Ali

Now:

localStorage.removeItem("theme");
Local Storage becomes:
username → Ali
The key "theme" is completely deleted.

Example 2: Your case

You stored:

localStorage.setItem(
  "user",
  '{"name":"Ali","theme":"dark"}'
);

Local Storage:

user → '{"name":"Ali","theme":"dark"}'

There is only one key:

"user"

No "theme" key exists.

So:
localStorage.removeItem("theme");
tries to delete:
theme → ???
but there is no such key.
Nothing happens.
If you do this:
localStorage.removeItem("user");

Then the entire thing is removed:

Before:

user → '{"name":"Ali","theme":"dark"}'

After:

(empty)

//////////////////////////////////////////////
JSON.stringify and JSON.parse  

console.log(typeof cart)
VM1231:1 object

console.log( typeof JSON.stringify(cart))
VM1401:1 string
console.log( typeof JSON.parse())

//////////////////////////////////
Question : 
Can you think of a reason why someone might prefer storing an object here instead of just the string "dark"? That's actually a useful design question before we move to the Todo app.

For just one value, this is perfectly fine:
localStorage.setItem("theme", "dark");
No need for an object.
But later, your app might need more settings:

{
  theme: "dark",
  fontSize: 18,
  language: "en",
  animations: true
}

Then it's nicer to store everything together:

localStorage.setItem(
  "settings",
  JSON.stringify({
    theme: "dark",
    fontSize: 18,
    language: "en",
    animations: true
  })
);

Now you have one key:

settings → { ... }

instead of:

theme      → dark
fontSize   → 18
language   → en
animations → true

Both approaches are valid. It depends on how you want to organize your data.
