// Get form
const form = document.getElementById("updateForm");

// Get edit user from storage
const editUser = JSON.parse(localStorage.getItem("editUser"));

// Fill form with existing data
if (editUser) {
    document.getElementById("firstName").value = editUser.firstName;
    document.getElementById("lastName").value = editUser.lastName;
    document.getElementById("email").value = editUser.email;
    document.getElementById("address").value = editUser.address;
    document.getElementById("age").value = editUser.age;
    document.getElementById("cell").value = editUser.cell;
    document.getElementById("password").value = editUser.password;

    document.getElementById("editIndex").value = editUser.index;
}

// Update user
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const index = document.getElementById("editIndex").value;

    const updatedUser = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value,
        age: document.getElementById("age").value,
        cell: document.getElementById("cell").value,
        password: document.getElementById("password").value
    };

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Update user
    users[index] = updatedUser;

    // Save users again
    localStorage.setItem("users", JSON.stringify(users));

    // Clear edit data
    localStorage.removeItem("editUser");

    // Redirect to table
    window.location.href = "../pages/table.html";
});