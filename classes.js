// Classes module JavaScript functionality

// Load classes data
function loadClasses() {
    const classes = loadFromLocalStorage('classes') || [];
    const tableBody = document.querySelector('#classesTable tbody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        classes.forEach(classItem => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${classItem.id}</td>
                <td>${classItem.name}</td>
                <td>${classItem.section}</td>
                <td>${classItem.teacher}</td>

                <td>
                    <button class="btn btn-primary btn-action" onclick="viewClass(${classItem.id})">View</button>
                    <button class="btn btn-warning btn-action" onclick="editClass(${classItem.id})">Edit</button>
                    <button class="btn btn-danger btn-action" onclick="deleteClass(${classItem.id})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// View class details
function viewClass(classId) {
    const classes = loadFromLocalStorage('classes') || [];
    const classItem = classes.find(c => c.id == classId);
    
    if (classItem) {
        // Get students in this class
        const students = loadFromLocalStorage('students') || [];
        const classStudents = students.filter(student => student.class.includes(classItem.name));
        
        let studentsHTML = '';
        classStudents.forEach(student => {
            studentsHTML += `
                <div class="student-item">
                    <img src="https://ui-avatars.com/api/?name=${student.name}&size=40" alt="Student" class="student-photo">
                    <div class="student-name">${student.name}</div>
                </div>
            `;
        });
        
        const content = `
            <div class="class-details-view">
                <div class="class-header">
                    <h3>${classItem.name} - Section ${classItem.section}</h3>
                </div>
                <div class="class-info">
                    <div class="detail-row">
                        <div class="detail-label">Class Teacher:</div>
                        <div class="detail-value">${classItem.teacher}</div>
                    </div>

                </div>
                <div class="student-list">
                    <h4>Students in this Class (${classStudents.length})</h4>
                    <div class="students-grid">
                        ${studentsHTML || '<p>No students found in this class</p>'}
                    </div>
                </div>
            </div>
        `;
        
        openModal(`Class Details: ${classItem.name} ${classItem.section}`, content);
    }
}

// Edit class
function editClass(classId) {
    const classes = loadFromLocalStorage('classes') || [];
    const classItem = classes.find(c => c.id == classId);
    
    if (classItem) {
        const content = `
            <form id="editClassForm">
                <input type="hidden" id="classId" value="${classItem.id}">
                <div class="form-row">
                    <div class="form-group">
                        <label for="className">Class Name</label>
                        <input type="text" id="className" class="form-control" value="${classItem.name}" required>
                    </div>
                    <div class="form-group">
                        <label for="classSection">Section</label>
                        <input type="text" id="classSection" class="form-control" value="${classItem.section}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="classTeacher">Class Teacher</label>
                        <input type="text" id="classTeacher" class="form-control" value="${classItem.teacher}" required>
                    </div>

                </div>
                <button type="submit" class="btn btn-primary">Update Class</button>
            </form>
        `;
        
        openModal(`Edit Class: ${classItem.name} ${classItem.section}`, content);
        
        // Set up form submission
        document.getElementById('editClassForm').addEventListener('submit', updateClass);
    }
}

// Update class
function updateClass(e) {
    e.preventDefault();
    
    const classId = document.getElementById('classId').value;
    const classes = loadFromLocalStorage('classes') || [];
    const index = classes.findIndex(c => c.id == classId);
    
    if (index !== -1) {
        classes[index] = {
            id: parseInt(classId),
            name: document.getElementById('className').value,
            section: document.getElementById('classSection').value,
            teacher: document.getElementById('classTeacher').value,

        };
        
        saveToLocalStorage('classes', classes);
        closeModal();
        loadClasses();
        showNotification('Class updated successfully!', 'success');
    }
}

// Delete class
function deleteClass(classId) {
    if (confirm('Are you sure you want to delete this class?')) {
        const classes = loadFromLocalStorage('classes') || [];
        const updatedClasses = classes.filter(classItem => classItem.id != classId);
        saveToLocalStorage('classes', updatedClasses);
        loadClasses();
        showNotification('Class deleted successfully!', 'success');
    }
}

// Add new class
document.addEventListener('DOMContentLoaded', function() {
    const addClassBtn = document.getElementById('addClassBtn');
    if (addClassBtn) {
        addClassBtn.addEventListener('click', function() {
            // Hide the button and show the form
            addClassBtn.style.display = 'none';
            document.getElementById('addClassFormContainer').style.display = 'block';
        });
    }
    
    // Cancel add class
    const cancelAddClass = document.getElementById('cancelAddClass');
    if (cancelAddClass) {
        cancelAddClass.addEventListener('click', function() {
            // Hide the form and show the button
            document.getElementById('addClassFormContainer').style.display = 'none';
            document.getElementById('addClassBtn').style.display = 'block';
            
            // Reset the form
            document.getElementById('addClassForm').reset();
        });
    }
    
    // Handle form submission
    const addClassForm = document.getElementById('addClassForm');
    if (addClassForm) {
        addClassForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addClassInline(e);
        });
    }
});

// Add class from inline form
function addClassInline(e) {
    e.preventDefault();
    
    const classes = loadFromLocalStorage('classes') || [];
    const newId = classes.length > 0 ? Math.max(...classes.map(c => c.id)) + 1 : 1;
    
    const newClass = {
        id: newId,
        name: document.getElementById('className').value,
        section: document.getElementById('classSection').value,
        teacher: document.getElementById('classTeacher').value,

    };
    
    classes.push(newClass);
    saveToLocalStorage('classes', classes);
    
    // Hide the form and show the button
    document.getElementById('addClassFormContainer').style.display = 'none';
    document.getElementById('addClassBtn').style.display = 'block';
    
    // Reset the form
    document.getElementById('addClassForm').reset();
    
    loadClasses();
    showNotification('Class added successfully!', 'success');
}

// Initialize classes module
document.addEventListener('DOMContentLoaded', loadClasses);