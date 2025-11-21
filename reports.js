// Reports module JavaScript functionality

// Load attendance report
function loadAttendanceReport() {
    // Populate class dropdown
    const classes = loadFromLocalStorage('classes') || [];
    const classSelect = document.getElementById('reportClass');
    
    if (classSelect) {
        classSelect.innerHTML = '<option value="">All Classes</option>';
        classes.forEach(classItem => {
            const option = document.createElement('option');
            option.value = classItem.name;
            option.textContent = `${classItem.name} ${classItem.section}`;
            classSelect.appendChild(option);
        });
    }
    
    // Set default dates
    const today = new Date();
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    document.getElementById('startDate').value = firstDayOfMonth.toISOString().split('T')[0];
    document.getElementById('endDate').value = today.toISOString().split('T')[0];
}

// Generate attendance report
function generateAttendanceReport() {
    const className = document.getElementById('reportClass').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!startDate || !endDate) {
        showNotification('Please select both start and end dates', 'warning');
        return;
    }
    
    // Set report date
    const reportDateElement = document.getElementById('report-date');
    if (reportDateElement) {
        const today = new Date();
        reportDateElement.textContent = `Report Generated: ${today.toLocaleDateString()}`;
    }
    
    const attendance = loadFromLocalStorage('attendance') || [];
    const students = loadFromLocalStorage('students') || [];
    
    // Filter attendance records by date range and class
    let filteredAttendance = attendance.filter(record => 
        record.date >= startDate && record.date <= endDate
    );
    
    if (className) {
        filteredAttendance = filteredAttendance.filter(record => record.class.includes(className));
    }
    
    // Group by student
    const studentAttendance = {};
    filteredAttendance.forEach(record => {
        if (!studentAttendance[record.studentId]) {
            studentAttendance[record.studentId] = {
                studentId: record.studentId,
                studentName: record.studentName,
                class: record.class,
                totalDays: 0,
                present: 0,
                absent: 0,
                late: 0
            };
        }
        
        studentAttendance[record.studentId].totalDays++;
        if (record.status === 'Present') {
            studentAttendance[record.studentId].present++;
        } else if (record.status === 'Absent') {
            studentAttendance[record.studentId].absent++;
        } else if (record.status === 'Late') {
            studentAttendance[record.studentId].late++;
        }
    });
    
    // Calculate percentages
    Object.values(studentAttendance).forEach(student => {
        student.percentage = student.totalDays > 0 ? 
            Math.round((student.present / student.totalDays) * 100) : 0;
    });
    
    // Display report
    const tableBody = document.querySelector('#attendanceReportTable tbody');
    if (tableBody) {
        tableBody.innerHTML = '';
        
        Object.values(studentAttendance).forEach(student => {
            let percentageClass = 'percentage-low';
            if (student.percentage >= 90) percentageClass = 'percentage-high';
            else if (student.percentage >= 75) percentageClass = 'percentage-medium';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.studentId}</td>
                <td>${student.studentName}</td>
                <td>${student.class}</td>
                <td>${student.totalDays}</td>
                <td>${student.present}</td>
                <td>${student.absent + student.late}</td>
                <td class="${percentageClass}">${student.percentage}%</td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Load exam report
function loadExamReport() {
    // Populate class dropdown
    const classes = loadFromLocalStorage('classes') || [];
    const classSelect = document.getElementById('examReportClass');
    
    if (classSelect) {
        classSelect.innerHTML = '<option value="">Select Class</option>';
        classes.forEach(classItem => {
            const option = document.createElement('option');
            option.value = classItem.name;
            option.textContent = `${classItem.name} ${classItem.section}`;
            classSelect.appendChild(option);
        });
    }
    
    // Populate exam dropdown with all subjects
    const exams = loadFromLocalStorage('exams') || [];
    const examSelect = document.getElementById('examReportExam');
    
    if (examSelect) {
        examSelect.innerHTML = '<option value="">Select Exam</option>';
        
        // Group exams by subject to ensure all subjects are represented
        const subjects = ['Mathematics', 'English', 'Science', 'History', 'Arabic'];
        
        subjects.forEach(subject => {
            const subjectExams = exams.filter(exam => exam.subject === subject);
            if (subjectExams.length > 0) {
                const optGroup = document.createElement('optgroup');
                optGroup.label = subject;
                
                subjectExams.forEach(exam => {
                    const option = document.createElement('option');
                    option.value = exam.id;
                    option.textContent = `${exam.name} - ${exam.class}`;
                    optGroup.appendChild(option);
                });
                
                examSelect.appendChild(optGroup);
            }
        });
        
        // Add any exams with subjects not in our predefined list
        const otherExams = exams.filter(exam => !subjects.includes(exam.subject));
        if (otherExams.length > 0) {
            const optGroup = document.createElement('optgroup');
            optGroup.label = 'Other Subjects';
            
            otherExams.forEach(exam => {
                const option = document.createElement('option');
                option.value = exam.id;
                option.textContent = `${exam.name} - ${exam.class} - ${exam.subject}`;
                optGroup.appendChild(option);
            });
            
            examSelect.appendChild(optGroup);
        }
    }
}

// Generate exam report
function generateExamReport() {
    const className = document.getElementById('examReportClass').value;
    const examId = document.getElementById('examReportExam').value;
    
    if (!className || !examId) {
        showNotification('Please select both class and exam', 'warning');
        return;
    }
    
    // Set report date
    const reportDateElement = document.getElementById('report-date');
    if (reportDateElement) {
        const today = new Date();
        reportDateElement.textContent = `Report Generated: ${today.toLocaleDateString()}`;
    }
    
    const examResults = loadFromLocalStorage('examResults') || [];
    const exams = loadFromLocalStorage('exams') || [];
    
    // Get selected exam
    const exam = exams.find(e => e.id == examId);
    if (!exam) {
        showNotification('Exam not found', 'error');
        return;
    }
    
    // Filter results
    const filteredResults = examResults.filter(result => 
        result.examId == examId && result.class.includes(className)
    );
    
    // Display report
    const tableBody = document.querySelector('#examReportTable tbody');
    if (tableBody) {
        tableBody.innerHTML = '';
        
        filteredResults.forEach(result => {
            const percentage = Math.round((result.marksObtained / result.totalMarks) * 100);
            let grade = 'F';
            if (percentage >= 90) grade = 'A';
            else if (percentage >= 80) grade = 'B';
            else if (percentage >= 70) grade = 'C';
            else if (percentage >= 60) grade = 'D';
            
            let gradeClass = `grade-${grade.toLowerCase()}`;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${result.studentId}</td>
                <td>${result.studentName}</td>
                <td>${result.class}</td>
                <td>${result.subject}</td>
                <td>${result.marksObtained}</td>
                <td>${result.totalMarks}</td>
                <td>${percentage}%</td>
                <td class="${gradeClass}">${grade}</td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Load fee report
function loadFeeReport() {
    // Populate class dropdown
    const classes = loadFromLocalStorage('classes') || [];
    const classSelect = document.getElementById('feeReportClass');
    
    if (classSelect) {
        classSelect.innerHTML = '<option value="">All Classes</option>';
        classes.forEach(classItem => {
            const option = document.createElement('option');
            option.value = classItem.name;
            option.textContent = `${classItem.name} ${classItem.section}`;
            classSelect.appendChild(option);
        });
    }
}

// Generate fee report
function generateFeeReport() {
    const className = document.getElementById('feeReportClass').value;
    const month = document.getElementById('feeReportMonth').value;
    
    // Set report date
    const reportDateElement = document.getElementById('report-date');
    if (reportDateElement) {
        const today = new Date();
        reportDateElement.textContent = `Report Generated: ${today.toLocaleDateString()}`;
    }
    
    const fees = loadFromLocalStorage('fees') || [];
    const students = loadFromLocalStorage('students') || [];
    
    // Filter fees
    let filteredFees = fees;
    if (className) {
        filteredFees = filteredFees.filter(fee => fee.class.includes(className));
    }
    
    if (month) {
        filteredFees = filteredFees.filter(fee => 
            new Date(fee.date).getMonth() + 1 == month
        );
    }
    
    // Group by student
    const studentFees = {};
    filteredFees.forEach(fee => {
        if (!studentFees[fee.studentId]) {
            studentFees[fee.studentId] = {
                studentId: fee.studentId,
                studentName: fee.studentName,
                class: fee.class,
                totalFee: 0,
                paidAmount: 0,
                dueAmount: 0
            };
        }
        
        studentFees[fee.studentId].totalFee += fee.amount;
        if (fee.status === 'Paid') {
            studentFees[fee.studentId].paidAmount += fee.amount;
        }
    });
    
    // Calculate due amounts
    Object.values(studentFees).forEach(student => {
        student.dueAmount = student.totalFee - student.paidAmount;
    });
    
    // Display report
    const tableBody = document.querySelector('#feeReportTable tbody');
    if (tableBody) {
        tableBody.innerHTML = '';
        
        Object.values(studentFees).forEach(student => {
            let status = 'Paid';
            if (student.dueAmount > 0) status = 'Pending';
            if (student.dueAmount > student.totalFee * 0.5) status = 'Overdue';
            
            let statusClass = 'status-paid';
            if (status === 'Pending') statusClass = 'status-pending';
            else if (status === 'Overdue') statusClass = 'status-overdue';
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.studentId}</td>
                <td>${student.studentName}</td>
                <td>${student.class}</td>
                <td>${formatCurrency(student.totalFee)}</td>
                <td>${formatCurrency(student.paidAmount)}</td>
                <td>${formatCurrency(student.dueAmount)}</td>
                <td><span class="${statusClass}">${status}</span></td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// Export report to CSV
function exportReportToCSV(tableName) {
    const table = document.getElementById(tableName);
    if (!table) {
        showNotification('Table not found', 'error');
        return;
    }
    
    let csv = '';
    const rows = table.querySelectorAll('tr');
    
    for (let i = 0; i < rows.length; i++) {
        const row = [];
        const cols = rows[i].querySelectorAll('td, th');
        
        for (let j = 0; j < cols.length; j++) {
            // Strip HTML and get text content
            const cellText = cols[j].textContent.trim();
            // Escape commas and quotes
            const escapedText = cellText.replace(/"/g, '""');
            row.push(`"${escapedText}"`);
        }
        
        csv += row.join(',') + '\n';
    }
    
    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    showNotification('Report exported successfully!', 'success');
}

// Print report
function printReport() {
    window.print();
}

// Set up event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Attendance report
    const generateAttendanceReportBtn = document.getElementById('generateAttendanceReport');
    if (generateAttendanceReportBtn) {
        generateAttendanceReportBtn.addEventListener('click', generateAttendanceReport);
    }
    
    // Exam report
    const generateExamReportBtn = document.getElementById('generateExamReport');
    if (generateExamReportBtn) {
        generateExamReportBtn.addEventListener('click', generateExamReport);
    }
    
    // Fee report
    const generateFeeReportBtn = document.getElementById('generateFeeReport');
    if (generateFeeReportBtn) {
        generateFeeReportBtn.addEventListener('click', generateFeeReport);
    }
    
    // Load initial data
    loadAttendanceReport();
    loadExamReport();
    loadFeeReport();
});