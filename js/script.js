// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            navLinks.classList.remove('active');
        }
    });
});
// Contact Form Handling
const reservationForm = document.getElementById('reservationForm');
const formMessage = document.getElementById('formMessage');

if (reservationForm) {
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        
        // Simple validation
        if (!name || !email || !phone || !date || !time || !guests) {
            formMessage.innerHTML = '<p class="error-message">Please fill in all required fields.</p>';
            return;
        }
        
        // Show success message (in real project, send to email/database)
        formMessage.innerHTML = `
            <p class="success-message">
                ✅ Thank you ${name}! Your reservation for ${guests} guests on ${date} at ${time} has been received.<br>
                We'll send confirmation to ${email} within 30 minutes.
            </p>
        `;
        
        // Clear form
        reservationForm.reset();
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth' });
    });
}