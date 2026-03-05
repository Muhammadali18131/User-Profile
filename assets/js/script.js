const form = document.getElementById('registrationForm');
const loginBtn = document.getElementById('loginBtn');

// Redirect to login
loginBtn.addEventListener('click', () => window.location.href = 'assets/pages/login.html');

// Handle registration
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const user = {
    firstName: document.getElementById('firstName').value.trim(),
    lastName: document.getElementById('lastName').value.trim(),
    email: document.getElementById('email').value.trim(),
    address: document.getElementById('address').value.trim(),
    age: document.getElementById('age').value.trim(),
    cell: document.getElementById('cell').value.trim(),
    password: document.getElementById('password').value
  };

  let users = JSON.parse(localStorage.getItem('users') || '[]');

  // Check if email already exists
  if (users.some(u => u.email === user.email)) {
    alert('Email already registered! Please login.');
    return;
  }

  users.push(user);
  localStorage.setItem('users', JSON.stringify(users));

  // alert('Registration successful! Please login.');
  
  window.location.href = 'assets/pages/login.html';
});