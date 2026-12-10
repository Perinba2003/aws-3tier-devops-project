// API URL
const API_URL = "/tasks";

// State
let allTasks = [];
let currentFilter = "All";
let taskToDeleteId = null;

// ==================================
// TOAST NOTIFICATION SYSTEM
// ==================================
function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${escapeHTML(message)}</span>
        <button class="icon-btn" onclick="this.parentElement.remove()" aria-label="Dismiss">&times;</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.opacity = "0";
            toast.style.transform = "translateX(20px)";
            toast.style.transition = "all 0.2s ease";
            setTimeout(() => toast.remove(), 200);
        }
    }, 3500);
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
// LOAD & RENDER TASKS
// ==================================
async function loadTasks() {
    const taskList = document.getElementById("taskList");

    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }

        const data = await response.json();
        allTasks = data.tasks || [];
        renderTasks();
    } catch (error) {
        console.error("Load Error:", error);
        taskList.innerHTML = `
            <div class="empty-state">
                <h3>Unable to connect to backend</h3>
                <p>Please check that your FastAPI server is running and try refreshing.</p>
            </div>
        `;
        showToast("Unable to load tasks from server.", "error");
    }
}

function setFilter(filter) {
    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === filter);
    });

    renderTasks();
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    const countBadge = document.getElementById("taskCountBadge");

    const filteredTasks = currentFilter === "All"
        ? allTasks
        : allTasks.filter(t => (t.status || "Pending") === currentFilter);

    countBadge.textContent = filteredTasks.length;
    taskList.innerHTML = "";

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <h3>No ${currentFilter === "All" ? "" : currentFilter.toLowerCase() + " "}tasks found</h3>
                <p>${currentFilter === "All"
                    ? "Create your first DevOps task using the form on the left."
                    : "Switch filters or update a task status to see items here."}</p>
            </div>
        `;
        return;
    }

    filteredTasks.forEach(task => {
        const taskId = task.Task_id;
        const status = task.status || "Pending";
        const priority = task.priority || "Medium";

        const statusClass = `status-${status.toLowerCase().replace(/\s+/g, "-")}`;
        const priorityClass = `priority-${priority.toLowerCase()}`;
        const shortId = String(taskId).slice(0, 8);

        const taskCard = document.createElement("div");
        taskCard.className = "task-card";
        taskCard.innerHTML = `
            <div>
                <div class="task-card-top">
                    <span class="badge ${statusClass}">${escapeHTML(status)}</span>
                    <span class="badge ${priorityClass}">${escapeHTML(priority)}</span>
                </div>
                <h3 class="task-title" style="margin-top: 12px;">${escapeHTML(task.title)}</h3>
                <p class="task-desc">${escapeHTML(task.description || "No description provided.")}</p>
            </div>

            <div class="task-card-footer">
                <span class="task-id-label" title="${escapeHTML(taskId)}">#${escapeHTML(shortId)}</span>
                <div class="task-actions">
                    <button type="button" class="action-btn" onclick="openEditModal('${escapeHTML(taskId)}')">
                        Edit
                    </button>
                    <button type="button" class="action-btn delete" onclick="openDeleteModal('${escapeHTML(taskId)}')">
                        Delete
                    </button>
                </div>
            </div>
        `;

        taskList.appendChild(taskCard);
    });
}

// ==================================
// CREATE TASK
// ==================================
async function handleCreateSubmit(event) {
    event.preventDefault();

    const titleInput = document.getElementById("title");
    const descInput = document.getElementById("description");
    const statusInput = document.getElementById("status");
    const priorityInput = document.getElementById("priority");
    const createBtn = document.getElementById("createBtn");

    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    const status = statusInput.value;
    const priority = priorityInput.value;

    if (!title) {
        showToast("Please enter a task title.", "error");
        titleInput.focus();
        return;
    }

    createBtn.disabled = true;
    createBtn.textContent = "Adding...";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description, status, priority })
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        document.getElementById("createTaskForm").reset();
        showToast("Task created successfully!", "success");
        await loadTasks();
    } catch (error) {
        console.error("Create Error:", error);
        showToast("Unable to create task.", "error");
    } finally {
        createBtn.disabled = false;
        createBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Task
        `;
    }
}

// ==================================
// EDIT MODAL & UPDATE TASK
// ==================================
function openEditModal(taskId) {
    const task = allTasks.find(t => String(t.Task_id) === String(taskId));
    if (!task) {
        showToast("Task not found.", "error");
        return;
    }

    document.getElementById("editTaskId").value = task.Task_id;
    document.getElementById("editTitle").value = task.title || "";
    document.getElementById("editDescription").value = task.description || "";
    document.getElementById("editStatus").value = task.status || "Pending";
    document.getElementById("editPriority").value = task.priority || "Medium";

    document.getElementById("editModal").classList.remove("hidden");
}

function closeEditModal() {
    document.getElementById("editModal").classList.add("hidden");
}

async function handleEditSubmit(event) {
    event.preventDefault();

    const taskId = document.getElementById("editTaskId").value;
    const title = document.getElementById("editTitle").value.trim();
    const description = document.getElementById("editDescription").value.trim();
    const status = document.getElementById("editStatus").value;
    const priority = document.getElementById("editPriority").value;
    const saveBtn = document.getElementById("saveEditBtn");

    if (!title) {
        showToast("Task title cannot be empty.", "error");
        return;
    }

    saveBtn.disabled = true;
    saveBtn.textContent = "Saving...";

    try {
        const response = await fetch(`${API_URL}/${encodeURIComponent(taskId)}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description, status, priority })
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        closeEditModal();
        showToast("Task updated successfully!", "success");
        await loadTasks();
    } catch (error) {
        console.error("Update Error:", error);
        showToast("Unable to update task.", "error");
    } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = "Save Changes";
    }
}

// ==================================
// DELETE MODAL & REMOVE TASK
// ==================================
function openDeleteModal(taskId) {
    const task = allTasks.find(t => String(t.Task_id) === String(taskId));
    taskToDeleteId = taskId;

    document.getElementById("deleteTaskName").textContent = task ? `"${task.title}"` : "this task";
    document.getElementById("deleteModal").classList.remove("hidden");
}

function closeDeleteModal() {
    taskToDeleteId = null;
    document.getElementById("deleteModal").classList.add("hidden");
}

async function confirmDeleteTask() {
    if (!taskToDeleteId) return;

    const confirmBtn = document.getElementById("confirmDeleteBtn");
    confirmBtn.disabled = true;
    confirmBtn.textContent = "Deleting...";

    try {
        const response = await fetch(`${API_URL}/${encodeURIComponent(taskToDeleteId)}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        closeDeleteModal();
        showToast("Task deleted successfully.", "success");
        await loadTasks();
    } catch (error) {
        console.error("Delete Error:", error);
        showToast("Unable to delete task.", "error");
    } finally {
        confirmBtn.disabled = false;
        confirmBtn.textContent = "Delete Task";
    }
}

// Close modals on Escape key or backdrop click
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeEditModal();
        closeDeleteModal();
    }
});

document.addEventListener("click", (e) => {
    if (e.target.id === "editModal") closeEditModal();
    if (e.target.id === "deleteModal") closeDeleteModal();
});

// ==================================
// PAGE LOAD
// ==================================
document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
});