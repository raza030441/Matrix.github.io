// Create stars background
function createStars() {
    const starsContainer = document.getElementById('starsBackground');
    const starsCount = 750;
    
    for (let i = 0; i < starsCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random properties
        const size = Math.random() * 3;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 5 + 5;
        const delay = Math.random() * 5;
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${posX}vw`;
        star.style.top = `${posY}vh`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

// Toggle password visibility
document.querySelectorAll('.toggle-password').forEach(icon => {
    icon.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const passwordInput = document.getElementById(targetId);
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            this.classList.remove('fa-eye-slash');
            this.classList.add('fa-eye');
        } else {
            passwordInput.type = 'password';
            this.classList.remove('fa-eye');
            this.classList.add('fa-eye-slash');
        }
    });
});

// Check password strength
const newPasswordInput = document.getElementById('newPassword');
const strengthBar = document.getElementById('passwordStrengthBar');
const strengthText = document.getElementById('passwordStrengthText');

newPasswordInput.addEventListener('input', function() {
    const password = this.value;
    let strength = 0;
    
    // Check password requirements
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    // Update requirement indicators
    document.getElementById('reqLength').className = hasLength ? 'valid' : 'invalid';
    document.getElementById('reqLength').innerHTML = hasLength ? '<i class="fas fa-check"></i> At least 8 characters' : '<i class="fas fa-times"></i> At least 8 characters';
    
    document.getElementById('reqUppercase').className = hasUppercase ? 'valid' : 'invalid';
    document.getElementById('reqUppercase').innerHTML = hasUppercase ? '<i class="fas fa-check"></i> One uppercase letter' : '<i class="fas fa-times"></i> One uppercase letter';
    
    document.getElementById('reqLowercase').className = hasLowercase ? 'valid' : 'invalid';
    document.getElementById('reqLowercase').innerHTML = hasLowercase ? '<i class="fas fa-check"></i> One lowercase letter' : '<i class="fas fa-times"></i> One lowercase letter';
    
    document.getElementById('reqNumber').className = hasNumber ? 'valid' : 'invalid';
    document.getElementById('reqNumber').innerHTML = hasNumber ? '<i class="fas fa-check"></i> One number' : '<i class="fas fa-times"></i> One number';
    
    document.getElementById('reqSpecial').className = hasSpecial ? 'valid' : 'invalid';
    document.getElementById('reqSpecial').innerHTML = hasSpecial ? '<i class="fas fa-check"></i> One special character' : '<i class="fas fa-times"></i> One special character';
    
    // Calculate strength
    if (hasLength) strength += 20;
    if (hasUppercase) strength += 20;
    if (hasLowercase) strength += 20;
    if (hasNumber) strength += 20;
    if (hasSpecial) strength += 20;
    
    // Update strength bar
    strengthBar.style.width = strength + '%';
    
    // Update strength text and color
    if (strength === 0) {
        strengthBar.style.backgroundColor = '#ff5252';
        strengthText.textContent = '';
    } else if (strength < 60) {
        strengthBar.style.backgroundColor = '#ff5252';
        strengthText.textContent = 'Weak';
        strengthText.style.color = '#ff5252';
    } else if (strength < 80) {
        strengthBar.style.backgroundColor = '#FFD700';
        strengthText.textContent = 'Medium';
        strengthText.style.color = '#FFD700';
    } else {
        strengthBar.style.backgroundColor = '#4CAF50';
        strengthText.textContent = 'Strong';
        strengthText.style.color = '#4CAF50';
    }
    
    validateForm();
});

// Check password confirmation
const confirmPasswordInput = document.getElementById('confirmPassword');
const matchMessage = document.getElementById('passwordMatchMessage');

confirmPasswordInput.addEventListener('input', function() {
    validateForm();
});

function validateForm() {
    const newPassword = newPasswordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const currentPassword = document.getElementById('currentPassword').value;
    
    // Check if passwords match
    if (newPassword && confirmPassword) {
        if (newPassword === confirmPassword) {
            matchMessage.textContent = 'Passwords match';
            matchMessage.style.color = '#4CAF50';
        } else {
            matchMessage.textContent = 'Passwords do not match';
            matchMessage.style.color = '#ff5252';
        }
    } else {
        matchMessage.textContent = '';
    }
    
    // Enable submit button only if all requirements are met
    const requirementsMet = document.querySelectorAll('.valid').length === 5;
    const passwordsMatch = newPassword === confirmPassword;
    const hasCurrentPassword = currentPassword.length > 0;
    
    document.getElementById('submitButton').disabled = !(requirementsMet && passwordsMatch && hasCurrentPassword);
}

// Form submission
document.getElementById('passwordChangeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show loading animation
    const submitButton = document.getElementById('submitButton');
    const originalText = submitButton.textContent;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        alert('Password successfully updated!');
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Reset form
        document.getElementById('passwordChangeForm').reset();
        strengthBar.style.width = '0';
        strengthText.textContent = '';
        matchMessage.textContent = '';
        
        // Reset requirement indicators
        document.querySelectorAll('.password-requirements li').forEach(li => {
            li.className = 'invalid';
            li.innerHTML = li.innerHTML.replace('fa-check', 'fa-times');
        });
    }, 2000);
});

// Initialize stars animation
document.addEventListener('DOMContentLoaded', function() {
    createStars();
});