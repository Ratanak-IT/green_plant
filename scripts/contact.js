// ===================================
// CONTACT PAGE FUNCTIONALITY
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const successModal = document.getElementById('successModal');
    const closeSuccess = document.getElementById('closeSuccess');

    // ===================================
    // FORM VALIDATION
    // ===================================
    const validationRules = {
        name: {
            required: true,
            minLength: 2,
            pattern: /^[a-zA-Z\s]+$/,
            message: 'Please enter a valid name (letters only, minimum 2 characters)'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            required: false,
            pattern: /^[0-9+\-\s()]+$/,
            message: 'Please enter a valid phone number'
        },
        interest: {
            required: true,
            message: 'Please select your area of interest'
        },
        message: {
            required: true,
            minLength: 10,
            message: 'Please enter a message (minimum 10 characters)'
        }
    };

    // ===================================
    // REAL-TIME VALIDATION
    // ===================================
    function validateField(field) {
        const fieldName = field.name;
        const fieldValue = field.value.trim();
        const rules = validationRules[fieldName];
        
        if (!rules) return true;

        const errorElement = document.getElementById(`${fieldName}Error`);
        let isValid = true;
        let errorMessage = '';

        // Check required
        if (rules.required && !fieldValue) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        // Check minimum length
        else if (rules.minLength && fieldValue.length < rules.minLength) {
            isValid = false;
            errorMessage = `Minimum ${rules.minLength} characters required`;
        }
        // Check pattern
        else if (rules.pattern && !rules.pattern.test(fieldValue)) {
            isValid = false;
            errorMessage = rules.message;
        }

        // Update UI
        if (isValid) {
            field.classList.remove('error');
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.classList.remove('show');
            }
        } else {
            field.classList.add('error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
                errorElement.classList.add('show');
            }
        }

        return isValid;
    }

    // Add real-time validation to form fields
    const formFields = contactForm.querySelectorAll('input, select, textarea');
    formFields.forEach(field => {
        // Validate on blur
        field.addEventListener('blur', () => {
            validateField(field);
        });

        // Remove error on input
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) {
                validateField(field);
            }
        });
    });

    // ===================================
    // FORM SUBMISSION
    // ===================================
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        let isFormValid = true;
        formFields.forEach(field => {
            if (field.name && validationRules[field.name]) {
                if (!validateField(field)) {
                    isFormValid = false;
                }
            }
        });

        if (!isFormValid) {
            // Scroll to first error
            const firstError = contactForm.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            interest: document.getElementById('interest').value,
            message: document.getElementById('message').value,
            newsletter: document.getElementById('newsletter').checked
        };

        // Simulate form submission
        submitForm(formData);
    });

    function submitForm(data) {
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;

            // Show success modal
            openModal('successModal');

            // Reset form
            contactForm.reset();

            // Remove any error states
            formFields.forEach(field => {
                field.classList.remove('error');
                const errorElement = document.getElementById(`${field.name}Error`);
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            });

            // Log form data (in real app, this would be sent to server)
            console.log('Form submitted:', data);

            // If newsletter checked, show additional message
            if (data.newsletter) {
                console.log('User subscribed to newsletter');
            }
        }, 1500);
    }

    // Close success modal
    if (closeSuccess) {
        closeSuccess.addEventListener('click', () => {
            closeModal('successModal');
        });
    }

    // ===================================
    // CHARACTER COUNTER FOR MESSAGE
    // ===================================
    const messageField = document.getElementById('message');
    if (messageField) {
        const charCounter = document.createElement('div');
        charCounter.style.textAlign = 'right';
        charCounter.style.fontSize = '0.85rem';
        charCounter.style.color = 'var(--text-lighter)';
        charCounter.style.marginTop = '0.3rem';
        messageField.parentElement.appendChild(charCounter);

        function updateCharCounter() {
            const length = messageField.value.length;
            charCounter.textContent = `${length} characters`;
            
            if (length >= 10) {
                charCounter.style.color = 'var(--primary-color)';
            } else {
                charCounter.style.color = 'var(--text-lighter)';
            }
        }

        messageField.addEventListener('input', updateCharCounter);
        updateCharCounter();
    }

    // ===================================
    // AUTO-FILL FROM URL PARAMETERS (Optional)
    // ===================================
    const urlParams = new URLSearchParams(window.location.search);
    const interestParam = urlParams.get('interest');
    if (interestParam) {
        const interestField = document.getElementById('interest');
        if (interestField) {
            interestField.value = interestParam;
        }
    }

    // Scroll to form if #volunteer anchor
    if (window.location.hash === '#volunteer') {
        setTimeout(() => {
            contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 500);
    }
});
