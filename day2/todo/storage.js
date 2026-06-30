export function saveTodos(todos) {
    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );
}

export function loadTodos() {
    return JSON.parse(
        localStorage.getItem("todos")
    ) || [];
}