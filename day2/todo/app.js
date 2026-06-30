

// This is called the "entry point"
// app.js is usually the file that starts everything.


import {
    addTodo,
    getTodos
} from "./todoService.js";

import {
    saveTodos
} from "./storage.js";

import {
    renderTodos
} from "./ui.js";

addTodo("Learn modules");
addTodo("Build project");

renderTodos(getTodos());

saveTodos(getTodos());