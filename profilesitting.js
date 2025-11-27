// DOM Elements
const backBtn = document.getElementById('backBtn');
const changePhotoBtn = document.getElementById('changePhotoBtn');
const profilePicture = document.getElementById('profilePicture');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');
const changePasswordBtn = document.getElementById('changePasswordBtn');
const otpSection = document.getElementById('otpSection');
const sendOtpBtn = document.getElementById('sendOtpBtn');
const successMessage = document.getElementById('successMessage');
const messageTitle = document.getElementById('messageTitle');
const messageText = document.getElementById('messageText');
const starsContainer = document.getElementById('starsContainer');

// Error message elements
const nameError = document.getElementById('nameError');
const phoneError = document.getElementById('phoneError');
const countryError = document.getElementById('countryError');
const otpError = document.getElementById('otpError');
const passwordError = document.getElementById('passwordError');
const confirmPasswordError = document.getElementById('confirmPasswordError');

// OTP Inputs
const otpInputs = [
    document.getElementById('otp1'),
    document.getElementById('otp2'),
    document.getElementById('otp3'),
    document.getElementById('otp4'),
    document.getElementById('otp5'),
    document.getElementById('otp6')
];

// Form inputs
const fullNameInput = document.getElementById('fullName');
const phoneInput = document.getElementById('phone');
const countryInput = document.getElementById('country');
const newPasswordInput = document.getElementById('newPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');

// Create stars for galaxy background
function createStars() {
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        const size = Math.random() * 2 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        star.style.animationDelay = Math.random() * 5 + 's';
        
        starsContainer.appendChild(star);
    }
}

// Initialize stars
createStars();

// Change profile picture
changePhotoBtn.addEventListener('click', function() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    
    fileInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                profilePicture.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    
    fileInput.click();
});

// Toggle OTP password change section
changePasswordBtn.addEventListener('click', function() {
    if (otpSection.style.display === 'block') {
        otpSection.style.display = 'none';
        changePasswordBtn.innerHTML = '<i class="fas fa-key"></i> Change Password via OTP';
        clearPasswordErrors();
    } else {
        otpSection.style.display = 'block';
        changePasswordBtn.innerHTML = '<i class="fas fa-times"></i> Cancel Password Change';
    }
});

// OTP input navigation
otpInputs.forEach((input, index) => {
    input.addEventListener('input', function() {
        if (this.value.length === 1 && index < otpInputs.length - 1) {
            otpInputs[index + 1].focus();
        }
    });
    
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Backspace' && this.value.length === 0 && index > 0) {
            otpInputs[index - 1].focus();
        }
    });
});

// Send OTP
sendOtpBtn.addEventListener('click', function() {
    const phone = phoneInput.value;
    
    // Validate phone number
    if (!validatePhone(phone)) {
        phoneError.textContent = 'Please enter a valid phone number';
        phoneError.style.display = 'block';
        return;
    }
    
    // Simulate sending OTP
    messageTitle.textContent = "OTP Sent!";
    messageText.textContent = `OTP has been sent to ${phone}`;
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
});

// Save settings
saveBtn.addEventListener('click', function() {
    const fullName = fullNameInput.value;
    const phone = phoneInput.value;
    const country = countryInput.value;
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Check if OTP section is active and validate password change
    if (otpSection.style.display === 'block') {
        const newPassword = newPasswordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const otp = otpInputs.map(input => input.value).join('');
        
        if (!validatePasswordChange(newPassword, confirmPassword, otp)) {
            return;
        }
        
        // Simulate password change
        messageTitle.textContent = "Password Changed!";
        messageText.textContent = "Your password has been updated successfully";
    } else {
        messageTitle.textContent = "Settings Updated!";
        messageText.textContent = "Your profile information has been saved";
    }
    
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
});

// Cancel button
cancelBtn.addEventListener('click', function() {
    // Reset form to original values
    fullNameInput.value = "Annette Smith";
    phoneInput.value = "+1 (555) 123-4567";
    countryInput.value = "United States";
    
    // Hide OTP section if visible
    otpSection.style.display = 'none';
    changePasswordBtn.innerHTML = '<i class="fas fa-key"></i> Change Password via OTP';
    
    // Clear errors
    clearErrors();
    
    // Show cancellation message
    messageTitle.textContent = "Changes Cancelled";
    messageText.textContent = "Your changes have been reverted";
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
});

// Back button
backBtn.addEventListener('click', function() {
    // In a real app, this would navigate back to the dashboard
    alert("Navigating back to Dashboard...");
});

// Validation functions
function validateForm() {
    let isValid = true;
    clearErrors();
    
    // Validate name
    if (fullNameInput.value.trim() === '') {
        nameError.textContent = 'Name is required';
        nameError.style.display = 'block';
        isValid = false;
    }
    
    // Validate phone
    if (!validatePhone(phoneInput.value)) {
        phoneError.textContent = 'Please enter a valid phone number';
        phoneError.style.display = 'block';
        isValid = false;
    }
    
    // Validate country
    if (countryInput.value.trim() === '') {
        countryError.textContent = 'Country is required';
        countryError.style.display = 'block';
        isValid = false;
    }
    
    return isValid;
}

function validatePhone(phone) {
    // Simple phone validation - in a real app, use a more robust solution
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\(\)\-]/g, ''));
}

function validatePasswordChange(newPassword, confirmPassword, otp) {
    let isValid = true;
    clearPasswordErrors();
    
    // Validate OTP
    if (otp.length !== 6) {
        otpError.textContent = 'Please enter a valid 6-digit OTP';
        otpError.style.display = 'block';
        isValid = false;
    }
    
    // Validate password
    if (newPassword.length < 8) {
        passwordError.textContent = 'Password must be at least 8 characters';
        passwordError.style.display = 'block';
        isValid = false;
    }
    
    // Validate password confirmation
    if (newPassword !== confirmPassword) {
        confirmPasswordError.textContent = 'Passwords do not match';
        confirmPasswordError.style.display = 'block';
        isValid = false;
    }
    
    return isValid;
}

function clearErrors() {
    nameError.style.display = 'none';
    phoneError.style.display = 'none';
    countryError.style.display = 'none';
    clearPasswordErrors();
}

function clearPasswordErrors() {
    otpError.style.display = 'none';
    passwordError.style.display = 'none';
    confirmPasswordError.style.display = 'none';
}