// Access control
const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));
if (!loggedInUser) {
  alert('Please login first!');
  window.location.href = 'login.html';
}

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  sessionStorage.removeItem('loggedInUser');
  window.location.href = 'login.html';
});

// Mock API functions
function getUsers() {
  return new Promise((resolve) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    setTimeout(() => resolve(users), 200); // simulate network delay
  });
}

function saveUsers(users) {
  return new Promise((resolve) => {
    localStorage.setItem('users', JSON.stringify(users));
    setTimeout(() => resolve(true), 200); // simulate delay
  });
}

// Load table via "API"
async function loadTable() {
  const users = await getUsers();
  const tableBody = document.getElementById('tableBody');
  tableBody.innerHTML = '';

  users.forEach((user, index) => {
    const tr = document.createElement('tr');
    tr.className = "border-b";
    tr.innerHTML = `
      <td class="p-2">${user.firstName}</td>
      <td class="p-2">${user.lastName}</td>
      <td class="p-2">${user.email}</td>
      <td class="p-2">${user.address}</td>
      <td class="p-2">${user.age}</td>
      <td class="p-2">${user.cell}</td>
      <td class="p-2 flex justify-center gap-2">
        <button class="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500" onclick="editUser(${index})">Edit</button>
        <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" onclick="deleteUser(${index})">Delete</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// Delete user via "API"
async function deleteUser(index) {
  const users = await getUsers();
  users.splice(index, 1);
  await saveUsers(users);
  loadTable();
}

// Edit user
async function editUser(index) {
  const users = await getUsers();
  const user = users[index];
  localStorage.setItem('editUser', JSON.stringify({...user, index}));
  window.location.href = 'update.html';
}

window.onload = loadTable;