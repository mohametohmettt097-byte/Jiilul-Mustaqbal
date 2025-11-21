// Teachers module JavaScript functionality

// Load teachers data
function loadTeachers() {
    const teachers = loadFromLocalStorage('teachers') || [];
    const tableBody = document.querySelector('#teachersTable tbody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        teachers.forEach(teacher => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${teacher.id}</td>
                <td>${teacher.name}</td>
                <td>${teacher.subject}</td>
                <td>${teacher.phone}</td>

                <td>
                    <button class="btn btn-primary btn-action" onclick="viewTeacher(${teacher.id})">View</button>
                    <button class="btn btn-warning btn-action" onclick="editTeacher(${teacher.id})">Edit</button>
                    <button class="btn btn-danger btn-action" onclick="deleteTeacher(${teacher.id})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// View teacher details
function viewTeacher(teacherId) {
    const teachers = loadFromLocalStorage('teachers') || [];
    const teacher = teachers.find(t => t.id == teacherId);
    
    if (teacher) {
        const content = `
            <div class="teacher-profile">
                <div class="teacher-info">
                    <img src="https://ui-avatars.com/api/?name=${teacher.name}&size=80" alt="Teacher Photo" class="teacher-photo">
                    <h3>${teacher.name}</h3>
                    <p class="teacher-subject">${teacher.subject} Teacher</p>
                </div>
                <div class="teacher-details">
                    <div class="detail-row">
                        <div class="detail-label">Phone:</div>
                        <div class="detail-value">${teacher.phone}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Address:</div>
                        <div class="detail-value">${teacher.address}</div>
                    </div>
                </div>
            </div>
        `;
        
        openModal(`Teacher Details: ${teacher.name}`, content);
    }
}

// Edit teacher
function editTeacher(teacherId) {
    const teachers = loadFromLocalStorage('teachers') || [];
    const teacher = teachers.find(t => t.id == teacherId);
    
    if (teacher) {
        const content = `
            <form id="editTeacherForm">
                <input type="hidden" id="teacherId" value="${teacher.id}">
                <div class="form-group">
                    <label for="teacherName">Full Name</label>
                    <input type="text" id="teacherName" class="form-control" value="${teacher.name}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="teacherSubject">Subject</label>
                        <input type="text" id="teacherSubject" class="form-control" value="${teacher.subject}" required>
                    </div>
                    <div class="form-group">
                        <label for="teacherPhone">Phone</label>
                        <input type="tel" id="teacherPhone" class="form-control" value="${teacher.phone}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="teacherAddress">Address</label>
                    <textarea id="teacherAddress" class="form-control" required>${teacher.address}</textarea>
                </div>
                <button type="submit" class="btn btn-primary">Update Teacher</button>
            </form>
        `;
        
        openModal(`Edit Teacher: ${teacher.name}`, content);
        
        // Set up form submission
        document.getElementById('editTeacherForm').addEventListener('submit', updateTeacher);
    }
}

// Update teacher
function updateTeacher(e) {
    e.preventDefault();
    
    const teacherId = document.getElementById('teacherId').value;
    const teachers = loadFromLocalStorage('teachers') || [];
    const index = teachers.findIndex(t => t.id == teacherId);
    
    if (index !== -1) {
        teachers[index] = {
            id: parseInt(teacherId),
            name: document.getElementById('teacherName').value,
            subject: document.getElementById('teacherSubject').value,
            phone: document.getElementById('teacherPhone').value,
            address: document.getElementById('teacherAddress').value
        };
        
        saveToLocalStorage('teachers', teachers);
        closeModal();
        loadTeachers();
        showNotification('Teacher updated successfully!', 'success');
    }
}

// Delete teacher
function deleteTeacher(teacherId) {
    if (confirm('Are you sure you want to delete this teacher?')) {
        const teachers = loadFromLocalStorage('teachers') || [];
        const updatedTeachers = teachers.filter(teacher => teacher.id != teacherId);
        saveToLocalStorage('teachers', updatedTeachers);
        loadTeachers();
        showNotification('Teacher deleted successfully!', 'success');
    }
}

// Add new teacher
document.addEventListener('DOMContentLoaded', function() {
    const addTeacherBtn = document.getElementById('addTeacherBtn');
    if (addTeacherBtn) {
        addTeacherBtn.addEventListener('click', function() {
            // Hide the button and show the form
            addTeacherBtn.style.display = 'none';
            document.getElementById('addTeacherFormContainer').style.display = 'block';
        });
    }
    
    // Cancel add teacher
    const cancelAddTeacher = document.getElementById('cancelAddTeacher');
    if (cancelAddTeacher) {
        cancelAddTeacher.addEventListener('click', function() {
            // Hide the form and show the button
            document.getElementById('addTeacherFormContainer').style.display = 'none';
            document.getElementById('addTeacherBtn').style.display = 'block';
            
            // Reset the form
            document.getElementById('addTeacherForm').reset();
        });
    }
    
    // Handle form submission
    const addTeacherForm = document.getElementById('addTeacherForm');
    if (addTeacherForm) {
        addTeacherForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addTeacherInline(e);
        });
    }
});

// Add teacher from inline form
function addTeacherInline(e) {
    e.preventDefault();
    
    const teachers = loadFromLocalStorage('teachers') || [];
    const newId = teachers.length > 0 ? Math.max(...teachers.map(t => t.id)) + 1 : 1;
    
    const newTeacher = {
        id: newId,
        name: document.getElementById('teacherName').value,
        subject: document.getElementById('teacherSubject').value,
        phone: document.getElementById('teacherPhone').value,
        address: document.getElementById('teacherAddress').value
    };
    
    teachers.push(newTeacher);
    saveToLocalStorage('teachers', teachers);
    
    // Hide the form and show the button
    document.getElementById('addTeacherFormContainer').style.display = 'none';
    document.getElementById('addTeacherBtn').style.display = 'block';
    
    // Reset the form
    document.getElementById('addTeacherForm').reset();
    
    loadTeachers();
    showNotification('Teacher added successfully!', 'success');
}

// Initialize teachers module
document.addEventListener('DOMContentLoaded', loadTeachers);