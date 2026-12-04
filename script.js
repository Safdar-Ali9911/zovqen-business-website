const menuButton = document.getElementById("menu-btn");
const navLinks = document.getElementById("primary-navigation");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let currentSection = "";

    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50) {
        currentSection = "contact";
    } else {
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 150) {
                currentSection = section.id;
            }
        });
    }

    navItems.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });
}

window.addEventListener("scroll", updateActiveNavigation, { passive: true });
updateActiveNavigation();

const contactForm = document.getElementById("contact-form");
const formError = document.getElementById("form-error");
const successMessage = document.getElementById("form-success");
const serviceSelect = document.getElementById("service");
const contactSection = document.getElementById("contact");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
let successTimeout;

if (contactForm && formError && successMessage && nameInput && emailInput && messageInput && serviceSelect) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        window.clearTimeout(successTimeout);
        successMessage.hidden = true;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();
        emailInput.value = email;
        let invalidField = null;
        let errorText = "";

        if (!name) {
            invalidField = nameInput;
            errorText = "Please enter your name.";
        } else if (!email || !emailInput.checkValidity()) {
            invalidField = emailInput;
            errorText = "Please enter a valid email address.";
        } else if (!serviceSelect.value) {
            invalidField = serviceSelect;
            errorText = "Please select a service.";
        } else if (!message) {
            invalidField = messageInput;
            errorText = "Please enter a message.";
        }

        if (invalidField) {
            formError.textContent = errorText;
            formError.hidden = false;
            invalidField.focus();
            return;
        }

        formError.hidden = true;
        successMessage.hidden = false;
        contactForm.reset();
        successMessage.scrollIntoView({ behavior: "smooth", block: "center" });

        successTimeout = window.setTimeout(function () {
            successMessage.hidden = true;
        }, 5000);
    });

    contactForm.addEventListener("input", function () {
        formError.hidden = true;
    });

    contactForm.addEventListener("change", function () {
        formError.hidden = true;
    });
}

document.querySelectorAll(".service-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        if (!serviceSelect || !contactSection) {
            return;
        }

        serviceSelect.value = button.dataset.service;
        contactSection.scrollIntoView({ behavior: "smooth" });
    });
});
