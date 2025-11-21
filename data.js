// Sample data for the school management system
//
// INSTRUCTIONS FOR CUSTOMIZING DATA:
// 1. Update the arrays below with your school's actual data
// 2. Each array represents a table in the system
// 3. Properties in each object correspond to table columns
// 4. When the application runs for the first time, this data will be loaded into localStorage
// 5. You can also add data at runtime using the "Add" buttons in each section
//
// HOW TO ADD DIFFERENT TYPES OF DATA:
// - Users: Add objects with id, username, password, role, name, email
// - Teachers: Add objects with id, name, subject, phone, email, address, salary
// - Classes: Add objects with id, name, section, teacher, studentCount
// - Students: Add objects with id, name, class, rollNo, phone, email, address, dob, gender
// - Attendance: Add objects with id, studentId, studentName, class, date, status, remarks
// - Fees: Add objects with id, studentId, studentName, class, amount, date, status, method
// - Exams: Add objects with id, name, class, subject, date, totalMarks
// - Exam Results: Add objects with id, examId, studentId, studentName, class, subject, marksObtained, totalMarks

// Users data
// Properties: id, username, password, role, name
const users = [
    { id: 1, username: "admin", password: "admin123", role: "Administrator", name: "System Administrator" },
    { id: 2, username: "teacher", password: "teacher123", role: "Teacher", name: "Teacher User" },
    { id: 3, username: "staff", password: "staff123", role: "Staff", name: "Staff User" }
];

// Students data
// Properties: id, name, class, rollNo, phone, email, address, dob, gender
const students = [
    { id: 1, name: "Ahmed Mohamed", class: "Grade 10 A", rollNo: "1001", phone: "0123456789", email: "ahmed@example.com", address: "123 Main St", dob: "2008-05-15", gender: "Male" },
    { id: 2, name: "Fatima Ali", class: "Grade 9 B", rollNo: "9002", phone: "0123456788", email: "fatima@example.com", address: "456 Oak Ave", dob: "2009-08-22", gender: "Female" },
    { id: 3, name: "Omar Hassan", class: "Grade 11 A", rollNo: "1103", phone: "0123456787", email: "omar@example.com", address: "789 Pine Rd", dob: "2007-03-10", gender: "Male" },
    { id: 4, name: "Aisha Mahmoud", class: "Grade 8 C", rollNo: "8004", phone: "0123456786", email: "aisha@example.com", address: "321 Elm St", dob: "2010-11-05", gender: "Female" },
    { id: 5, name: "Youssef Khalid", class: "Grade 12 A", rollNo: "1205", phone: "0123456785", email: "youssef@example.com", address: "654 Maple Dr", dob: "2006-01-18", gender: "Male" }
];

// Classes data
// Properties: id, name, section, teacher, studentCount
const classes = [
    { id: 1, name: "Grade 10", section: "A", teacher: "Mr. Ahmed", studentCount: 30 },
    { id: 2, name: "Grade 9", section: "B", teacher: "Mrs. Fatima", studentCount: 28 },
    { id: 3, name: "Grade 11", section: "A", teacher: "Mr. Omar", studentCount: 32 },
    { id: 4, name: "Grade 8", section: "C", teacher: "Mrs. Aisha", studentCount: 25 },
    { id: 5, name: "Grade 12", section: "A", teacher: "Mr. Youssef", studentCount: 35 }
];

// Teachers data
// Properties: id, name, subject, phone, email, address, salary
const teachers = [
    { id: 1, name: "Dr. Ahmed Hassan", subject: "Mathematics", phone: "0101234567", email: "ahmed.h@school.edu", address: "123 Teacher St", salary: 5000 },
    { id: 2, name: "Mrs. Fatima Mahmoud", subject: "English", phone: "0101234568", email: "fatima.m@school.edu", address: "456 Teacher Ave", salary: 4500 },
    { id: 3, name: "Mr. Omar Ali", subject: "Science", phone: "0101234569", email: "omar.a@school.edu", address: "789 Teacher Rd", salary: 4800 },
    { id: 4, name: "Mrs. Aisha Khalid", subject: "History", phone: "0101234570", email: "aisha.k@school.edu", address: "321 Teacher Ln", salary: 4200 },
    { id: 5, name: "Mr. Youssef Mohamed", subject: "Arabic", phone: "0101234571", email: "youssef.m@school.edu", address: "654 Teacher Dr", salary: 4300 }
];

// Attendance data
// Properties: id, studentId, studentName, class, date, status, remarks
const attendance = [
    { id: 1, studentId: 1, studentName: "Ahmed Mohamed", class: "Grade 10 A", date: "2025-11-18", status: "Present", remarks: "" },
    { id: 2, studentId: 2, studentName: "Fatima Ali", class: "Grade 9 B", date: "2025-11-18", status: "Absent", remarks: "Sick leave" },
    { id: 3, studentId: 3, studentName: "Omar Hassan", class: "Grade 11 A", date: "2025-11-18", status: "Late", remarks: "Came 15 mins late" },
    { id: 4, studentId: 4, studentName: "Aisha Mahmoud", class: "Grade 8 C", date: "2025-11-18", status: "Present", remarks: "" },
    { id: 5, studentId: 5, studentName: "Youssef Khalid", class: "Grade 12 A", date: "2025-11-18", status: "Present", remarks: "" }
];

// Fee data
// Properties: id, studentId, studentName, class, amount, date, status, method
const fees = [
    { id: 1, studentId: 1, studentName: "Ahmed Mohamed", class: "Grade 10 A", amount: 500, date: "2025-11-01", status: "Paid", method: "Cash" },
    { id: 2, studentId: 2, studentName: "Fatima Ali", class: "Grade 9 B", amount: 500, date: "2025-11-05", status: "Paid", method: "Bank Transfer" },
    { id: 3, studentId: 3, studentName: "Omar Hassan", class: "Grade 11 A", amount: 500, date: "2025-11-10", status: "Pending", method: "" },
    { id: 4, studentId: 4, studentName: "Aisha Mahmoud", class: "Grade 8 C", amount: 450, date: "2025-11-03", status: "Paid", method: "Credit Card" },
    { id: 5, studentId: 5, studentName: "Youssef Khalid", class: "Grade 12 A", amount: 550, date: "2025-11-07", status: "Paid", method: "Cash" }
];

// Exam data
// Properties: id, name, class, subject, date, totalMarks
const exams = [
    // Grade 10 A exams
    { id: 1, name: "Midterm Exam", class: "Grade 10 A", subject: "Mathematics", date: "2025-11-15", totalMarks: 100 },
    { id: 2, name: "Midterm Exam", class: "Grade 10 A", subject: "English", date: "2025-11-16", totalMarks: 100 },
    { id: 3, name: "Midterm Exam", class: "Grade 10 A", subject: "Science", date: "2025-11-17", totalMarks: 100 },
    { id: 4, name: "Midterm Exam", class: "Grade 10 A", subject: "History", date: "2025-11-18", totalMarks: 100 },
    { id: 5, name: "Midterm Exam", class: "Grade 10 A", subject: "Arabic", date: "2025-11-19", totalMarks: 100 },
    
    // Grade 9 B exams
    { id: 6, name: "Quarterly Exam", class: "Grade 9 B", subject: "Mathematics", date: "2025-11-20", totalMarks: 100 },
    { id: 7, name: "Quarterly Exam", class: "Grade 9 B", subject: "English", date: "2025-11-21", totalMarks: 100 },
    { id: 8, name: "Quarterly Exam", class: "Grade 9 B", subject: "Science", date: "2025-11-22", totalMarks: 100 },
    { id: 9, name: "Quarterly Exam", class: "Grade 9 B", subject: "History", date: "2025-11-23", totalMarks: 100 },
    { id: 10, name: "Quarterly Exam", class: "Grade 9 B", subject: "Arabic", date: "2025-11-24", totalMarks: 100 },
    
    // Grade 11 A exams
    { id: 11, name: "Final Exam", class: "Grade 11 A", subject: "Mathematics", date: "2025-12-05", totalMarks: 100 },
    { id: 12, name: "Final Exam", class: "Grade 11 A", subject: "English", date: "2025-12-06", totalMarks: 100 },
    { id: 13, name: "Final Exam", class: "Grade 11 A", subject: "Science", date: "2025-12-07", totalMarks: 100 },
    { id: 14, name: "Final Exam", class: "Grade 11 A", subject: "History", date: "2025-12-08", totalMarks: 100 },
    { id: 15, name: "Final Exam", class: "Grade 11 A", subject: "Arabic", date: "2025-12-09", totalMarks: 100 },
    
    // Grade 8 C exams
    { id: 16, name: "Midterm Exam", class: "Grade 8 C", subject: "Mathematics", date: "2025-11-18", totalMarks: 100 },
    { id: 17, name: "Midterm Exam", class: "Grade 8 C", subject: "English", date: "2025-11-19", totalMarks: 100 },
    { id: 18, name: "Midterm Exam", class: "Grade 8 C", subject: "Science", date: "2025-11-20", totalMarks: 100 },
    { id: 19, name: "Midterm Exam", class: "Grade 8 C", subject: "History", date: "2025-11-21", totalMarks: 100 },
    { id: 20, name: "Midterm Exam", class: "Grade 8 C", subject: "Arabic", date: "2025-11-22", totalMarks: 100 },
    
    // Grade 12 A exams
    { id: 21, name: "Preparatory Exam", class: "Grade 12 A", subject: "Mathematics", date: "2025-11-25", totalMarks: 100 },
    { id: 22, name: "Preparatory Exam", class: "Grade 12 A", subject: "English", date: "2025-11-26", totalMarks: 100 },
    { id: 23, name: "Preparatory Exam", class: "Grade 12 A", subject: "Science", date: "2025-11-27", totalMarks: 100 },
    { id: 24, name: "Preparatory Exam", class: "Grade 12 A", subject: "History", date: "2025-11-28", totalMarks: 100 },
    { id: 25, name: "Preparatory Exam", class: "Grade 12 A", subject: "Arabic", date: "2025-11-29", totalMarks: 100 }
];

// Exam results data
// Properties: id, examId, studentId, studentName, class, subject, marksObtained, totalMarks
const examResults = [
    { id: 1, examId: 1, studentId: 1, studentName: "Ahmed Mohamed", class: "Grade 10 A", subject: "Mathematics", marksObtained: 85, totalMarks: 100 },
    { id: 2, examId: 1, studentId: 2, studentName: "Fatima Ali", class: "Grade 9 B", subject: "Mathematics", marksObtained: 92, totalMarks: 100 },
    { id: 3, examId: 1, studentId: 3, studentName: "Omar Hassan", class: "Grade 11 A", subject: "Mathematics", marksObtained: 78, totalMarks: 100 },
    { id: 4, examId: 2, studentId: 4, studentName: "Aisha Mahmoud", class: "Grade 8 C", subject: "English", marksObtained: 88, totalMarks: 100 },
    { id: 5, examId: 2, studentId: 5, studentName: "Youssef Khalid", class: "Grade 12 A", subject: "English", marksObtained: 95, totalMarks: 100 }
];

// Data management functions
function getUsers() {
    return users;
}

function getStudents() {
    return students;
}

function getClasses() {
    return classes;
}

function getTeachers() {
    return teachers;
}

function getAttendance() {
    return attendance;
}

function getFees() {
    return fees;
}

function getExams() {
    return exams;
}

function getExamResults() {
    return examResults;
}

// Get subjects
function getSubjects() {
    return loadFromLocalStorage('subjects') || [];
}

// Add subject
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

// Export data functions
function exportToCSV(data, filename) {
    let csv = '';
    // Add headers
    if (data.length > 0) {
        csv += Object.keys(data[0]).join(',') + '\n';
        // Add rows
        data.forEach(row => {
            csv += Object.values(row).join(',') + '\n';
        });
    }
    
    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Local storage functions
function saveToLocalStorage(key, data) {
    console.log('Saving to localStorage:', key, data);
    localStorage.setItem(key, JSON.stringify(data));
    console.log('Saved to localStorage:', key);
}

function loadFromLocalStorage(key) {
    console.log('Loading from localStorage:', key);
    const data = localStorage.getItem(key);
    const parsedData = data ? JSON.parse(data) : null;
    console.log('Loaded from localStorage:', key, parsedData);
    return parsedData;
}

// Initialize data in localStorage if not exists
function initializeData() {
    console.log('Initializing data...');
    
    if (!localStorage.getItem('users')) {
        saveToLocalStorage('users', users);
        console.log('Users data initialized');
    } else {
        console.log('Users data already exists');
    }
    
    if (!localStorage.getItem('students')) {
        saveToLocalStorage('students', students);
        console.log('Students data initialized');
    } else {
        console.log('Students data already exists');
    }
    
    if (!localStorage.getItem('classes')) {
        saveToLocalStorage('classes', classes);
        console.log('Classes data initialized');
    } else {
        console.log('Classes data already exists');
    }
    
    if (!localStorage.getItem('teachers')) {
        saveToLocalStorage('teachers', teachers);
        console.log('Teachers data initialized');
    } else {
        console.log('Teachers data already exists');
    }
    
    if (!localStorage.getItem('attendance')) {
        saveToLocalStorage('attendance', attendance);
        console.log('Attendance data initialized');
    } else {
        console.log('Attendance data already exists');
    }
    
    if (!localStorage.getItem('fees')) {
        saveToLocalStorage('fees', fees);
        console.log('Fees data initialized');
    } else {
        console.log('Fees data already exists');
    }
    
    if (!localStorage.getItem('exams')) {
        saveToLocalStorage('exams', exams);
        console.log('Exams data initialized');
    } else {
        console.log('Exams data already exists');
    }
    
    if (!localStorage.getItem('examResults')) {
        saveToLocalStorage('examResults', examResults);
        console.log('Exam results data initialized');
    } else {
        console.log('Exam results data already exists');
    }
    
    // Initialize subjects data if not exists
    if (!localStorage.getItem('subjects')) {
        const defaultSubjects = [
            { id: 1, name: "Mathematics", code: "MATH101", description: "Mathematics course" },
            { id: 2, name: "English", code: "ENG101", description: "English language course" },
            { id: 3, name: "Science", code: "SCI101", description: "General science course" },
            { id: 4, name: "History", code: "HIST101", description: "History course" },
            { id: 5, name: "Arabic", code: "ARAB101", description: "Arabic language course" }
        ];
        saveToLocalStorage('subjects', defaultSubjects);
        console.log('Subjects data initialized');
    } else {
        console.log('Subjects data already exists');
    }
    
    console.log('Data initialization complete');
}