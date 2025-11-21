// Subjects management module
// Handles CRUD operations for subjects

// Initialize subjects data
function initializeSubjects() {
    const defaultSubjects = [
        { id: 1, name: "Mathematics", code: "MATH101", description: "Mathematics course" },
        { id: 2, name: "English", code: "ENG101", description: "English language course" },
        { id: 3, name: "Science", code: "SCI101", description: "General science course" },
        { id: 4, name: "History", code: "HIST101", description: "History course" },
        { id: 5, name: "Arabic", code: "ARAB101", description: "Arabic language course" }
    ];
    
    if (!localStorage.getItem('subjects')) {
        saveToLocalStorage('subjects', defaultSubjects);
        console.log('Subjects data initialized');
    } else {
        console.log('Subjects data already exists');
    }
}

// Get all subjects
function getSubjects() {
    const subjects = loadFromLocalStorage('subjects') || [];
    return subjects;
}

// Get subject by ID
function getSubjectById(id) {
    const subjects = getSubjects();
    return subjects.find(subject => subject.id == id);
}

// Add new subject
function addSubject(subjectData) {
    const subjects = getSubjects();
    
    // Generate new ID
    const newId = subjects.length > 0 ? Math.max(...subjects.map(s => s.id)) + 1 : 1;
    
    const newSubject = {
        id: newId,
        name: subjectData.name,
        code: subjectData.code,
        description: subjectData.description
    };
    
    subjects.push(newSubject);
    saveToLocalStorage('subjects', subjects);
    return newSubject;
}

// Update subject
function updateSubject(id, subjectData) {
    const subjects = getSubjects();
    const index = subjects.findIndex(subject => subject.id == id);
    
    if (index !== -1) {
        subjects[index] = {
            ...subjects[index],
            name: subjectData.name,
            code: subjectData.code,
            description: subjectData.description
        };
        
        saveToLocalStorage('subjects', subjects);
        return subjects[index];
    }
    
    return null;
}

// Delete subject
function deleteSubject(id) {
    const subjects = getSubjects();
    const filteredSubjects = subjects.filter(subject => subject.id != id);
    saveToLocalStorage('subjects', filteredSubjects);
    return filteredSubjects.length < subjects.length;
}

// Populate subject dropdown
function populateSubjectDropdown(selectId) {
    const subjects = getSubjects();
    const selectElement = document.getElementById(selectId);
    
    if (selectElement) {
        // Clear existing options except the first one
        selectElement.innerHTML = '<option value="">Select Subject</option>';
        
        // Add subject options
        subjects.forEach(subject => {
            const option = document.createElement('option');
            option.value = subject.id;
            option.textContent = subject.name;
            selectElement.appendChild(option);
        });
    }
}

// Display subjects in table
function displaySubjects() {
    const subjects = getSubjects();
    const tbody = document.querySelector('#subjectsTable tbody');
    
    if (tbody) {
        tbody.innerHTML = '';
        
        subjects.forEach(subject => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${subject.id}</td>
                <td>${subject.name}</td>
                <td>${subject.code}</td>
                <td>${subject.description}</td>
                <td>
                    <button class="btn btn-sm btn-warning edit-subject-btn" data-id="${subject.id}">Edit</button>
                    <button class="btn btn-sm btn-danger delete-subject-btn" data-id="${subject.id}">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
        
        // Add event listeners to edit and delete buttons
        document.querySelectorAll('.edit-subject-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const subjectId = this.getAttribute('data-id');
                editSubject(subjectId);
            });
        });
        
        document.querySelectorAll('.delete-subject-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const subjectId = this.getAttribute('data-id');
                deleteSubjectConfirm(subjectId);
            });
        });
    }
}

// Edit subject
function editSubject(subjectId) {
    const subject = getSubjectById(subjectId);
    if (subject) {
        document.getElementById('subjectId').value = subject.id;
        document.getElementById('editSubjectName').value = subject.name;
        document.getElementById('editSubjectCode').value = subject.code;
        document.getElementById('editSubjectDescription').value = subject.description;
        
        // Show edit form and hide add form
        document.getElementById('addSubjectFormContainer').style.display = 'none';
        document.getElementById('editSubjectFormContainer').style.display = 'block';
    }
}

// Delete subject confirmation
function deleteSubjectConfirm(subjectId) {
    if (confirm('Are you sure you want to delete this subject?')) {
        if (deleteSubject(subjectId)) {
            showNotification('Subject deleted successfully', 'success');
            displaySubjects();
        } else {
            showNotification('Error deleting subject', 'error');
        }
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize subjects data
    initializeSubjects();
    
    // Display subjects when on subjects page
    if (document.getElementById('subjects')) {
        displaySubjects();
    }
    
    // Add subject form submission
    const addSubjectForm = document.getElementById('addSubjectForm');
    if (addSubjectForm) {
        addSubjectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const subjectData = {
                name: document.getElementById('subjectName').value,
                code: document.getElementById('subjectCode').value,
                description: document.getElementById('subjectDescription').value
            };
            
            try {
                addSubject(subjectData);
                showNotification('Subject added successfully', 'success');
                
                // Reset form
                addSubjectForm.reset();
                
                // Refresh table
                displaySubjects();
            } catch (error) {
                showNotification('Error adding subject: ' + error.message, 'error');
            }
        });
    }
    
    // Edit subject form submission
    const editSubjectForm = document.getElementById('editSubjectForm');
    if (editSubjectForm) {
        editSubjectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const subjectId = document.getElementById('subjectId').value;
            const subjectData = {
                name: document.getElementById('editSubjectName').value,
                code: document.getElementById('editSubjectCode').value,
                description: document.getElementById('editSubjectDescription').value
            };
            
            try {
                updateSubject(subjectId, subjectData);
                showNotification('Subject updated successfully', 'success');
                
                // Reset form
                editSubjectForm.reset();
                
                // Hide edit form and show add form
                document.getElementById('editSubjectFormContainer').style.display = 'none';
                document.getElementById('addSubjectFormContainer').style.display = 'block';
                
                // Refresh table
                displaySubjects();
            } catch (error) {
                showNotification('Error updating subject: ' + error.message, 'error');
            }
        });
    }
    
    // Cancel edit button
    const cancelEditSubjectBtn = document.getElementById('cancelEditSubject');
    if (cancelEditSubjectBtn) {
        cancelEditSubjectBtn.addEventListener('click', function() {
            // Reset form
            document.getElementById('editSubjectForm').reset();
            
            // Hide edit form and show add form
            document.getElementById('editSubjectFormContainer').style.display = 'none';
            document.getElementById('addSubjectFormContainer').style.display = 'block';
        });
    }
    
    // Add subject button
    const addSubjectBtn = document.getElementById('addSubjectBtn');
    if (addSubjectBtn) {
        addSubjectBtn.addEventListener('click', function() {
            document.getElementById('addSubjectFormContainer').style.display = 'block';
            document.getElementById('editSubjectFormContainer').style.display = 'none';
        });
    }
    
    // Cancel add button
    const cancelAddSubjectBtn = document.getElementById('cancelAddSubject');
    if (cancelAddSubjectBtn) {
        cancelAddSubjectBtn.addEventListener('click', function() {
            document.getElementById('addSubjectForm').reset();
            document.getElementById('addSubjectFormContainer').style.display = 'none';
        });
    }
});