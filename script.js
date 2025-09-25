document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Smooth scroll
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

                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // Dynamic greeting
    function updateGreeting() {
        const hour = new Date().getHours();
        const greetingElement = document.getElementById('greeting');
        let greeting;
        if (hour < 12) greeting = 'Good Morning!';
        else if (hour < 18) greeting = 'Good Afternoon!';
        else greeting = 'Good Evening!';
        greetingElement.textContent = greeting;
    }
    updateGreeting();

    // Color change button with class toggling
    document.getElementById("color-change-btn").addEventListener("click", function () {
        const body = document.body;
        body.classList.remove("text-white", "text-black", "text-lightblue");

        if (!body.dataset.color || body.dataset.color === "lightblue") {
            body.dataset.color = "white";
            body.classList.add("text-white");
        } else if (body.dataset.color === "white") {
            body.dataset.color = "black";
            body.classList.add("text-black");
        } else {
            body.dataset.color = "lightblue";
            body.classList.add("text-lightblue");
        }
    });

    // Animate skill bars on scroll
    function animateSkillBars() {
        const skillLevels = document.querySelectorAll('.skill-level');
        skillLevels.forEach(skill => {
            const level = skill.getAttribute('data-level');
            skill.style.width = level;
        });
    }

    // Timeline animation
    function animateTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach(item => {
            const position = item.getBoundingClientRect();
            if (position.top < window.innerHeight - 100) {
                item.classList.add('visible');
            }
        });
    }

    animateSkillBars();
    animateTimeline();
    window.addEventListener('scroll', animateTimeline);

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    const savedTheme = localStorage.getItem('theme') || 
                       (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const toast = document.getElementById('toast');

    function showToast(message, isSuccess = true) {
        toast.textContent = message;
        toast.className = isSuccess ? 'toast success' : 'toast error';
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function validateEmail(email) {
        const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
        return re.test(email);
    }

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        nameError.style.display = 'none';
        emailError.style.display = 'none';
        messageError.style.display = 'none';

        if (!nameInput.value.trim()) {
            nameError.style.display = 'block';
            isValid = false;
        }
        if (!validateEmail(emailInput.value)) {
            emailError.style.display = 'block';
            isValid = false;
        }
        if (!messageInput.value.trim()) {
            messageError.style.display = 'block';
            isValid = false;
        }

        if (isValid) {
            showToast('Message sent successfully!', true);
            contactForm.reset();
        } else {
            showToast('Please fix the errors in the form.', false);
        }
    });
});
