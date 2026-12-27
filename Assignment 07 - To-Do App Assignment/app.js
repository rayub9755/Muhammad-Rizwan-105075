// Get HTML Elements

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

const filterButtons = document.querySelectorAll(".filter-btn");


// Get Tasks From Local Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// Save Tasks To Local Storage

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display Tasks

function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    // Filter Tasks

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }


    // Show Empty Message

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    if (tasks.length === 0) {
        emptyMessage.textContent = "No tasks yet. Add your first task!";
    } else if (filteredTasks.length === 0) {
        emptyMessage.textContent = "No tasks found in this filter.";
    }


    // Create Task Elements

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // Task Text

        const span = document.createElement("span");

        span.className = "task-text";
        span.textContent = task.text;


        // Actions Container

        const actions = document.createElement("div");

        actions.className = "task-actions";


        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function() {

            const updatedTask = prompt(
                "Edit your task:",
                task.text
            );

            if (updatedTask !== null && updatedTask.trim() !== "") {

                task.text = updatedTask.trim();

                saveTasks();
                displayTasks();

            }

        });


        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );

            if (confirmDelete) {

                tasks = tasks.filter(t => t.id !== task.id);

                saveTasks();
                displayTasks();

            }

        });


        // Append Elements

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);

    });


    // Update Task Counts

    updateCounts();

}


// Update Statistics

function updateCounts() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;

}


// Add New Task

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }


    const newTask = {

        id: Date.now() + Math.random(),

        text: taskText,

        completed: false

    };


    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();

}


// Add Button Event

addBtn.addEventListener("click", addTask);


// Enter Key Event

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// Filter Tasks

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;


        // Remove Active Class

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });


        // Add Active Class

        button.classList.add("active");

        displayTasks();

    });

});


// Load Tasks When Page Opens

displayTasks();
