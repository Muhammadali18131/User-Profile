
// Redirect to registration
document.getElementById('registerBtn').addEventListener('click', () => {
  window.location.href = 'index.html';
});

// Handle login
document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => (u.username === username || u.email === username) && u.password === password);

  if(user) {
    sessionStorage.setItem('loggedInUser', JSON.stringify(user)); // Save session
    window.location.href = 'table.html'; // Redirect to main page
  } else {
    alert('Invalid credentials!');
  }
});
