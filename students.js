// Students module JavaScript functionality

// Load students data
function loadStudents() {
    const students = loadFromLocalStorage('students') || [];
    const tableBody = document.querySelector('#studentsTable tbody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.class}</td>
                <td>${student.rollNo}</td>
                <td>${student.phone}</td>
                <td>
                    <button class="btn btn-primary btn-action" onclick="viewStudent(${student.id})">View</button>
                    <button class="btn btn-warning btn-action" onclick="editStudent(${student.id})">Edit</button>
                    <button class="btn btn-danger btn-action" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// View student details
function viewStudent(studentId) {
    const students = loadFromLocalStorage('students') || [];
    const student = students.find(s => s.id == studentId);
    
    if (student) {
        const content = `
            <div class="student-profile">
                <img src="https://ui-avatars.com/api/?name=${student.name}&size=150" alt="Student Photo" class="profile-img">
                <div class="profile-details">
                    <div class="detail-row">
                        <div class="detail-label">Name:</div>
                        <div class="detail-value">${student.name}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Class:</div>
                        <div class="detail-value">${student.class}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Roll No:</div>
                        <div class="detail-value">${student.rollNo}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Parent Phone:</div>
                        <div class="detail-value">${student.phone}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Address:</div>
                        <div class="detail-value">${student.address}</div>
                    </div>
                    <div class="detail-row">
                        <div class="detail-label">Gender:</div>
                        <div class="detail-value">${student.gender}</div>
                    </div>
                </div>
            </div>
        `;
        
        openModal(`Student Details: ${student.name}`, content);
    }
}

// Edit student
function editStudent(studentId) {
    const students = loadFromLocalStorage('students') || [];
    const student = students.find(s => s.id == studentId);
    
    if (student) {
        const content = `
            <form id="editStudentForm">
                <input type="hidden" id="studentId" value="${student.id}">
                <div class="form-group">
                    <label for="studentName">Full Name</label>
                    <input type="text" id="studentName" class="form-control" value="${student.name}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="studentClass">Class</label>
                        <select id="studentClass" class="form-control" required>
                            <option value="">Select Class</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="studentRollNo">Roll No</label>
                        <input type="text" id="studentRollNo" class="form-control" value="${student.rollNo}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="studentPhone">Phone</label>
                        <input type="tel" id="studentPhone" class="form-control" value="${student.phone}" required>
                    </div>
                    <div class="form-group">
                        <label for="studentEmail">Email</label>
                        <input type="email" id="studentEmail" class="form-control" value="${student.email}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="studentAddress">Address</label>
                    <textarea id="studentAddress" class="form-control" required>${student.address}</textarea>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="studentDob">Date of Birth</label>
                        <input type="date" id="studentDob" class="form-control" value="${student.dob}" required>
                    </div>
                    <div class="form-group">
                        <label for="studentGender">Gender</label>
                        <select id="studentGender" class="form-control" required>
                            <option value="Male" ${student.gender === 'Male' ? 'selected' : ''}>Male</option>
                            <option value="Female" ${student.gender === 'Female' ? 'selected' : ''}>Female</option>
                        </select>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary">Update Student</button>
            </form>
        `;
        
        openModal(`Edit Student: ${student.name}`, content);
        
        // Populate class dropdown and set selected value
        populateClassDropdown('studentClass');
        document.getElementById('studentClass').value = student.class;
        
        // Set up form submission
        document.getElementById('editStudentForm').addEventListener('submit', updateStudent);
    }
}

// Update student
function updateStudent(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('studentId').value;
    const students = loadFromLocalStorage('students') || [];
    const index = students.findIndex(s => s.id == studentId);
    
    if (index !== -1) {
        students[index] = {
            id: parseInt(studentId),
            name: document.getElementById('studentName').value,
            class: document.getElementById('studentClass').value,
            rollNo: document.getElementById('studentRollNo').value,
            phone: document.getElementById('studentPhone').value,
            email: document.getElementById('studentEmail').value,
            address: document.getElementById('studentAddress').value,
            dob: document.getElementById('studentDob').value,
            gender: document.getElementById('studentGender').value
        };
        
        saveToLocalStorage('students', students);
        closeModal();
        loadStudents();
        showNotification('Student updated successfully!', 'success');
    }
}

// Delete student
function deleteStudent(studentId) {
    if (confirm('Are you sure you want to delete this student?')) {
        const students = loadFromLocalStorage('students') || [];
        const updatedStudents = students.filter(student => student.id != studentId);
        saveToLocalStorage('students', updatedStudents);
        loadStudents();
        showNotification('Student deleted successfully!', 'success');
    }
}

// Add new student
document.addEventListener('DOMContentLoaded', function() {
    const addStudentBtn = document.getElementById('addStudentBtn');
    if (addStudentBtn) {
        addStudentBtn.addEventListener('click', function() {
            // Hide the button and show the form
            addStudentBtn.style.display = 'none';
            document.getElementById('addStudentFormContainer').style.display = 'block';
            
            // Populate class dropdown
            populateClassDropdown('studentClass');
            
            // Set today's date as default for dob
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('studentDob').value = today;
        });
    }
    
    // Cancel add student
    const cancelAddStudent = document.getElementById('cancelAddStudent');
    if (cancelAddStudent) {
        cancelAddStudent.addEventListener('click', function() {
            // Hide the form and show the button
            document.getElementById('addStudentFormContainer').style.display = 'none';
            document.getElementById('addStudentBtn').style.display = 'block';
            
            // Reset the form
            document.getElementById('addStudentForm').reset();
        });
    }
    
    // Handle form submission
    const addStudentForm = document.getElementById('addStudentForm');
    if (addStudentForm) {
        addStudentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addStudentInline(e);
        });
    }
    
    // Load initial data
    loadStudents();
});

// Add student from inline form
function addStudentInline(e) {
    e.preventDefault();
    
    const students = loadFromLocalStorage('students') || [];
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    
    const newStudent = {
        id: newId,
        name: document.getElementById('studentName').value,
        class: document.getElementById('studentClass').value,
        rollNo: document.getElementById('studentRollNo').value,
        phone: document.getElementById('studentPhone').value,
        email: document.getElementById('studentEmail').value,
        address: document.getElementById('studentAddress').value,
        dob: document.getElementById('studentDob').value,
        gender: document.getElementById('studentGender').value
    };
    
    students.push(newStudent);
    saveToLocalStorage('students', students);
    
    // Hide the form and show the button
    document.getElementById('addStudentFormContainer').style.display = 'none';
    document.getElementById('addStudentBtn').style.display = 'block';
    
    // Reset the form
    document.getElementById('addStudentForm').reset();
    
    loadStudents();
    showNotification('Student added successfully!', 'success');
}