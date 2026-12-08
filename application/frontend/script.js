const API_URL = window.location.origin;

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
            <button class="delete-btn" onclick="deleteTask('${task.Task_id}')">
                Delete
            </button>
        `;

            taskList.appendChild(div);
        });
    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}

async function createTask() {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    if (!title.trim()) {
        alert("Please enter task title");
        return;
    }

    const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, description })
    });

    if (response.ok) {
        // alert("Task created successfully");
        document.getElementById("title").value = "";
        document.getElementById("description").value = "";
        loadTasks();
    } else {
        alert("Failed to create task");
    }
}

async function deleteTask(taskId) {
    const response = await fetch(`${API_URL}/tasks/${taskId}`, {
        method: "DELETE"
    });

    // if (response.ok) {
    //     alert("Task deleted successfully");
    //     loadTasks();
    // } else {
    //     alert("Failed to delete task");
    // }
}

loadTasks();
