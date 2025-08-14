document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = this.fullName.value.trim();
    const email = this.email.value.trim();
    const subject = this.subject.value.trim();
    const message = this.message.value.trim();
    const formMessage = this.querySelector('.form-message');

    // Simple email regex for validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Clear previous message
    formMessage.textContent = '';
    formMessage.style.color = 'red';

    if (!fullName) {
        formMessage.textContent = 'Please enter your full name.';
        this.fullName.focus();
        return;
    }

    if (!email) {
        formMessage.textContent = 'Please enter your email address.';
        this.email.focus();
        return;
    }

    if (!emailPattern.test(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        this.email.focus();
        return;
    }

    if (!subject) {
        formMessage.textContent = 'Please enter a subject.';
        this.subject.focus();
        return;
    }

    if (!message) {
        formMessage.textContent = 'Please enter your message.';
        this.message.focus();
        return;
    }

    // If all validations pass
    formMessage.style.color = 'green';
    formMessage.textContent = 'Thank you for contacting us! We will get back to you soon.';

    // You can reset the form here if you want
    this.reset();
});
