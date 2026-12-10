const API_URL = "/tasks";

// Load all tasks
async function loadTasks() {
    const taskList = document.getElementById("taskList");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const data = await response.json();
        const tasks = data.tasks || [];

        taskList.innerHTML = "";

        if (tasks.length === 0) {
            taskList.innerHTML = "<p>No tasks available.</p>";
            return;
        }

        tasks.forEach(task => {
            const taskCard = document.createElement("div");
            taskCard.className = "task-card";

            const title = escapeHTML(task.title || "Untitled");
            const description = escapeHTML(task.description || "No description");
            const status = escapeHTML(task.status || "Pending");
            const priority = escapeHTML(task.priority || "Normal");

            taskCard.innerHTML = `
                <h3>${title}</h3>
                <p>${description}</p>
                <p><strong>Status:</strong> ${status}</p>
                <p><strong>Priority:</strong> ${priority}</p>

                <button onclick="editTask('${task.task_id}')">
                    Update
                </button>

                <button onclick="deleteTask('${task.task_id}')">
                    Delete
                </button>
            `;

            taskList.appendChild(taskCard);
        });

    } catch (error) {
        console.error("Error:", error);
        taskList.innerHTML = "<p>Unable to load tasks.</p>";
    }
}

// Prevent HTML injection when displaying task values
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Create new task
async function createTask() {
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();

    if (!title) {
        alert("Please enter task title");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                description: description
            })
        });

        if (!response.ok) {
            throw new Error("Task creation failed");
        }

        alert("Task created successfully!");

        document.getElementById("title").value = "";
        document.getElementById("description").value = "";

        loadTasks();

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to create task");
    }
}

// Edit task
async function editTask(taskId) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`);

        if (!response.ok) {
            throw new Error("Task not found");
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

        const newStatus = prompt(
            "Enter status (Pending / In Progress / Completed):",
            task.status || "Pending"
        );

        if (newStatus === null) return;

        const newPriority = prompt(
            "Enter priority (Low / Medium / High):",
            task.priority || "Normal"
        );

        if (newPriority === null) return;

        await updateTask(
            taskId,
            newTitle.trim(),
            newDescription.trim(),
            newStatus.trim(),
            newPriority.trim()
        );

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to edit task");
    }
}

// Update task
async function updateTask(taskId, title, description, status, priority) {
    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                description: description,
                status: status,
                priority: priority
            })
        });

        if (!response.ok) {
            throw new Error("Task update failed");
        }

        alert("Task updated successfully!");

        loadTasks();

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to update task");
    }
}

// Delete task
async function deleteTask(taskId) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Task deletion failed");
        }

        alert("Task deleted successfully!");

        loadTasks();

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to delete task");
    }
}

// Load tasks when page opens
document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
});