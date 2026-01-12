let todos = getTodos();
renderTodos();

todoForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = todoInput.value.trim();
    if (task === "") return;

    todos.push({ text: task, completed: false });
    saveTodos(todos);
    renderTodos();
    todoInput.value = "";
});

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.textContent = todo.text;

        if (todo.completed) {
            li.classList.add("completed");
        }

        li.addEventListener("click", () => {
            todos[index].completed = !todos[index].completed;
            saveTodos(todos);
            renderTodos();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            todos.splice(index, 1);
            saveTodos(todos);
            renderTodos();
        });

        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}
