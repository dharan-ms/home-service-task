const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");
const revealElements = document.querySelectorAll(".reveal");

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close mobile menu when clicking any nav link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// Form validation
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const message = document.getElementById("message");

  let isValid = true;

  clearError(name);
  clearError(email);
  clearError(phone);
  clearError(message);
  successMessage.textContent = "";

  if (name.value.trim() === "") {
    setError(name, "Name is required");
    isValid = false;
  }

  if (email.value.trim() === "") {
    setError(email, "Email is required");
    isValid = false;
  } else if (!isValidEmail(email.value.trim())) {
    setError(email, "Enter a valid email");
    isValid = false;
  }

  if (phone.value.trim() === "") {
    setError(phone, "Phone is required");
    isValid = false;
  } else if (!isValidPhone(phone.value.trim())) {
    setError(phone, "Enter a valid phone number");
    isValid = false;
  }

  if (message.value.trim() === "") {
    setError(message, "Message is required");
    isValid = false;
  }

  if (isValid) {
    successMessage.textContent =
      "Thank you! Your request has been sent successfully.";
    contactForm.reset();
  }
});

function setError(input, message) {
  const formGroup = input.parentElement;
  const errorElement = formGroup.querySelector(".error");
  errorElement.textContent = message;
}

function clearError(input) {
  const formGroup = input.parentElement;
  const errorElement = formGroup.querySelector(".error");
  errorElement.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  return /^[0-9+\-\s()]{7,20}$/.test(phone);
}

// Reveal on scroll
function revealOnScroll() {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);