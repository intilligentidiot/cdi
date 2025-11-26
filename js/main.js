// Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    console.log('CAD Drafting India website loaded.');

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Basic validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields.');
                return;
            }

            // Simulate form submission (replace with actual backend call or API)
            console.log('Form Submitted:', { name, email, subject, message });

            // Show success message
            alert(`Thank you, ${name}! Your message has been sent successfully. We will get back to you shortly.`);

            // Reset form
            contactForm.reset();
        });
    }
});
