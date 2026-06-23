/**
 * CHD Limo Rental - Client Side Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initFAQAccordion();
    initBookingValidation();
    initContactFormValidation();
    initScrollToTop();
    initActiveNavHighlight();
    prefillBookingForm();
});

/**
 * 1. Mobile Menu and Sticky Header Logic
 */
function initNavigation() {
    const header = document.getElementById('main-header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Hamburger Toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/**
 * 2. FAQ Accordion Toggle Logic
 */
function initFAQAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const content = trigger.nextElementSibling;
            const isOpen = trigger.getAttribute('aria-expanded') === 'true';

            // Close other open FAQ items first
            triggers.forEach(otherTrigger => {
                if (otherTrigger !== trigger && otherTrigger.getAttribute('aria-expanded') === 'true') {
                    otherTrigger.setAttribute('aria-expanded', 'false');
                    otherTrigger.nextElementSibling.style.maxHeight = null;
                    otherTrigger.nextElementSibling.style.opacity = 0;
                }
            });

            // Toggle current item
            if (isOpen) {
                trigger.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
                content.style.opacity = 0;
            } else {
                trigger.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
                content.style.opacity = 1;
            }
        });
    });
}

/**
 * 3. Booking Form Validation and Success Modal
 */
function initBookingValidation() {
    const form = document.getElementById('limo-booking-form');
    const successModal = document.getElementById('success-modal');
    const successText = document.getElementById('success-modal-text');
    const closeModalBtn = document.getElementById('close-modal-btn');

    // Date constraint (prevent selecting past dates)
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;

        // Reset errors
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => group.classList.remove('invalid'));

        // Name Validation
        const nameInput = document.getElementById('booking-name');
        if (nameInput.value.trim().length < 2) {
            nameInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Phone Validation (simple digit check for standard numbers)
        const phoneInput = document.getElementById('booking-phone');
        const phoneRegex = /^\+?[0-9\s\-]{8,15}$/;
        if (!phoneRegex.test(phoneInput.value.trim())) {
            phoneInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Email Validation
        const emailInput = document.getElementById('booking-email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Pickup Location
        const pickupInput = document.getElementById('booking-pickup');
        if (pickupInput.value.trim().length < 3) {
            pickupInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Dropoff Location
        const dropoffInput = document.getElementById('booking-dropoff');
        if (dropoffInput.value.trim().length < 3) {
            dropoffInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Date Validation
        if (!dateInput.value) {
            dateInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        } else {
            // Check if selected date is in the past
            const selectedDate = new Date(dateInput.value);
            const todayDate = new Date();
            todayDate.setHours(0,0,0,0);
            if (selectedDate < todayDate) {
                dateInput.closest('.form-group').classList.add('invalid');
                isValid = false;
            }
        }

        // Time Validation
        const timeInput = document.getElementById('booking-time');
        if (!timeInput.value) {
            timeInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Vehicle Select
        const vehicleInput = document.getElementById('booking-vehicle');
        if (!vehicleInput.value) {
            vehicleInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Passengers
        const passengersInput = document.getElementById('booking-passengers');
        const passengersVal = parseInt(passengersInput.value);
        if (isNaN(passengersVal) || passengersVal < 1 || passengersVal > 15) {
            passengersInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        if (isValid) {
            // Display customized greeting in Modal
            const clientName = nameInput.value.trim();
            const selectedVehicle = vehicleInput.value;
            const rideDate = dateInput.value;
            
            successText.innerHTML = `Thank you, <strong>${clientName}</strong>! Your luxury reservation request for a <strong>${selectedVehicle}</strong> on <strong>${rideDate}</strong> has been received by our central reservation team. Our concierge desk will contact you via phone or email shortly to confirm pricing, routing details, and chauffeur assignments.`;
            
            // Show Success Modal
            successModal.classList.add('active');
            form.reset();
        }
    });

    // Close success modal
    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
    });

    // Close modal if clicking backdrop
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });

    // Remove inline invalid markers on input typing/changing
    form.querySelectorAll('input, select, textarea').forEach(element => {
        element.addEventListener('input', () => {
            element.closest('.form-group').classList.remove('invalid');
        });
    });
}

/**
 * 4. General Contact Message Form Validation
 */
function initContactFormValidation() {
    const form = document.getElementById('contact-message-form');
    const successModal = document.getElementById('success-modal');
    const successText = document.getElementById('success-modal-text');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => group.classList.remove('invalid'));

        // Name
        const nameInput = document.getElementById('contact-name');
        if (nameInput.value.trim().length < 2) {
            nameInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Email
        const emailInput = document.getElementById('contact-email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // Message Content
        const messageInput = document.getElementById('contact-message');
        if (messageInput.value.trim().length < 10) {
            messageInput.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        if (isValid) {
            const clientName = nameInput.value.trim();
            successText.innerHTML = `Thank you, <strong>${clientName}</strong>! Your inquiry message has been submitted successfully to CHD Limo Rental. A reservation manager or corporate coordinator will respond to your email address within 1 hour.`;
            
            successModal.classList.add('active');
            form.reset();
        }
    });

    // Remove invalid triggers on input
    form.querySelectorAll('input, textarea').forEach(element => {
        element.addEventListener('input', () => {
            element.closest('.form-group').classList.remove('invalid');
        });
    });
}

/**
 * 5. Scroll-To-Top Button Functionality
 */
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scroll-to-top');
    if (!scrollTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * 6. Active Navigation Link Highlighting by Path
 */
function initActiveNavHighlight() {
    const navLinks = document.querySelectorAll('.nav-link');
    const path = window.location.pathname;
    const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (href === page || (page === 'index.html' && href === '#')) {
            link.classList.add('active');
        }
    });
}

/**
 * 7. Prefill Booking Form from URL Parameters
 */
function prefillBookingForm() {
    const vehicleSelect = document.getElementById('booking-vehicle');
    if (!vehicleSelect) return;

    const urlParams = new URLSearchParams(window.location.search);
    const vehicleParam = urlParams.get('vehicle');

    if (vehicleParam) {
        const decodedParam = decodeURIComponent(vehicleParam).toLowerCase().trim();
        
        for (let i = 0; i < vehicleSelect.options.length; i++) {
            const optionValue = vehicleSelect.options[i].value.toLowerCase().trim();
            if (optionValue.includes(decodedParam) || decodedParam.includes(optionValue)) {
                vehicleSelect.selectedIndex = i;
                break;
            }
        }
    }
}
