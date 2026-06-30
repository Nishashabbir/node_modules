let todos = [];

export function addTodo(text) {
    todos.push(text);
}

export function getTodos() {
    return todos;
}