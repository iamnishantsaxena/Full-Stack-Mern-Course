const form = document.querySelector('#todo-form');
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const counter = document.querySelector("#counter");

let todos = JSON.parse(localStorage.getItem('todos')) ?? [];

function save() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function render() {
    list.innerHTML = '';
    todos.forEach((todo) => {
        const li = document.createElement('li');
        li.classList.toggle("done", todo.done);

        const text = document.createElement('span');
        text.textContent = todo.text;
        text.addEventListener('click', () => toggleTodo(todo.id));

        const del = document.createElement('button');
        del.textContent = 'Delete';
        del.addEventListener('click', () => removeTodo(todo.id));

        li.append(text, del);
        list.append(li);
    });

    const left = todos.filter((todo) => !todo.done).length;
    counter.textContent = `${left} item${left !== 1 ? 's' : ''} left`;
}

function addTodo(text) {
    todos = [...todos, {id: Date.now(), text, done: false}];
    save();
    render();
}
    
function toggleTodo(id) {
    todos = todos.map((todo) => todo.id === id ? {...todo, done: !todo.done} : todo);
    save();
    render();
}

function removeTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    save();
    render();
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    addTodo(text);
    input.value = "";
    input.focus();
});

render();



