const API_URL = window.location.origin;

// LOAD ALL TASKS
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        const data = await response.json();
        const tasks = data.tasks;

        const taskList = document.getElementById("taskList");
        taskList.innerHTML = "";

        tasks.forEach(task => {
            const div = document.createElement("div");
            div.className = "task-card";

            div.innerHTML = `
                <h3>${task.title}</h3>
                <p>${task.description || ""}</p>
                <p>Status: ${task.status}</p>
                <p>Priority: ${task.priority}</p>

                <button onclick="editTask('${task.Task_id}')">
                    Update
                </button>

                <button class="delete-btn"
                    onclick="deleteTask('${task.Task_id}')">
                    Delete
                </button>
            `;

            taskList.appendChild(div);
        });

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

// CREATE TASK
async function createTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    if (!title.trim()) {
        alert("Please enter task title");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({title, description})
        });

        if (response.ok) {
            alert("Task created successfully");
            document.getElementById("title").value = "";
            document.getElementById("description").value = "";
            loadTasks();
        } else {
            alert("Failed to create task");
        }
    } catch (error) {
        console.error(error);
        alert("Server connection failed");
    }
}

// EDIT TASK
async function editTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`);
        if (!response.ok) {
            alert("Unable to fetch task");
            return;
        }

        const task = await response.json();

        const newTitle = prompt("Enter new task title:", task.title);
        if (newTitle === null) return;

        if (!newTitle.trim()) {
            alert("Task title cannot be empty");
            return;
        }

        const newDescription = prompt(
            "Enter new description:",
            task.description || ""
        );
        if (newDescription === null) return;

        await updateTask(taskId, newTitle, newDescription,
                         task.status, task.priority);

    } catch (error) {
        console.error(error);
        alert("Error editing task");
    }
}

// UPDATE TASK
async function updateTask(taskId, title, description, status, priority) {
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                title,
                description,
                status,
                priority
            })
        });

        if (response.ok) {
            alert("Task updated successfully");
            loadTasks();
        } else {
            alert("Failed to update task");
        }
    } catch (error) {
        console.error(error);
        alert("Server connection failed");
    }
}

// DELETE TASK
async function deleteTask(taskId) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: "DELETE"
        });

        if (response.ok) {
            alert("Task deleted successfully");
            loadTasks();
        } else {
            alert("Failed to delete task");
        }
    } catch (error) {
        console.error(error);
        alert("Server connection failed");
    }
}

// INITIAL LOAD
loadTasks();