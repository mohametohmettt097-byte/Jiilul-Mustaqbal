# Markazu Jiilul Mustaqal School Management System

A comprehensive web-based management system for Markazu Jiilul Mustaqal built with HTML, CSS, and JavaScript.

## Features

- **Dashboard**: Overview of school statistics and charts
- **Students Management**: Add, edit, view, and delete student records
- **Classes Management**: Manage class information and student assignments
- **Teachers Management**: Maintain teacher records and subject assignments
- **Attendance System**: Track student attendance with reports
- **Fee Management**: Handle fee collection and payment tracking
- **Examination System**: Manage exams and record student results
- **Reporting**: Generate attendance, exam, and fee reports

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Chart.js for data visualization
- LocalStorage for data persistence

## Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
alnour-school-management/
├── index.html
├── styles/
│   ├── main.css
│   ├── dashboard.css
│   ├── students.css
│   ├── classes.css
│   ├── teachers.css
│   ├── attendance.css
│   ├── fee.css
│   ├── exam.css
│   └── reports.css
├── js/
│   ├── data.js
│   ├── main.js
│   ├── dashboard.js
│   ├── students.js
│   ├── classes.js
│   ├── teachers.js
│   ├── attendance.js
│   ├── fee.js
│   ├── exam.js
│   └── reports.js
├── package.json
└── server.js
```

## Usage

1. Navigate through different modules using the sidebar menu
2. Add new records using the "Add" buttons in each section
3. Edit or delete existing records using the action buttons
4. Generate reports using the reporting modules
5. All data is stored in the browser's LocalStorage

## Data Persistence

This application uses the browser's LocalStorage API to store data. All data will persist between browser sessions but will be limited to the current browser and device.

## Customization

To customize the system for your school:

1. Modify the sample data in `js/data.js`
   - Update the sample arrays (students, classes, teachers, etc.) with your school's data
   - Each array contains objects with specific properties that map to table columns
   - When the application runs for the first time, this data is loaded into the browser's localStorage
2. Update the school name and branding in `index.html`
3. Adjust the styling in the CSS files to match your school's colors
4. Add or remove fields as needed for your specific requirements

## Adding Data to Tables

The system provides two ways to add data to tables:

1. **Initial Data Setup**: Edit the arrays in `js/data.js` to pre-populate tables with your school's data
2. **Runtime Data Entry**: Use the "Add" buttons in each section to add new records while the application is running

### How to Add Teachers
1. Navigate to the "Teachers" section using the sidebar menu
2. Click the "Add New Teacher" button
3. Fill in the teacher's details in the form:
   - Full Name (required)
   - Subject (required)
   - Salary (required)
   - Phone (required)
   - Email (required)
   - Address (required)
4. Click "Add Teacher" to save the record

### How to Add Classes
1. Navigate to the "Classes" section using the sidebar menu
2. Click the "Add New Class" button
3. Fill in the class details in the form:
   - Class Name (required)
   - Section (required)
   - Class Teacher (required)
   - Student Count (required)
4. Click "Add Class" to save the record

### How to Add Students
1. Navigate to the "Students" section using the sidebar menu
2. Click the "Add New Student" button
3. Fill in the student's details in the form:
   - Full Name (required)
   - Class (required)
   - Roll No (required)
   - Phone (required)
   - Email (required)
   - Address (required)
   - Date of Birth (required)
   - Gender (required)
4. Click "Add Student" to save the record

### How to Add Fee Records
1. Navigate to the "Fee Management" section using the sidebar menu
2. Click the "Add Fee Record" button
3. Fill in the fee details in the form:
   - Student Name (required)
   - Class (required)
   - Amount (required)
   - Date (defaults to today's date)
   - Status (required: Paid, Pending, or Overdue)
   - Payment Method (optional: Cash, Bank Transfer, Credit Card, or Check)
4. Click "Add Fee Record" to save the record

All data is stored in your browser's localStorage and will persist between sessions.

## Support

For issues, questions, or contributions, please contact the development team.

## License

This project is licensed under the MIT License.