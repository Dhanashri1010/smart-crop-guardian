// Authentication functions with token storage
const API_BASE_URL = 'http://localhost:5000/api';

// Store token in localStorage
function storeToken(token) {
    localStorage.setItem('authToken', token);
}

// Get token from localStorage
function getToken() {
    return localStorage.getItem('authToken');
}

// Store user data
function storeUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
}

// Get user data
function getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

// Check if user is authenticated
function isAuthenticated() {
    return !!getToken();
}

// Logout function
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// Make authenticated API requests
async function authenticatedFetch(url, options = {}) {
    const token = getToken();
    
    if (!token) {
        window.location.href = 'login.html';
        throw new Error('Not authenticated');
    }
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
        'Authorization': `Bearer ${token}`
    };
    
    const response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers
    });
    
    if (response.status === 401) {
        // Token expired or invalid
        logout();
        throw new Error('Session expired. Please login again.');
    }
    
    return response;
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');
    
    messageDiv.textContent = 'Logging in...';
    messageDiv.className = 'message';
    
    try {
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Store token and user data
            storeToken(data.token);
            storeUser(data.user);
            
            messageDiv.textContent = 'Login successful! Redirecting...';
            messageDiv.className = 'message success';
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            messageDiv.textContent = data.message || 'Login failed';
            messageDiv.className = 'message error';
        }
    } catch (error) {
        console.error('Error:', error);
        messageDiv.textContent = 'Failed to connect to server';
        messageDiv.className = 'message error';
    }
}

// Handle registration
async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');
    
    if (password.length < 6) {
        messageDiv.textContent = 'Password must be at least 6 characters';
        messageDiv.className = 'message error';
        return;
    }
    
    messageDiv.textContent = 'Creating account...';
    messageDiv.className = 'message';
    
    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            messageDiv.textContent = 'Registration successful! Redirecting to login...';
            messageDiv.className = 'message success';
            
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        } else {
            messageDiv.textContent = data.message || 'Registration failed';
            messageDiv.className = 'message error';
        }
    } catch (error) {
        console.error('Error:', error);
        messageDiv.textContent = 'Failed to connect to server';
        messageDiv.className = 'message error';
    }
}

// Update navbar based on auth status
function updateNavbarAuth() {
    const authNav = document.getElementById('auth-nav');
    const user = getUser();
    
    if (authNav) {
        if (isAuthenticated() && user) {
            authNav.innerHTML = `
                <div class="user-menu">
                    <span class="user-name"><i class="fas fa-user"></i> ${user.name}</span>
                    <a href="#" onclick="logout()" class="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                </div>
            `;
        } else {
            authNav.innerHTML = '<a href="login.html"><i class="fas fa-sign-in-alt"></i> Login</a>';
        }
    }
}

// Protect pages - redirect to login if not authenticated
function protectPage() {
    const publicPages = ['login.html', 'register.html', 'index.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    // Check if current page requires authentication
    const protectedPages = ['detect.html', 'weather.html', 'chatbot.html', 'analytics.html'];
    
    if (protectedPages.includes(currentPage) && !isAuthenticated()) {
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

// Initialize auth on page load
document.addEventListener('DOMContentLoaded', () => {
    // Protect pages
    protectPage();
    
    // Update navbar
    updateNavbarAuth();
    
    // Attach form handlers
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});