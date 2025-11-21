// Users module JavaScript functionality

// Load users data
function loadUsers() {
    const users = loadFromLocalStorage('users') || [];
    const tableBody = document.querySelector('#usersTable tbody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        users.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.name}</td>
                <td>${user.role}</td>
                <td>
                    <button class="btn btn-primary btn-action" onclick="viewUser(${user.id})">View</button>
                    <button class="btn btn-warning btn-action" onclick="editUser(${user.id})">Edit</button>
                    <button class="btn btn-danger btn-action" onclick="deleteUser(${user.id})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// View user details
function viewUser(userId) {
    const users = loadFromLocalStorage('users') || [];
    const user = users.find(u => u.id == userId);
    
    if (user) {
        const content = `
            <div class="user-profile">
                <div class="profile-details">
                    <div class="detail-row">
                        <div class="detail-label">Name:</div>
                        <div class="detail-value">${user.name}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Username:</div>
                    <div class="detail-value">${user.username}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Role:</div>
                    <div class="detail-value">${user.role}</div>
                </div>
            </div>
        `;
        
        openModal(`User Details: ${user.name}`, content);
    }
}

// Edit user
function editUser(userId) {
    const users = loadFromLocalStorage('users') || [];
    const user = users.find(u => u.id == userId);
    
    if (user) {
        const content = `
            <form id="editUserForm">
                <input type="hidden" id="userId" value="${user.id}">
                <div class="form-group">
                    <label for="userName">Full Name</label>
                    <input type="text" id="userName" class="form-control" value="${user.name}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="userUsername">Username</label>
                        <input type="text" id="userUsername" class="form-control" value="${user.username}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="userRole">Role</label>
                        <select id="userRole" class="form-control" required>
                            <option value="Administrator" ${user.role === 'Administrator' ? 'selected' : ''}>Administrator</option>
                            <option value="Teacher" ${user.role === 'Teacher' ? 'selected' : ''}>Teacher</option>
                            <option value="Staff" ${user.role === 'Staff' ? 'selected' : ''}>Staff</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="userPassword">Password (leave blank to keep current)</label>
                        <input type="password" id="userPassword" class="form-control" placeholder="Enter new password">
                    </div>
                </div>
                <button type="submit" class="btn btn-primary">Update User</button>
            </form>
        `;
        
        openModal(`Edit User: ${user.name}`, content);
        
        // Set up form submission
        document.getElementById('editUserForm').addEventListener('submit', updateUser);
    }
}

// Update user
function updateUser(e) {
    e.preventDefault();
    
    const userId = document.getElementById('userId').value;
    const users = loadFromLocalStorage('users') || [];
    const index = users.findIndex(u => u.id == userId);
    
    if (index !== -1) {
        // Get the current user to preserve password if not changed
        const currentUser = users[index];
        const newPassword = document.getElementById('userPassword').value;
        
        users[index] = {
            id: parseInt(userId),
            username: document.getElementById('userUsername').value,
            name: document.getElementById('userName').value,
            role: document.getElementById('userRole').value,
            password: newPassword ? newPassword : currentUser.password // Keep current password if new one not provided
        };
        
        saveToLocalStorage('users', users);
        closeModal();
        loadUsers();
        showNotification('User updated successfully!', 'success');
    }
}

// Delete user
function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        const users = loadFromLocalStorage('users') || [];
        const updatedUsers = users.filter(user => user.id != userId);
        saveToLocalStorage('users', updatedUsers);
        loadUsers();
        showNotification('User deleted successfully!', 'success');
    }
}

// Add new user
document.addEventListener('DOMContentLoaded', function() {
    const addUserBtn = document.getElementById('addUserBtn');
    if (addUserBtn) {
        addUserBtn.addEventListener('click', function() {
            // Hide the button and show the form
            addUserBtn.style.display = 'none';
            document.getElementById('addUserFormContainer').style.display = 'block';
        });
    }
    
    // Cancel add user
    const cancelAddUser = document.getElementById('cancelAddUser');
    if (cancelAddUser) {
        cancelAddUser.addEventListener('click', function() {
            // Hide the form and show the button
            document.getElementById('addUserFormContainer').style.display = 'none';
            document.getElementById('addUserBtn').style.display = 'block';
            
            // Reset the form
            document.getElementById('addUserForm').reset();
        });
    }
    
    // Handle form submission
    const addUserForm = document.getElementById('addUserForm');
    if (addUserForm) {
        addUserForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addUserInline(e);
        });
    }
});

// Add user from inline form
function addUserInline(e) {
    e.preventDefault();
    
    const users = loadFromLocalStorage('users') || [];
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    
    const newUser = {
        id: newId,
        username: document.getElementById('userUsername').value,
        name: document.getElementById('userName').value,
        role: document.getElementById('userRole').value,
        password: document.getElementById('userPassword').value
    };
    
    users.push(newUser);
    saveToLocalStorage('users', users);
    
    // Hide the form and show the button
    document.getElementById('addUserFormContainer').style.display = 'none';
    document.getElementById('addUserBtn').style.display = 'block';
    
    // Reset the form
    document.getElementById('addUserForm').reset();
    
    loadUsers();
    showNotification('User added successfully!', 'success');
}

// Initialize users module
document.addEventListener('DOMContentLoaded', loadUsers);