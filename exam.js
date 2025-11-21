// Exam management JavaScript functionality

// Load exam data
function loadExam() {
    const exams = loadFromLocalStorage('exams') || [];
    const tableBody = document.querySelector('#examTable tbody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        exams.forEach(exam => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${exam.id}</td>
                <td>${exam.name}</td>
                <td>${exam.class}</td>
                <td>${exam.subject}</td>
                <td>${formatDate(exam.date)}</td>
                <td>
                    <button class="btn btn-primary btn-action" onclick="viewExam(${exam.id})">View</button>
                    <button class="btn btn-warning btn-action" onclick="editExam(${exam.id})">Edit</button>
                    <button class="btn btn-success btn-action" onclick="enterResults(${exam.id})">Enter Results</button>
                    <button class="btn btn-danger btn-action" onclick="deleteExam(${exam.id})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Populate subject dropdown from subjects data
function populateSubjectDropdown(selectId) {
    const subjects = getSubjects();
    const selectElement = document.getElementById(selectId);
    
    if (selectElement) {
        // Clear existing options except the first one
        selectElement.innerHTML = '<option value="">Select Subject</option>';
        
        // Add subject options
        subjects.forEach(subject => {
            const option = document.createElement('option');
            option.value = subject.name; // Using name instead of ID to maintain compatibility
            option.textContent = subject.name;
            selectElement.appendChild(option);
        });
    }
}

// View exam details
function viewExam(examId) {
    const exams = loadFromLocalStorage('exams') || [];
    const exam = exams.find(e => e.id == examId);
    
    if (exam) {
        const content = `
            <div class="exam-details-view">
                <div class="detail-row">
                    <div class="detail-label">Exam Name:</div>
                    <div class="detail-value">${exam.name}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Class:</div>
                    <div class="detail-value">${exam.class}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Subject:</div>
                    <div class="detail-value">${exam.subject}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Date:</div>
                    <div class="detail-value">${formatDate(exam.date)}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Total Marks:</div>
                    <div class="detail-value">${exam.totalMarks}</div>
                </div>
            </div>
        `;
        
        openModal(`Exam Details: ${exam.name}`, content);
    }
}

// Edit exam
function editExam(examId) {
    const exams = loadFromLocalStorage('exams') || [];
    const exam = exams.find(e => e.id == examId);
    
    if (exam) {
        const content = `
            <form id="editExamForm">
                <input type="hidden" id="examId" value="${exam.id}">
                <div class="form-group">
                    <label for="examName">Exam Name</label>
                    <input type="text" id="examName" class="form-control" value="${exam.name}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="examClass">Class</label>
                        <select id="examClass" class="form-control" required>
                            <option value="">Select Class</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="examSubject">Subject</label>
                        <select id="examSubject" class="form-control" required>
                            <option value="Mathematics" ${exam.subject === 'Mathematics' ? 'selected' : ''}>Mathematics</option>
                            <option value="English" ${exam.subject === 'English' ? 'selected' : ''}>English</option>
                            <option value="Science" ${exam.subject === 'Science' ? 'selected' : ''}>Science</option>
                            <option value="History" ${exam.subject === 'History' ? 'selected' : ''}>History</option>
                            <option value="Arabic" ${exam.subject === 'Arabic' ? 'selected' : ''}>Arabic</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="examDate">Date</label>
                        <input type="date" id="examDate" class="form-control" value="${exam.date}" required>
                    </div>
                    <div class="form-group">
                        <label for="examTotalMarks">Total Marks</label>
                        <input type="number" id="examTotalMarks" class="form-control" value="${exam.totalMarks}" required>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary">Update Exam</button>
            </form>
        `;
        
        openModal(`Edit Exam: ${exam.name}`, content);
        
        // Populate class dropdown and set selected value
        populateClassDropdown('examClass');
        document.getElementById('examClass').value = exam.class;
        
        // Populate subject dropdown
        populateSubjectDropdown('examSubject');
        document.getElementById('examSubject').value = exam.subject;
        
        // Set up form submission
        document.getElementById('editExamForm').addEventListener('submit', updateExam);
    }
}

// Update exam
function updateExam(e) {
    e.preventDefault();
    
    const examId = document.getElementById('examId').value;
    const exams = loadFromLocalStorage('exams') || [];
    const index = exams.findIndex(e => e.id == examId);
    
    if (index !== -1) {
        exams[index] = {
            id: parseInt(examId),
            name: document.getElementById('examName').value,
            class: document.getElementById('examClass').value,
            subject: document.getElementById('examSubject').value,
            date: document.getElementById('examDate').value,
            totalMarks: parseInt(document.getElementById('examTotalMarks').value)
        };
        
        saveToLocalStorage('exams', exams);
        closeModal();
        loadExam();
        showNotification('Exam updated successfully!', 'success');
    }
}

// Delete exam
function deleteExam(examId) {
    if (confirm('Are you sure you want to delete this exam? This will also delete all associated results.')) {
        // Delete exam
        const exams = loadFromLocalStorage('exams') || [];
        const updatedExams = exams.filter(exam => exam.id != examId);
        saveToLocalStorage('exams', updatedExams);
        
        // Delete associated results
        const examResults = loadFromLocalStorage('examResults') || [];
        const updatedResults = examResults.filter(result => result.examId != examId);
        saveToLocalStorage('examResults', updatedResults);
        
        loadExam();
        showNotification('Exam deleted successfully!', 'success');
    }
}

// Enter exam results
function enterResults(examId) {
    const exams = loadFromLocalStorage('exams') || [];
    const exam = exams.find(e => e.id == examId);
    
    if (exam) {
        // Get students in the exam class
        const students = loadFromLocalStorage('students') || [];
        const classStudents = students.filter(student => student.class.includes(exam.class));
        
        if (classStudents.length === 0) {
            showNotification('No students found in this class', 'warning');
            return;
        }
        
        // Get existing results for this exam
        const examResults = loadFromLocalStorage('examResults') || [];
        const existingResults = examResults.filter(result => result.examId == examId);
        
        let tableHTML = '<div class="result-entry">';
        tableHTML += `<h3>Enter Results for ${exam.name} - ${exam.class}</h3>`;
        tableHTML += `<p>Total Marks: ${exam.totalMarks}</p>`;
        
        tableHTML += '<div class="table-container result-table-container">';
        tableHTML += '<table id="resultEntryTable">';
        tableHTML += '<thead><tr><th>Student ID</th><th>Student Name</th><th>Marks Obtained</th></tr></thead>';
        tableHTML += '<tbody>';
        
        classStudents.forEach(student => {
            // Check if result already exists
            const existingResult = existingResults.find(result => result.studentId == student.id);
            const marks = existingResult ? existingResult.marksObtained : '';
            
            tableHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>
                        <input type="number" 
                               class="marks-input" 
                               data-student-id="${student.id}" 
                               placeholder="Enter marks" 
                               min="0" 
                               max="${exam.totalMarks}" 
                               value="${marks}">
                    </td>
                </tr>
            `;
        });
        
        tableHTML += '</tbody></table></div>';
        tableHTML += `<button class="btn btn-primary" onclick="saveResults(${examId})">Save Results</button>`;
        tableHTML += '</div>';
        
        openModal(`Enter Results: ${exam.name}`, tableHTML);
    }
}

// Save exam results
function saveResults(examId) {
    const exams = loadFromLocalStorage('exams') || [];
    const exam = exams.find(e => e.id == examId);
    
    if (!exam) return;
    
    const marksInputs = document.querySelectorAll('.marks-input');
    const examResults = loadFromLocalStorage('examResults') || [];
    const students = loadFromLocalStorage('students') || [];
    
    // Remove existing results for this exam
    const filteredResults = examResults.filter(result => result.examId != examId);
    
    // Add new results
    marksInputs.forEach(input => {
        const studentId = input.getAttribute('data-student-id');
        const marks = input.value;
        
        if (marks !== '') {
            const student = students.find(s => s.id == studentId);
            
            if (student) {
                const newResult = {
                    id: filteredResults.length > 0 ? Math.max(...filteredResults.map(r => r.id)) + 1 : 1,
                    examId: examId,
                    studentId: parseInt(studentId),
                    studentName: student.name,
                    class: exam.class,
                    subject: exam.subject,
                    marksObtained: parseInt(marks),
                    totalMarks: exam.totalMarks
                };
                
                filteredResults.push(newResult);
            }
        }
    });
    
    saveToLocalStorage('examResults', filteredResults);
    closeModal();
    showNotification('Exam results saved successfully!', 'success');
}

// Add new exam
document.addEventListener('DOMContentLoaded', function() {
    const addExamBtn = document.getElementById('addExamBtn');
    if (addExamBtn) {
        addExamBtn.addEventListener('click', function() {
            // Hide the button and show the form
            addExamBtn.style.display = 'none';
            document.getElementById('addExamFormContainer').style.display = 'block';
            
            // Populate class dropdown
            populateClassDropdown('examClass');
            
            // Populate subject dropdown
            populateSubjectDropdown('examSubject');
            
            // Set today's date as default
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('examDate').value = today;
        });
    }
    
    // Cancel add exam
    const cancelAddExam = document.getElementById('cancelAddExam');
    if (cancelAddExam) {
        cancelAddExam.addEventListener('click', function() {
            // Hide the form and show the button
            document.getElementById('addExamFormContainer').style.display = 'none';
            document.getElementById('addExamBtn').style.display = 'block';
            
            // Reset the form
            document.getElementById('addExamForm').reset();
        });
    }
    
    // Handle form submission
    const addExamForm = document.getElementById('addExamForm');
    if (addExamForm) {
        addExamForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addExamInline(e);
        });
    }
    
    // Load initial data
    loadExam();
});

// Add exam from inline form
function addExamInline(e) {
    e.preventDefault();
    
    const exams = loadFromLocalStorage('exams') || [];
    const newId = exams.length > 0 ? Math.max(...exams.map(e => e.id)) + 1 : 1;
    
    const newExam = {
        id: newId,
        name: document.getElementById('examName').value,
        class: document.getElementById('examClass').value,
        subject: document.getElementById('examSubject').value,
        date: document.getElementById('examDate').value,
        totalMarks: parseInt(document.getElementById('examTotalMarks').value)
    };
    
    exams.push(newExam);
    saveToLocalStorage('exams', exams);
    
    // Hide the form and show the button
    document.getElementById('addExamFormContainer').style.display = 'none';
    document.getElementById('addExamBtn').style.display = 'block';
    
    // Reset the form
    document.getElementById('addExamForm').reset();
    
    loadExam();
    showNotification('Exam added successfully!', 'success');
}