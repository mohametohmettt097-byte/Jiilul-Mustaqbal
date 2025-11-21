// Fee management JavaScript functionality

// Load fee data
function loadFee() {
    const fees = loadFromLocalStorage('fees') || [];
    const tableBody = document.querySelector('#feeTable tbody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        fees.forEach(fee => {
            let statusClass = '';
            if (fee.status === 'Paid') statusClass = 'status-paid';
            else if (fee.status === 'Pending') statusClass = 'status-pending';
            else if (fee.status === 'Overdue') statusClass = 'status-overdue';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${fee.studentId}</td>
                <td>${fee.studentName}</td>
                <td>${fee.class}</td>
                <td>${formatCurrency(fee.amount)}</td>
                <td>${formatDate(fee.date)}</td>
                <td><span class="${statusClass}">${fee.status}</span></td>
                <td>
                    <button class="btn btn-primary btn-action" onclick="viewFee(${fee.id})">View</button>
                    <button class="btn btn-warning btn-action" onclick="editFee(${fee.id})">Edit</button>
                    <button class="btn btn-danger btn-action" onclick="deleteFee(${fee.id})">Delete</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
    
    // Update fee summary
    updateFeeSummary();
}

// Update fee summary
function updateFeeSummary() {
    const fees = loadFromLocalStorage('fees') || [];
    
    const totalAmount = fees.reduce((sum, fee) => sum + fee.amount, 0);
    const paidAmount = fees.filter(fee => fee.status === 'Paid').reduce((sum, fee) => sum + fee.amount, 0);
    const pendingAmount = fees.filter(fee => fee.status === 'Pending').reduce((sum, fee) => sum + fee.amount, 0);
    const overdueAmount = fees.filter(fee => fee.status === 'Overdue').reduce((sum, fee) => sum + fee.amount, 0);
    
    // Update summary cards if they exist
    const summaryContainer = document.querySelector('.fee-summary');
    if (summaryContainer) {
        summaryContainer.innerHTML = `
            <div class="summary-card">
                <h3>Total Fee</h3>
                <div class="amount">${formatCurrency(totalAmount)}</div>
            </div>
            <div class="summary-card">
                <h3>Paid</h3>
                <div class="amount paid">${formatCurrency(paidAmount)}</div>
            </div>
            <div class="summary-card">
                <h3>Pending</h3>
                <div class="amount pending">${formatCurrency(pendingAmount)}</div>
            </div>
            <div class="summary-card">
                <h3>Overdue</h3>
                <div class="amount overdue">${formatCurrency(overdueAmount)}</div>
            </div>
        `;
    }
}

// View fee details
function viewFee(feeId) {
    const fees = loadFromLocalStorage('fees') || [];
    const fee = fees.find(f => f.id == feeId);
    
    if (fee) {
        const content = `
            <div class="fee-details">
                <div class="detail-row">
                    <div class="detail-label">Student Name:</div>
                    <div class="detail-value">${fee.studentName}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Class:</div>
                    <div class="detail-value">${fee.class}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Amount:</div>
                    <div class="detail-value">${formatCurrency(fee.amount)}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Date:</div>
                    <div class="detail-value">${formatDate(fee.date)}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Status:</div>
                    <div class="detail-value">${fee.status}</div>
                </div>
                <div class="detail-row">
                    <div class="detail-label">Payment Method:</div>
                    <div class="detail-value">${fee.method || 'Not specified'}</div>
                </div>
            </div>
        `;
        
        openModal(`Fee Details: ${fee.studentName}`, content);
    }
}

// Edit fee
function editFee(feeId) {
    const fees = loadFromLocalStorage('fees') || [];
    const fee = fees.find(f => f.id == feeId);
    
    if (fee) {
        const content = `
            <form id="editFeeForm">
                <input type="hidden" id="feeId" value="${fee.id}">
                <div class="form-row">
                    <div class="form-group">
                        <label for="feeStudentName">Student Name</label>
                        <input type="text" id="feeStudentName" class="form-control" value="${fee.studentName}" required>
                        <div id="studentSuggestions" class="suggestions-dropdown"></div>
                    </div>
                    <div class="form-group">
                        <label for="feeClass">Class</label>
                        <select id="feeClass" class="form-control" required>
                            <option value="">Select Class</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="feeAmount">Amount</label>
                        <input type="number" id="feeAmount" class="form-control" value="${fee.amount}" required>
                    </div>
                    <div class="form-group">
                        <label for="feeDate">Date</label>
                        <input type="date" id="feeDate" class="form-control" value="${fee.date}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="feeStatus">Status</label>
                        <select id="feeStatus" class="form-control" required>
                            <option value="Paid" ${fee.status === 'Paid' ? 'selected' : ''}>Paid</option>
                            <option value="Pending" ${fee.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="Overdue" ${fee.status === 'Overdue' ? 'selected' : ''}>Overdue</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="feeMethod">Payment Method</label>
                        <select id="feeMethod" class="form-control">
                            <option value="">Select Method</option>
                            <option value="Cash" ${fee.method === 'Cash' ? 'selected' : ''}>Cash</option>
                            <option value="Zaad" ${fee.method === 'Zaad' ? 'selected' : ''}>Zaad</option>
                            <option value="Edahab" ${fee.method === 'Edahab' ? 'selected' : ''}>Edahab</option>
                        </select>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary">Update Fee</button>
            </form>
        `;
        
        openModal(`Edit Fee: ${fee.studentName}`, content);
        
        // Populate class dropdown and set selected value
        populateClassDropdown('feeClass');
        document.getElementById('feeClass').value = fee.class;
        
        // Initialize student search
        initializeStudentSearch();
        
        // Set up form submission
        document.getElementById('editFeeForm').addEventListener('submit', updateFee);
    }
}

// Update fee
function updateFee(e) {
    e.preventDefault();
    
    const feeId = document.getElementById('feeId').value;
    const fees = loadFromLocalStorage('fees') || [];
    const index = fees.findIndex(f => f.id == feeId);
    
    if (index !== -1) {
        fees[index] = {
            id: parseInt(feeId),
            studentId: fees[index].studentId, // Keep original studentId
            studentName: document.getElementById('feeStudentName').value,
            class: document.getElementById('feeClass').value,
            amount: parseFloat(document.getElementById('feeAmount').value),
            date: document.getElementById('feeDate').value,
            status: document.getElementById('feeStatus').value,
            method: document.getElementById('feeMethod').value
        };
        
        saveToLocalStorage('fees', fees);
        closeModal();
        loadFee();
        showNotification('Fee record updated successfully!', 'success');
    }
}

// Delete fee
function deleteFee(feeId) {
    if (confirm('Are you sure you want to delete this fee record?')) {
        const fees = loadFromLocalStorage('fees') || [];
        const updatedFees = fees.filter(fee => fee.id != feeId);
        saveToLocalStorage('fees', updatedFees);
        loadFee();
        showNotification('Fee record deleted successfully!', 'success');
    }
}

// Add new fee record
document.addEventListener('DOMContentLoaded', function() {
    const addFeeBtn = document.getElementById('addFeeBtn');
    if (addFeeBtn) {
        addFeeBtn.addEventListener('click', function() {
            // Hide the button and show the form
            addFeeBtn.style.display = 'none';
            document.getElementById('addFeeFormContainer').style.display = 'block';
            
            // Populate class dropdown
            populateClassDropdown('feeClass');
            
            // Set today's date as default
            document.getElementById('feeDate').value = new Date().toISOString().split('T')[0];
            
            // Initialize student search
            initializeStudentSearch();
        });
    }
    
    // Cancel add fee
    const cancelAddFee = document.getElementById('cancelAddFee');
    if (cancelAddFee) {
        cancelAddFee.addEventListener('click', function() {
            // Hide the form and show the button
            document.getElementById('addFeeFormContainer').style.display = 'none';
            document.getElementById('addFeeBtn').style.display = 'block';
            
            // Reset the form
            document.getElementById('addFeeForm').reset();
        });
    }
    
    // Handle form submission
    const addFeeForm = document.getElementById('addFeeForm');
    if (addFeeForm) {
        addFeeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            addFeeInline(e);
        });
    }
    
    // Load initial data
    loadFee();
});

// Initialize student search functionality
function initializeStudentSearch() {
    const studentNameInput = document.getElementById('feeStudentName');
    const suggestionsContainer = document.getElementById('studentSuggestions');
    
    if (studentNameInput && suggestionsContainer) {
        studentNameInput.addEventListener('input', function() {
            searchStudents(this.value, suggestionsContainer);
        });
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (!studentNameInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
                suggestionsContainer.style.display = 'none';
            }
        });
    }
}

// Search students by name
function searchStudents(query, suggestionsContainer) {
    if (query.length < 2) {
        suggestionsContainer.style.display = 'none';
        return;
    }
    
    const students = loadFromLocalStorage('students') || [];
    const filteredStudents = students.filter(student => 
        student.name.toLowerCase().includes(query.toLowerCase())
    );
    
    if (filteredStudents.length > 0) {
        displayStudentSuggestions(filteredStudents, suggestionsContainer);
    } else {
        suggestionsContainer.style.display = 'none';
    }
}

// Display student suggestions
function displayStudentSuggestions(students, suggestionsContainer) {
    suggestionsContainer.innerHTML = '';
    
    students.slice(0, 5).forEach(student => {
        const suggestionItem = document.createElement('div');
        suggestionItem.className = 'suggestion-item';
        suggestionItem.innerHTML = `
            <div class="student-name">${student.name}</div>
            <div class="student-class">${student.class}</div>
        `;
        
        suggestionItem.addEventListener('click', function() {
            // Fill the form with selected student data
            // Find the closest form to ensure we're updating the correct elements
            const form = suggestionsContainer.closest('form');
            if (form) {
                const studentNameInput = form.querySelector('#feeStudentName');
                const classSelect = form.querySelector('#feeClass');
                
                if (studentNameInput && classSelect) {
                    studentNameInput.value = student.name;
                    classSelect.value = student.class;
                    
                    // Trigger change event to ensure any dependent functionality is updated
                    const event = new Event('change', { bubbles: true });
                    classSelect.dispatchEvent(event);
                }
            }
            
            suggestionsContainer.style.display = 'none';
        });
        
        suggestionsContainer.appendChild(suggestionItem);
    });
    
    suggestionsContainer.style.display = 'block';
}

// Add fee from inline form
function addFeeInline(e) {
    e.preventDefault();
    
    const fees = loadFromLocalStorage('fees') || [];
    const newId = fees.length > 0 ? Math.max(...fees.map(f => f.id)) + 1 : 1;
    
    const newFee = {
        id: newId,
        studentId: 0, // This would normally be linked to a real student ID
        studentName: document.getElementById('feeStudentName').value,
        class: document.getElementById('feeClass').value,
        amount: parseFloat(document.getElementById('feeAmount').value),
        date: document.getElementById('feeDate').value,
        status: document.getElementById('feeStatus').value,
        method: document.getElementById('feeMethod').value
    };
    
    fees.push(newFee);
    saveToLocalStorage('fees', fees);
    
    // Hide the form and show the button
    document.getElementById('addFeeFormContainer').style.display = 'none';
    document.getElementById('addFeeBtn').style.display = 'block';
    
    // Reset the form
    document.getElementById('addFeeForm').reset();
    
    loadFee();
    showNotification('Fee record added successfully!', 'success');
}
