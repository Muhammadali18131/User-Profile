const tableBody = document.getElementById('tableBody');

function loadTable() {
  tableBody.innerHTML = '';
  const users = JSON.parse(localStorage.getItem('users') || '[]');

  users.forEach((user, index) => {
    const tr = document.createElement('tr');
    tr.className = "border-b";

    tr.innerHTML = `
      <td class="p-2">${user.firstName}</td>
      <td class="p-2">${user.lastName}</td>
      <td class="p-2">${user.username}</td>
      <td class="p-2">${user.email}</td>
      <td class="p-2">${user.age}</td>
      <td class="p-2">${user.gender}</td>
      <td class="p-2">${user.address}</td>
      <td class="p-2">${user.cell}</td>
      <td class="p-2 flex justify-center gap-2">
        <button class="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500" onclick="editUser(${index})">Edit</button>
        <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" onclick="deleteUser(${index})">Delete</button>
      </td>
    `;

    tableBody.appendChild(tr);
  });
}

// Delete user
function deleteUser(index) {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  users.splice(index, 1);
  localStorage.setItem('users', JSON.stringify(users));
  loadTable();
}

// Edit user
function editUser(index) {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users[index];

  // Save edit info in localStorage
  localStorage.setItem('editUser', JSON.stringify({ ...user, index }));
  // Redirect to form page
  window.location.href = 'index.html';
}

// --- Load table on page load
window.onload = loadTable;
