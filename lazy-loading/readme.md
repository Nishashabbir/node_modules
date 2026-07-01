Dynamic Imports

Normally:

import { add } from "./math.js";

This happens before your code starts running.

Sometimes you don't want that. Maybe:

A huge chart library should load only when the user clicks "Show Chart".
An admin panel should load only for admins.
A heavy animation library should load only on one page.

That's where dynamic imports come in.

Example
math.js
export function add(a, b) {
    return a + b;
}
app.js
const math = await import("./math.js");

console.log(math.add(2, 3));

Output:

5

import() returns a Promise, which is why we use await.

Another Example
button.addEventListener("click", async () => {
    const math = await import("./math.js");

    console.log(math.add(5, 5));
});

The module loads only when the button is clicked.

This technique is called:

Lazy Loading or Code Splitting.

Frameworks like Next.js do this all the time to improve perform