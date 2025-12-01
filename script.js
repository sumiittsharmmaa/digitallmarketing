// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Workshop Form Submission
const workshopForm = document.getElementById('workshop-registration-form');

if (workshopForm) {
    workshopForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const experience = document.getElementById('experience').value;
        const goals = document.getElementById('goals').value;
        const newsletter = document.getElementById('newsletter').checked;
        
        // In a real implementation, you would send this data to a server
        console.log('Workshop Registration:', { fullname, email, phone, experience, goals, newsletter });
        
        // Show success message
        alert(`Thank you, ${fullname}! Your registration for the Digital Marketing Workshop has been received. We've sent a confirmation email to ${email}.`);
        
        // Reset form
        workshopForm.reset();
    });
}