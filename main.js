// Set up navigation event listeners
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links li');
    navLinks.forEach(link => {
        // Handle logout button
        if (link.id === 'logoutBtn') {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                logout();
            });
            return;
        }
        
        link.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            switchPage(page);
        });
    });
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize data in localStorage
    if (typeof initializeData === 'function') {
        initializeData();
    }
    
    // Set up login form submission (for optional login)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            login();
        });
    }
    
    // Show main content by default (no login required)
    const loginPage = document.getElementById('loginPage');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    // Hide login page and show main content
    if (loginPage) loginPage.style.display = 'none';
    if (sidebar) sidebar.style.display = 'block';
    if (mainContent) mainContent.style.display = 'block';
    
    // Show dashboard by default
    switchPage('dashboard');
    
    setupNavigation();
});

// Optional login function (users can log in if they want)
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Get users from localStorage
    const users = loadFromLocalStorage('users') || [];
    
    // Find user with matching credentials
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Save logged in user to localStorage
        saveToLocalStorage('loggedInUser', user);
        
        // Hide login page and show main content
        const loginPage = document.getElementById('loginPage');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.querySelector('.main-content');
        
        if (loginPage) loginPage.style.display = 'none';
        if (sidebar) sidebar.style.display = 'block';
        if (mainContent) mainContent.style.display = 'block';
        
        // Show dashboard by default
        switchPage('dashboard');
        
        // Show success notification
        showNotification('Login successful! Welcome ' + user.name, 'success');
    } else {
        // Show error notification
        showNotification('Invalid username or password', 'error');
    }
}

// Logout function - shows login form when user logs out
function logout() {
    // Remove logged in user from localStorage
    localStorage.removeItem('loggedInUser');
    
    // Hide main content and show login page
    const loginPage = document.getElementById('loginPage');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (loginPage) loginPage.style.display = 'flex';
    if (sidebar) sidebar.style.display = 'none';
    if (mainContent) mainContent.style.display = 'none';
    
    // Reset login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.reset();
    }
    
    // Show success notification
    showNotification('You have been logged out', 'success');
}

// Page switching function
function switchPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show the selected page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-links li').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`.nav-links li[data-page="${pageName}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Modal functions
function openModal(title, content) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    
    if (modal && modalBody) {
        // Set modal title and content
        const titleElement = modal.querySelector('h2');
        if (titleElement) {
            titleElement.textContent = title;
        } else {
            // Create title element if it doesn't exist
            const titleContainer = document.createElement('h2');
            titleContainer.textContent = title;
            modalBody.parentNode.insertBefore(titleContainer, modalBody);
        }
        
        // Set content
        modalBody.innerHTML = content;
        
        // Show modal
        modal.style.display = 'block';
        
        // Set up close button
        const closeBtn = modal.querySelector('.close');
        if (closeBtn) {
            closeBtn.onclick = closeModal;
        }
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target === modal) {
                closeModal();
            }
        };
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Notification function
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.color = 'white';
    notification.style.fontWeight = '500';
    notification.style.zIndex = '10000';
    notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    notification.style.animation = 'slideIn 0.3s ease';
    
    // Set colors based on type
    switch(type) {
        case 'success':
            notification.style.backgroundColor = '#28a745';
            break;
        case 'error':
            notification.style.backgroundColor = '#dc3545';
            break;
        case 'warning':
            notification.style.backgroundColor = '#ffc107';
            notification.style.color = '#212529';
            break;
        default:
            notification.style.backgroundColor = '#17a2b8';
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Helper function to format date
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

// Helper function to format currency
function formatCurrency(amount) {
    return 'SOS ' + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

// Helper function to populate class dropdown
function populateClassDropdown(selectId) {
    const classes = loadFromLocalStorage('classes') || [];
    const selectElement = document.getElementById(selectId);
    
    if (selectElement) {
        // Clear existing options except the first one
        selectElement.innerHTML = '<option value="">Select Class</option>';
        
        // Add class options
        classes.forEach(classItem => {
            const option = document.createElement('option');
            option.value = classItem.name;
            option.textContent = `${classItem.name} ${classItem.section}`;
            selectElement.appendChild(option);
        });
    }
}