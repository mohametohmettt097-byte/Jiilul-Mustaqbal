// Attendance module JavaScript functionality

// Load attendance data
function loadAttendance() {
    const classes = loadFromLocalStorage('classes') || [];
    const classSelect = document.getElementById('attendanceClass');
    
    if (classSelect) {
        classSelect.innerHTML = '<option value="">Select Class</option>';
        classes.forEach(classItem => {
            const option = document.createElement('option');
            option.value = classItem.name;
            option.textContent = `${classItem.name} ${classItem.section}`;
            classSelect.appendChild(option);
        });
    }
}

// Take attendance
function takeAttendance() {
    const date = document.getElementById('attendanceDate').value;
    const className = document.getElementById('attendanceClass').value;
    
    if (!date || !className) {
        showNotification('Please select both date and class', 'warning');
        return;
    }
    
    // Get students in the selected class
    const students = loadFromLocalStorage('students') || [];
    const classStudents = students.filter(student => student.class.includes(className));
    
    if (classStudents.length === 0) {
        showNotification('No students found in this class', 'warning');
        return;
    }
    
    // Generate attendance table
    let tableHTML = '<div class="attendance-form">';
    tableHTML += `<h3>Attendance for ${className} on ${formatDate(date)}</h3>`;
    
    tableHTML += '<div class="table-container attendance-table-container">';
    tableHTML += '<table id="attendanceEntryTable">';
    tableHTML += '<thead><tr><th>Student ID</th><th>Student Name</th><th>Status</th><th>Remarks</th><th>Excuse</th></tr></thead>';
    tableHTML += '<tbody>';
    
    classStudents.forEach(student => {
        tableHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>
                    <select class="status-selector" data-student-id="${student.id}">
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                        <option value="Excused">Excused</option>
                    </select>
                </td>
                <td><input type="text" class="remarks-input" data-student-id="${student.id}" placeholder="Remarks"></td>
                <td><input type="text" class="excuse-input" data-student-id="${student.id}" placeholder="Excuse reason"></td>
            </tr>
        `;
    });
    
    tableHTML += '</tbody></table></div>';
    tableHTML += `<button class="save-attendance-btn" onclick="saveAttendance('${date}', '${className}')">Save Attendance</button>`;
    tableHTML += '</div>';
    
    // Replace the table in the attendance section
    const tableContainer = document.querySelector('#attendanceTable').parentElement;
    tableContainer.innerHTML = tableHTML;
}

// Save attendance
function saveAttendance(date, className) {
    const attendanceRecords = loadFromLocalStorage('attendance') || [];
    const statusSelectors = document.querySelectorAll('.status-selector');
    const remarksInputs = document.querySelectorAll('.remarks-input');
    const excuseInputs = document.querySelectorAll('.excuse-input');
    const students = loadFromLocalStorage('students') || [];
    
    // Remove existing records for this date and class
    const filteredRecords = attendanceRecords.filter(record => 
        !(record.date === date && record.class === className)
    );
    
    // Add new records
    statusSelectors.forEach((selector, index) => {
        const studentId = selector.getAttribute('data-student-id');
        const student = students.find(s => s.id == studentId);
        
        if (student) {
            const newRecord = {
                id: filteredRecords.length > 0 ? Math.max(...filteredRecords.map(r => r.id)) + 1 : 1,
                studentId: parseInt(studentId),
                studentName: student.name,
                class: className,
                date: date,
                status: selector.value,
                remarks: remarksInputs[index].value,
                excuse: excuseInputs[index].value
            };
            
            filteredRecords.push(newRecord);
        }
    });
    
    saveToLocalStorage('attendance', filteredRecords);
    showNotification('Attendance saved successfully!', 'success');
    
    // Reload attendance data
    loadAttendanceRecords();
}

// Load attendance records for display
function loadAttendanceRecords() {
    const attendance = loadFromLocalStorage('attendance') || [];
    const tableBody = document.querySelector('#attendanceTable tbody');
    
    if (tableBody) {
        tableBody.innerHTML = '';
        
        attendance.forEach(record => {
            let statusClass = '';
            if (record.status === 'Present') statusClass = 'status-present';
            else if (record.status === 'Absent') statusClass = 'status-absent';
            else if (record.status === 'Late') statusClass = 'status-late';
            else if (record.status === 'Excused') statusClass = 'status-excused';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${record.studentId}</td>
                <td>${record.studentName}</td>
                <td>${record.class}</td>
                <td><span class="${statusClass}">${record.status}</span></td>
                <td>${record.remarks}</td>
                <td>${record.excuse || ''}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Set up event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Set up take attendance button
    const takeAttendanceBtn = document.getElementById('takeAttendanceBtn');
    if (takeAttendanceBtn) {
        takeAttendanceBtn.addEventListener('click', takeAttendance);
    }
    
    // Load initial data
    loadAttendance();
    loadAttendanceRecords();
});