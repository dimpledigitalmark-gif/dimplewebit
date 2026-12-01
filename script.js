const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !phone || !service || !message) {
      alert('Please fill in all fields.');
      return;
    }

    const whatsappMessage = `Hello DIMPLEWEBIT
Name: ${name}
Phone: ${phone}
Service: ${service}
Details: ${message}`;

    window.open(
      `https://wa.me/918302041768?text=${encodeURIComponent(whatsappMessage)}`,
      '_blank'
    );
  });
}