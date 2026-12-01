const API_URL = "http://localhost:5000/users";

const userForm = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const roleInput = document.getElementById("role");
const submitBtn = document.getElementById("submitBtn");
const userList = document.getElementById("userList");

let editingId = null;

async function loadUsers() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Failed to load users");
        }
        const users = await response.json();

        userList.innerHTML = "";

        for (let i = 0; i < users.length; i++) {
            const user = users[i];
            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = user.name;

            const emailCell = document.createElement("td");
            emailCell.textContent = user.email;

            const ageCell = document.createElement("td");
            ageCell.textContent = user.age;

            const roleCell = document.createElement("td");
            roleCell.textContent = user.role || "-";

            const actionsCell = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.className = "edit-btn";
            editBtn.textContent = "Edit";
            editBtn.addEventListener("click", () => editUser(user._id, user.name, user.email, user.age, user.role));

            const deleteBtn = document.createElement("button");
            deleteBtn.className = "delete-btn";
            deleteBtn.textContent = "Delete";
            deleteBtn.addEventListener("click", () => deleteUser(user._id));

            actionsCell.append(editBtn, " ", deleteBtn);
            row.append(nameCell, emailCell, ageCell, roleCell, actionsCell);
            userList.appendChild(row);
        }
    } catch (err) {
        console.error(err);
        alert("Could not connect to the backend server. Make sure it is running on port 5000.");
    }
}

userForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const userData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
        role: roleInput.value
    };

    try {
        const url = editingId === null ? API_URL : `${API_URL}/${editingId}`;
        const method = editingId === null ? "POST" : "PUT";

        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        const data = await response.json();
        if (!response.ok) {
            alert(data.message || "Operation failed");
            return;
        }

        if (editingId !== null) {
            editingId = null;
            submitBtn.textContent = "Add User";
        }

        userForm.reset();
        loadUsers();
    } catch (err) {
        console.error(err);
        alert("Request failed. Make sure the backend server is running.");
    }
});

function editUser(id, name, email, age, role) {
    editingId = id;
    nameInput.value = name;
    emailInput.value = email;
    ageInput.value = age;
    roleInput.value = role || "";
    submitBtn.textContent = "Update User";
}

async function deleteUser(id) {
    try {
        const response = await fetch(API_URL + "/" + id, {
            method: "DELETE"
        });
        if (!response.ok) {
            const data = await response.json();
            alert(data.message || "Failed to delete user");
            return;
        }
        loadUsers();
    } catch (err) {
        console.error(err);
        alert("Delete failed. Make sure the backend server is running.");
    }
}

loadUsers();
