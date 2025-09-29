// Contact Form JavaScript Validation
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.submit-btn');
    const successMessage = document.getElementById('successMessage');
    
    // Form fields
    const fields = {
        fullName: document.getElementById('fullName'),
        email: document.getElementById('email'),
        subject: document.getElementById('subject'),
        message: document.getElementById('message')
    };
    
    // Error message elements
    const errorElements = {
        fullName: document.getElementById('fullNameError'),
        email: document.getElementById('emailError'),
        subject: document.getElementById('subjectError'),
        message: document.getElementById('messageError')
    };
    
    // Validation rules
    const validators = {
        fullName: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'Please enter a valid full name (letters and spaces only, minimum 2 characters)'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        subject: {
            required: true,
            minLength: 3,
            message: 'Subject must be at least 3 characters long'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'Message must be at least 10 characters long'
        }
    };
    
    // Validate individual field
    function validateField(fieldName, showError = true) {
        const field = fields[fieldName];
        const validator = validators[fieldName];
        const errorElement = errorElements[fieldName];
        const formGroup = field.closest('.form-group');
        
        let isValid = true;
        let errorMessage = '';
        
        // Check if field is required and empty
        if (validator.required && !field.value.trim()) {
            isValid = false;
            errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1).replace(/([A-Z])/g, ' $1')} is required`;
        }
        // Check minimum length
        else if (validator.minLength && field.value.trim().length < validator.minLength) {
            isValid = false;
            errorMessage = validator.message;
        }
        // Check pattern
        else if (validator.pattern && !validator.pattern.test(field.value.trim())) {
            isValid = false;
            errorMessage = validator.message;
        }
        
        // Show/hide error message
        if (showError) {
            if (!isValid) {
                errorElement.textContent = errorMessage;
                errorElement.classList.add('show');
                formGroup.classList.add('error');
            } else {
                errorElement.textContent = '';
                errorElement.classList.remove('show');
                formGroup.classList.remove('error');
            }
        }
        
        return isValid;
    }
    
    // Validate entire form
    function validateForm() {
        let isFormValid = true;
        
        Object.keys(fields).forEach(fieldName => {
            if (!validateField(fieldName)) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    }
    
    // Real-time validation on input
    Object.keys(fields).forEach(fieldName => {
        const field = fields[fieldName];
        
        // Validate on blur (when user leaves the field)
        field.addEventListener('blur', function() {
            validateField(fieldName);
        });
        
        // Clear error on input (when user starts typing)
        field.addEventListener('input', function() {
            const formGroup = field.closest('.form-group');
            const errorElement = errorElements[fieldName];
            
            if (formGroup.classList.contains('error')) {
                // Re-validate after a short delay to provide immediate feedback
                setTimeout(() => {
                    validateField(fieldName);
                }, 300);
            }
        });
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate entire form
        if (!validateForm()) {
            // Focus on first invalid field
            const firstErrorField = form.querySelector('.form-group.error input, .form-group.error textarea');
            if (firstErrorField) {
                firstErrorField.focus();
            }
            return;
        }
        
        // Show loading state
        submitBtn.classList.add('loading');
        
        // Simulate form submission (replace with actual submission logic)
        setTimeout(() => {
            // Hide loading state
            submitBtn.classList.remove('loading');
            
            // Show success message
            successMessage.classList.add('show');
            
            // Reset form after showing success
            setTimeout(() => {
                form.reset();
                successMessage.classList.remove('show');
                
                // Clear any remaining error states
                Object.keys(fields).forEach(fieldName => {
                    const formGroup = fields[fieldName].closest('.form-group');
                    const errorElement = errorElements[fieldName];
                    formGroup.classList.remove('error');
                    errorElement.classList.remove('show');
                });
            }, 3000);
            
        }, 2000);
    });
    
    // Add smooth animations on page load
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Enhanced accessibility: Add keyboard navigation
    form.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
            const formElements = Array.from(form.querySelectorAll('input, textarea, button'));
            const currentIndex = formElements.indexOf(e.target);
            const nextElement = formElements[currentIndex + 1];
            
            if (nextElement && nextElement.tagName !== 'BUTTON') {
                nextElement.focus();
            } else if (nextElement && nextElement.tagName === 'BUTTON') {
                form.dispatchEvent(new Event('submit'));
            }
        }
    });
});