// Registration form
const form = document.getElementById('registrationForm');

// Login button redirect
document.getElementById('loginBtn').addEventListener('click', () => {
  window.location.href = "../pages/login.html";
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Collect input values
  const newUser = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    username: document.getElementById('username').value.trim(),
    email: document.getElementById('email').value.trim(),
    age: document.getElementById('age').value.trim(),
    gender: document.getElementById('gender').value,
    address: document.getElementById('address').value.trim(),
    cell: document.getElementById('cell').value.trim(),
    password: document.getElementById('password').value
  };

  // Get existing users
  let users = JSON.parse(localStorage.getItem('users') || '[]');

  // Check if editing
  const editIndex = document.getElementById('editIndex').value;
  if(editIndex === "") {
    // Check if user already exists
    const exists = users.some(u => u.username === newUser.username || u.email === newUser.email);
    if(exists) {
      alert('User already exists! Please login.');
      return;
    }

    // Add new user
    users.push(newUser);
  } else {
    // Update existing user
    users[editIndex] = newUser;
  }

  // Save users to localStorage
  localStorage.setItem('users', JSON.stringify(users));

  alert('Registration successful! Please login.');
  window.location.href = 'login.html'; // Redirect to login page
});