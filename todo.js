// const input = document.getElementById('Todo')
// const addbtn = document.getElementById('bttn')
// const list = document.getElementById('Todo-list')

// const saved = localStorage.getItem('todos')
// const todos = saved?  JSON.parse(saved) : [];

// function savetodos(){
// localStorage.setItem('todos',JSON.stringify(todos));
// }

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

let currentFilter = "all";

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


function addTask() {

    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskName,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}


function toggleTask(id) {

    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    displayTasks();
}


function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}


function editTask(id) {

    let task = tasks.find(t => t.id === id);

    let newText = prompt("Edit your task:", task.text);

    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();

        saveTasks();
        displayTasks();
    }
}

function setFilter(filter) {

    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.filter === filter
        );
    });

    displayTasks();
}


function clearCompleted() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    displayTasks();
}


function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {
        taskList.innerHTML =
            '<p style="text-align:center;color:#aaa;padding:20px;">No tasks found! 📝</p>';
    }

    filteredTasks.forEach(task => {

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let check = document.createElement("button");
        check.className = "check-btn";
        check.textContent = task.completed ? "✓" : "";
        check.onclick = () => toggleTask(task.id);

        let text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        let edit = document.createElement("button");
        edit.className = "action-btn edit-btn";
        edit.textContent = "Edit";
        edit.onclick = () => editTask(task.id);

        let del = document.createElement("button");
        del.className = "action-btn delete-btn";
        del.textContent = "Delete";
        del.onclick = () => deleteTask(task.id);

        li.appendChild(check);
        li.appendChild(text);
        li.appendChild(edit);
        li.appendChild(del);

        taskList.appendChild(li);
    });

    updateStats();
}


function updateStats() {

    let total = tasks.length;

    let completed = tasks.filter(
        task => task.completed
    ).length;

    let pending = total - completed;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("total").textContent = total;
    document.getElementById("done").textContent = completed;
    document.getElementById("pending").textContent = pending;

    document.getElementById("percent").textContent =
        percentage + "%";

    document.getElementById("progress").style.width =
        percentage + "%";
}


addBtn.addEventListener("click", addTask);

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        setFilter(this.dataset.filter);
    });
});

document.getElementById("clearBtn")
.addEventListener("click", clearCompleted);

displayTasks();
