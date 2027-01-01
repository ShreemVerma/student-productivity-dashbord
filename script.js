
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let studyHours = Number(
    localStorage.getItem("studyHours") || 0
);

// Display today's date
document.getElementById("today").textContent =
    new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update dashboard statistics
function updateDashboard() {
    const completed = tasks.filter(
        task => task.completed
    ).length;

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("completedTasks").textContent =
        completed;

    document.getElementById("studyHours").textContent =
        studyHours;

    const percentage = tasks.length
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    document.getElementById("progressText").textContent =
        percentage + "% completed";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Task name
        const span = document.createElement("span");
        span.textContent = task.name;

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(
                item => item.id !== task.id
            );

            saveTasks();
            displayTasks();
        });

        li.append(checkbox, span, deleteBtn);
        taskList.appendChild(li);
    });

    updateDashboard();
}

// Add new task
function addTask() {
    const name = taskInput.value.trim();

    if (name === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        completed: false
    });

    saveTasks();

    taskInput.value = "";

    displayTasks();
}

// Add task using button
addTaskBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

// Save study hours
document.getElementById("saveHoursBtn")
    .addEventListener("click", () => {

        const value =
            document.getElementById("hoursInput").value;

        const hours = Number(value);

        if (
            value.trim() === "" ||
            !Number.isFinite(hours) ||
            hours < 0 ||
            hours > 24
        ) {
            alert("Enter hours between 0 and 24.");
            return;
        }

        studyHours = hours;

        localStorage.setItem("studyHours", studyHours);

        document.getElementById("hoursMessage").textContent =
            "Your study hours have been saved! 💗";

        updateDashboard();
    });

// Load saved information
displayTasks();
