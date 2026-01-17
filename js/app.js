const form = document.getElementById("managerForm");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const statusInput = document.getElementById("status");
const tableBody = document.getElementById("managerTableBody");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEdit");

const titleError = document.getElementById("titleError");
const descriptionError = document.getElementById("descriptionError");
const statusError = document.getElementById("statusError");

let editingIndex = null; // Global variable to track edited manager index
function loadManagers() {
    return JSON.parse(localStorage.getItem("managers")) || [];
}
function saveManagers(managers) {
    localStorage.setItem("managers", JSON.stringify(managers));
}
function displayManagers() {
    const managers = loadManagers();
    tableBody.innerHTML = "";

    managers.forEach((manager, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${escapeHtml(manager.title)}</td>
                <td>${escapeHtml(manager.description)}</td>
                <td>${escapeHtml(manager.status)}</td>
                <td class="actions">
                    <button onclick="editManager(${index})">Edit</button>
                    <button onclick="deleteManager(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function escapeHtml(text) {
    if (text === null || text === undefined) return "";
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function validateForm() {
    let valid = true;

        titleError.innerText = ""; // Reset errors
    descriptionError.innerText = "";
    statusError.innerText = "";

    if (titleInput.value.trim() === "") {
        titleError.innerText = "Title is required.";
        valid = false;
    }

    if (descriptionInput.value.trim() === "") {
        descriptionError.innerText = "Description is required.";
        valid = false;
    }

    if (statusInput.value.trim() === "") {
        statusError.innerText = "Status is required.";
        valid = false;
    }

    return valid;
}
form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateForm()) return;

    const managers = loadManagers();
    const managerData = {
        title: titleInput.value.trim(),
        description: descriptionInput.value.trim(),
        status: statusInput.value
    };

    if (editingIndex === null) {
              managers.push(managerData);  // Add new manager
    } else {
               managers[editingIndex] = managerData;  // Update existing manager
        editingIndex = null;
        submitBtn.innerText = "Save Task";
        cancelEditBtn.style.display = "none";
    }

    saveManagers(managers);
    displayManagers();
    form.reset();
});

function editManager(index) {
    const managers = loadManagers();
    const manager = managers[index];

    titleInput.value = manager.title;
    descriptionInput.value = manager.description;
    statusInput.value = manager.status;

    editingIndex = index;
    submitBtn.innerText = "Update Task";
    cancelEditBtn.style.display = "inline-block";
}

cancelEditBtn.addEventListener("click", function() {
    editingIndex = null;
    form.reset();
    submitBtn.innerText = "Save Task";
    cancelEditBtn.style.display = "none";

     titleError.innerText = "";
    descriptionError.innerText = "";
    statusError.innerText = "";
});

function deleteManager(index) {
    if (!confirm("Delete this task?")) return;
    const managers = loadManagers();
    managers.splice(index, 1);
    saveManagers(managers);
    displayManagers();

    if (editingIndex === index) {
        cancelEditBtn.click();
    }
}


// (function () {
//     displayManagers();
// })();