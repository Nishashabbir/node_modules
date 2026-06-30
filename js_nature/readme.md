A lot of people get confused here, so you're not alone. The statement "JavaScript is asynchronous" is actually not completely true.

JavaScript itself is single-threaded and synchronous by default. It executes one line at a time.

Example: Synchronous Code
console.log("1");
console.log("2");
console.log("3");

Output:

1
2
3

JavaScript waits for each line to finish before moving to the next one.

Then why do people say JS is asynchronous?

Because JavaScript can delegate some tasks (like timers, network requests, file operations) to the browser or Node.js environment and continue running other code.

Example:

console.log("1");

setTimeout(() => {
  console.log("2");
}, 1000);

console.log("3");

Output:

1
3
2

Many beginners think:

"JS didn't wait, so JS is asynchronous."

What's actually happening:

console.log("1") runs.

setTimeout tells the browser:

"Hey, after 1 second, run this function."

JavaScript doesn't sit and wait.
console.log("3") runs immediately.
After 1 second, the callback is put into the callback queue and eventually executed.
Visual Flow
Call Stack:
-------------
console.log("1")
setTimeout(...)
console.log("3")
-------------

After 1 second:

Callback Queue:
---------------
() => console.log("2")
---------------

Then the Event Loop moves it back to the Call Stack.

Another Example
console.log("Start");

fetch("https://api.example.com/users")
  .then(() => {
    console.log("Data received");
  });

console.log("End");

Output:

Start
End
Data received

Again, JavaScript doesn't wait for the network request.

What about async/await?

People think await blocks JavaScript.

async function getData() {
  console.log("1");

  await fetch("https://api.example.com/users");

  console.log("2");
}

getData();
console.log("3");

Output:

1
3
2

await only pauses that async function, not the entire JavaScript program.

If JavaScript really waited…

Imagine:

console.log("Start");

while (true) {}

console.log("End");

Output:

Start

The browser freezes because JavaScript is truly waiting here (blocking).

The correct statement

❌ "JavaScript is asynchronous."

✅ "JavaScript is synchronous and single-threaded, but it can perform asynchronous operations through Web APIs/Node APIs and the Event Loop."

One final example to test yourself

What will this print?

console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");

Answer:

A
D
C
B

Why?

A → synchronous
setTimeout → macrotask queue
Promise.then → microtask queue
D → synchronous
Microtasks run first → C
Then macrotasks → B