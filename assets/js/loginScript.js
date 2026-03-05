const loginForm = document.getElementById('loginForm');
const registerBtn = document.getElementById('registerBtn');

registerBtn.addEventListener('click', () => window.location.href = '../../index.html');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    sessionStorage.setItem('loggedInUser', JSON.stringify(user));
    window.location.href = 'table.html';
  } else {
    alert('Invalid email or password!');
  }
});