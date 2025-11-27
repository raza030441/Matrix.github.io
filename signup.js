// Create falling stars
function createStars() {
    const container = document.getElementById('starsContainer');
    const starCount = 750;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDuration = `${Math.random() * 8 + 2}s`;
        star.style.animationDelay = `${Math.random() * 5}s`;
        star.style.width = `${Math.random() * 2 + 0.5}px`;
        star.style.height = star.style.width;
        star.style.opacity = Math.random() * 0.8 + 0.2;
        
        container.appendChild(star);
    }
}

// Password strength checker
function checkPasswordStrength(password) {
    const strengthBars = {
        weak: document.querySelector('.weak'),
        medium: document.querySelector('.medium'),
        strong: document.querySelector('.strong')
    };

    // Reset all bars
    Object.values(strengthBars).forEach(bar => bar.classList.remove('active'));

    if (password.length === 0) return;

    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    
    // Number check
    if (/\d/.test(password)) strength++;
    
    // Special character check
    if (/[!@#$%^&*]/.test(password)) strength++;
    
    // Uppercase letter check
    if (/[A-Z]/.test(password)) strength++;
    
    // Lowercase letter check
    if (/[a-z]/.test(password)) strength++;

    // Activate bars based on strength
    if (strength >= 1) strengthBars.weak.classList.add('active');
    if (strength >= 3) strengthBars.medium.classList.add('active');
    if (strength >= 5) strengthBars.strong.classList.add('active');
}

// Field validation functions
function validateFirstName(firstName) {
    const isValid = firstName.length >= 2;
    const inputGroup = document.getElementById('firstName').closest('.input-group');
    const errorMessage = document.getElementById('firstNameError');
    
    if (firstName && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validateLastName(lastName) {
    const isValid = lastName.length >= 2;
    const inputGroup = document.getElementById('lastName').closest('.input-group');
    const errorMessage = document.getElementById('lastNameError');
    
    if (lastName && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validateUsername(username) {
    const isValid = username.length >= 3;
    const inputGroup = document.getElementById('username').closest('.input-group');
    const errorMessage = document.getElementById('usernameError');
    
    if (username && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(email);
    const inputGroup = document.getElementById('email').closest('.input-group');
    const errorMessage = document.getElementById('emailError');
    
    if (email && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validateCountry(country) {
    const isValid = country.length >= 2;
    const inputGroup = document.getElementById('country').closest('.input-group');
    const errorMessage = document.getElementById('countryError');
    
    if (country && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validatePhone(phone) {
    const phoneRegex = /^\d{10,15}$/;
    const isValid = phoneRegex.test(phone.replace(/\D/g, ''));
    const inputGroup = document.getElementById('phone').closest('.input-group');
    const errorMessage = document.getElementById('phoneError');
    
    if (phone && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validatePassword(password) {
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const isValid = passwordRegex.test(password);
    const inputGroup = document.getElementById('password').closest('.input-group');
    const errorMessage = document.getElementById('passwordError');
    
    if (password && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validateConfirmPassword(password, confirmPassword) {
    const isValid = password === confirmPassword;
    const inputGroup = document.getElementById('confirmPassword').closest('.input-group');
    const errorMessage = document.getElementById('confirmPasswordError');
    
    if (confirmPassword && !isValid) {
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorMessage.style.display = 'block';
    } else if (isValid && confirmPassword) {
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorMessage.style.display = 'none';
    } else {
        inputGroup.classList.remove('error', 'success');
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

function validateTerms(termsAccepted) {
    const isValid = termsAccepted;
    const checkboxGroup = document.getElementById('rememberMe').closest('.checkbox-group');
    const errorMessage = document.getElementById('termsError');
    
    if (!isValid) {
        errorMessage.style.display = 'block';
    } else {
        errorMessage.style.display = 'none';
    }
    
    return isValid;
}

// Form validation
function validateForm(formData) {
    const errors = [];

    // First name validation
    if (!validateFirstName(formData.firstName)) {
        errors.push('First name must be at least 2 characters long');
    }

    // Last name validation
    if (!validateLastName(formData.lastName)) {
        errors.push('Last name must be at least 2 characters long');
    }

    // Username validation
    if (!validateUsername(formData.username)) {
        errors.push('Username must be at least 3 characters long');
    }

    // Email validation
    if (!validateEmail(formData.email)) {
        errors.push('Please enter a valid email address');
    }

    // Country validation
    if (!validateCountry(formData.country)) {
        errors.push('Please enter your country name');
    }

    // Phone validation
    if (!validatePhone(formData.phone)) {
        errors.push('Please enter a valid phone number');
    }

    // Password validation
    if (!validatePassword(formData.password)) {
        errors.push('Password does not meet requirements');
    }

    // Confirm password
    if (!validateConfirmPassword(formData.password, formData.confirmPassword)) {
        errors.push('Passwords do not match');
    }

    // Terms acceptance
    if (!validateTerms(formData.termsAccepted)) {
        errors.push('You must accept the terms and conditions');
    }

    return errors;
}

// Show loading overlay
function showLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.style.display = 'flex';
}

// Hide loading overlay
function hideLoading() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    loadingOverlay.style.display = 'none';
}

// Redirect to login page
function redirectToLogin() {
    // Replace 'login.html' with your actual login page filename
    window.location.href = 'login.html';
}

// Simulate form submission
async function submitForm(formData) {
    showLoading();
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Simulate successful registration
    const success = Math.random() > 0.1; // 90% success rate
    
    hideLoading();
    
    if (success) {
        alert('🎉 Account created successfully! Welcome to CryptoX!');
        // Redirect to login page after successful registration
        setTimeout(() => {
            redirectToLogin();
        }, 1000);
    } else {
        alert('❌ Registration failed. Please try again.');
    }
}

// Google Signup handler
function handleGoogleSignup() {
    showLoading();
    
    // Simulate Google OAuth process
    setTimeout(() => {
        hideLoading();
        alert('🔐 Redirecting to Google authentication...');
        // In real implementation, this would redirect to Google OAuth
    }, 2000);
}

// Initialize event listeners
function initializeEventListeners() {
    const signupForm = document.getElementById('signupForm');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const googleSignupBtn = document.getElementById('googleSignupBtn');
    const loginLink = document.getElementById('loginLink');

    // Real-time validation for all fields
    document.getElementById('firstName').addEventListener('input', (e) => {
        validateFirstName(e.target.value);
    });

    document.getElementById('lastName').addEventListener('input', (e) => {
        validateLastName(e.target.value);
    });

    document.getElementById('username').addEventListener('input', (e) => {
        validateUsername(e.target.value);
    });

    document.getElementById('email').addEventListener('input', (e) => {
        validateEmail(e.target.value);
    });

    document.getElementById('country').addEventListener('input', (e) => {
        validateCountry(e.target.value);
    });

    document.getElementById('phone').addEventListener('input', (e) => {
        validatePhone(e.target.value);
    });

    // Password strength real-time checking
    passwordInput.addEventListener('input', (e) => {
        checkPasswordStrength(e.target.value);
        validatePassword(e.target.value);
        // Also validate confirm password when password changes
        validateConfirmPassword(e.target.value, confirmPasswordInput.value);
    });

    confirmPasswordInput.addEventListener('input', (e) => {
        validateConfirmPassword(passwordInput.value, e.target.value);
    });

    document.getElementById('rememberMe').addEventListener('change', (e) => {
        validateTerms(e.target.checked);
    });

    // Form submission
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            username: document.getElementById('username').value,
            email: document.getElementById('email').value,
            country: document.getElementById('country').value,
            phone: document.getElementById('phone').value,
            password: document.getElementById('password').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            termsAccepted: document.getElementById('rememberMe').checked
        };

        const errors = validateForm(formData);
        
        if (errors.length > 0) {
            alert('❌ Please fix the following errors:\n\n' + errors.join('\n'));
            return;
        }

        await submitForm(formData);
    });

    // Google signup
    googleSignupBtn.addEventListener('click', handleGoogleSignup);

    // Login link - redirect to login page
    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        redirectToLogin();
    });

    // Phone number formatting
    document.getElementById('phone').addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            value = value.substring(0, 15);
        }
        e.target.value = value;
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    initializeEventListeners();
    
    console.log('🚀 CryptoX Signup Page Initialized Successfully!');
});