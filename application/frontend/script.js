// API URL
const API_URL = "/tasks";


// ==================================
// LOAD ALL TASKS
// ==================================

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

            taskList.innerHTML = `
                <p>No tasks available. Add your first task!</p>
            `;

            return;
        }

        tasks.forEach(task => {

            const taskCard = document.createElement("div");

            taskCard.className = "task-card";

            // DynamoDB Task ID
            const taskId = task.Task_id;

            taskCard.innerHTML = `

                <h3>${escapeHTML(task.title)}</h3>

                <p>${escapeHTML(task.description || "No description")}</p>

                <p>
                    <strong>Status:</strong>
                    ${escapeHTML(task.status || "Pending")}
                </p>

                <p>
                    <strong>Priority:</strong>
                    ${escapeHTML(task.priority || "Medium")}
                </p>

                <button
                    class="update-btn"
                    onclick="editTask('${escapeHTML(taskId)}')">
                    Update
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask('${escapeHTML(taskId)}')">
                    Delete
                </button>

            `;

            taskList.appendChild(taskCard);

        });

    } catch (error) {

        console.error("Load Error:", error);

        taskList.innerHTML = `
            <p>Unable to load tasks.</p>
        `;

    }

}


// ==================================
// HTML ESCAPE
// ==================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[char]);

}


// ==================================
// CREATE TASK
// ==================================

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
                description: description,
                status: "Pending",
                priority: "Medium"

            })

        });

        if (!response.ok) {

            throw new Error(await response.text());

        }

        alert("Task created successfully!");

        document.getElementById("title").value = "";

        document.getElementById("description").value = "";

        await loadTasks();

    } catch (error) {

        console.error("Create Error:", error);

        alert("Unable to create task");

    }

}


// ==================================
// EDIT TASK
// ==================================

async function editTask(taskId) {

    try {

        // Get existing task
        const response = await fetch(
            `${API_URL}/${encodeURIComponent(taskId)}`
        );

        if (!response.ok) {

            throw new Error(await response.text());

        }

        const task = await response.json();

        // New Title
        const newTitle = prompt(
            "Enter Task Title:",
            task.title
        );

        if (newTitle === null) return;

        if (!newTitle.trim()) {

            alert("Task title cannot be empty");

            return;

        }

        // New Description
        const newDescription = prompt(
            "Enter Description:",
            task.description || ""
        );

        if (newDescription === null) return;

        // New Status
        const newStatus = prompt(
            "Enter Status (Pending / In Progress / Completed):",
            task.status || "Pending"
        );

        if (newStatus === null) return;

        // New Priority
        const newPriority = prompt(
            "Enter Priority (Low / Medium / High):",
            task.priority || "Medium"
        );

        if (newPriority === null) return;

        // Update API
        await updateTask(

            taskId,

            newTitle.trim(),

            newDescription.trim(),

            newStatus.trim(),

            newPriority.trim()

        );

    } catch (error) {

        console.error("Edit Error:", error);

        alert("Unable to edit task");

    }

}


// ==================================
// UPDATE TASK
// ==================================

async function updateTask(
    taskId,
    title,
    description,
    status,
    priority
) {

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(taskId)}`,
            {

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

            }
        );

        if (!response.ok) {

            throw new Error(await response.text());

        }

        alert("Task updated successfully!");

        await loadTasks();

    } catch (error) {

        console.error("Update Error:", error);

        alert("Unable to update task");

    }

}


// ==================================
// DELETE TASK
// ==================================

async function deleteTask(taskId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `${API_URL}/${encodeURIComponent(taskId)}`,
            {

                method: "DELETE"

            }
        );

        if (!response.ok) {

            throw new Error(await response.text());

        }

        alert("Task deleted successfully!");

        await loadTasks();

    } catch (error) {

        console.error("Delete Error:", error);

        alert("Unable to delete task");

    }

}


// ==================================
// PAGE LOAD
// ==================================

document.addEventListener("DOMContentLoaded", function () {

    loadTasks();

});