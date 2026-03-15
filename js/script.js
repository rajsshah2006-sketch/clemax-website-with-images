// Form validation function
function validateForm(formType) {
  const form = document.querySelector('form');
  let isValid = true;
  
  // Clear previous error messages
  const errorMessages = document.querySelectorAll('.error');
  errorMessages.forEach(msg => msg.remove());
  
  if (formType === 'contact') {
    const nameInput = form.querySelector('input[type="text"]');
    const emailInput = form.querySelector('input[type="email"]');
    const messageInput = form.querySelector('textarea');
    
    // Validate name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Name is required');
      isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      showError(emailInput, 'Email is required');
      isValid = false;
    } else if (!emailRegex.test(emailInput.value)) {
      showError(emailInput, 'Please enter a valid email');
      isValid = false;
    }
    
    // Validate message
    if (!messageInput.value.trim()) {
      showError(messageInput, 'Message is required');
      isValid = false;
    }
  } else if (formType === 'feedback') {
    const nameInput = form.querySelector('input[type="text"]');
    const messageInput = form.querySelector('textarea');
    
    // Validate name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Name is required');
      isValid = false;
    }
    
    // Validate message
    if (!messageInput.value.trim()) {
      showError(messageInput, 'Feedback message is required');
      isValid = false;
    }
  }
  
  if (isValid) {
    showSuccess(form);
  }
  
  return isValid;
}

function showError(element, message) {
  const errorSpan = document.createElement('span');
  errorSpan.className = 'error';
  errorSpan.textContent = message;
  element.parentNode.insertBefore(errorSpan, element.nextSibling);
}

function showSuccess(form) {
  const successMsg = document.createElement('div');
  successMsg.className = 'success';
  successMsg.textContent = '✓ Form submitted successfully!';
  form.parentNode.insertBefore(successMsg, form.nextSibling);
  
  // Clear form
  setTimeout(() => {
    form.reset();
    successMsg.remove();
  }, 2000);
}

// Attach form validation to forms
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.querySelector('form');
  
  if (contactForm) {
    const formPage = document.title;
    
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (formPage.includes('Contact')) {
        validateForm('contact');
      } else if (formPage.includes('Feedback')) {
        validateForm('feedback');
      }
    });
  }
  
  // Add smooth scroll behavior
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  // Add hover effects to navigation
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(l => l.style.opacity = '0.6');
      this.style.opacity = '1';
    });
  });
});