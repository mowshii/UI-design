let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function render() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, i) => {
        list.innerHTML += `
        <li>
            <span onclick="toggle(${i})" class="${task.done ? 'done' : ''}">
                ${task.text}
            </span>
            <button onclick="removeTask(${i})">X</button>
        </li>`;
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value === "") return;

    tasks.push({ text: input.value, done: false });
    input.value = "";
    render();
}

function removeTask(i) {
    tasks.splice(i, 1);
    render();
}

function toggle(i) {
    tasks[i].done = !tasks[i].done;
    render();
}

render();