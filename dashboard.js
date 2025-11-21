// Dashboard JavaScript functionality

// Load dashboard data
function loadDashboard() {
    // Update statistics
    updateStatistics();
    
    // Initialize charts
    initializeCharts();
    
    // Load recent activity
    loadRecentActivity();
}

// Update dashboard statistics
function updateStatistics() {
    // Get data from localStorage
    const students = loadFromLocalStorage('students') || [];
    const teachers = loadFromLocalStorage('teachers') || [];
    const classes = loadFromLocalStorage('classes') || [];
    const attendance = loadFromLocalStorage('attendance') || [];
    
    // Update student count
    document.getElementById('total-students').textContent = students.length;
    
    // Update teacher count
    document.getElementById('total-teachers').textContent = teachers.length;
    
    // Update class count
    document.getElementById('total-classes').textContent = classes.length;
    
    // Calculate today's attendance percentage
    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = attendance.filter(record => record.date === today);
    const presentCount = todayAttendance.filter(record => record.status === 'Present').length;
    const attendancePercentage = todayAttendance.length > 0 ? Math.round((presentCount / todayAttendance.length) * 100) : 0;
    
    document.getElementById('today-attendance').textContent = `${attendancePercentage}%`;
}

// Initialize charts
function initializeCharts() {
    // Class distribution chart
    const classCtx = document.getElementById('classDistributionChart').getContext('2d');
    const classDistributionChart = new Chart(classCtx, {
        type: 'bar',
        data: {
            labels: ['Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'],
            datasets: [{
                label: 'Number of Students',
                data: [25, 28, 30, 32, 35],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
    
    // Fee collection chart
    const feeCtx = document.getElementById('feeCollectionChart').getContext('2d');
    const feeCollectionChart = new Chart(feeCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Fee Collection ($)',
                data: [4500, 4800, 5200, 4900, 5100, 5300, 5500, 5400, 5600, 5800, 6000, 6200],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Load recent activity
function loadRecentActivity() {
    // Sample recent activities
    const activities = [
        { id: 1, type: 'student', title: 'New student registered', description: 'Ahmed Mohamed joined Grade 10 A', time: '2 hours ago' },
        { id: 2, type: 'fee', title: 'Fee payment received', description: 'Fatima Ali paid $500', time: '5 hours ago' },
        { id: 3, type: 'attendance', title: 'Attendance recorded', description: 'Today\'s attendance for Grade 10 A completed', time: '1 day ago' },
        { id: 4, type: 'exam', title: 'Exam results published', description: 'Midterm results for Grade 11 A published', time: '2 days ago' }
    ];
    
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        activityList.innerHTML = '';
        
        activities.forEach(activity => {
            const activityItem = document.createElement('li');
            activityItem.className = 'activity-item';
            
            let icon = '📋';
            if (activity.type === 'student') icon = '👨‍🎓';
            if (activity.type === 'fee') icon = '💰';
            if (activity.type === 'attendance') icon = '✅';
            if (activity.type === 'exam') icon = '📝';
            
            activityItem.innerHTML = `
                <div class="activity-icon" style="background: rgba(52, 152, 219, 0.1); color: #3498db;">${icon}</div>
                <div class="activity-details">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-description">${activity.description}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            `;
            
            activityList.appendChild(activityItem);
        });
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', loadDashboard);