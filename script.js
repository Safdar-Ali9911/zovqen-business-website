
// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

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


// ==========================================
// 2. ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    let currentSection = "";

    if (window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 50) {
        currentSection = "contact";
    } else {
        sections.forEach(function (section) {
            if (window.scrollY >= section.offsetTop - 150) {
                currentSection = section.id;
            }
        });
    }

    navItems.forEach(function (link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
}

window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

updateActiveNavigation();


// ==========================================
// 3. INQUIRY FORM ELEMENTS
// ==========================================

const contactForm = document.getElementById("contact-form");
const formError = document.getElementById("form-error");
const successMessage = document.getElementById("form-success");

const serviceSelect = document.getElementById("service");
const contactSection = document.getElementById("contact");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const inquiryList = document.getElementById("inquiry-list");
const storageError = document.getElementById("storage-error");

let successTimeout;


// ==========================================
// 4. LOCAL STORAGE
// ==========================================

const STORAGE_KEY = "zovqen_inquiries";

function getInquiries() {
    try {
        const savedInquiries = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(savedInquiries)) {
            throw new Error("Saved inquiries are not a list.");
        }

        return savedInquiries.filter(function (inquiry) {
            return inquiry &&
                typeof inquiry.id === "string" &&
                typeof inquiry.name === "string" &&
                typeof inquiry.email === "string" &&
                typeof inquiry.service === "string" &&
                typeof inquiry.message === "string" &&
                typeof inquiry.createdAt === "string" &&
                (inquiry.status === "Pending" ||
                    inquiry.status === "Completed");
        });
    } catch (error) {
        if (storageError) {
            storageError.textContent =
                "Unable to load saved inquiries from this browser.";
            storageError.hidden = false;
        }
        return [];
    }
}

let inquiries = getInquiries();

function saveInquiries() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(inquiries)
        );
        return true;
    } catch (error) {
        if (storageError) {
            storageError.textContent =
                "Unable to save changes. Check this browser's storage settings and try again.";
            storageError.hidden = false;
        }
        return false;
    }
}


// ==========================================
// 5. DISPLAY INQUIRIES
// ==========================================

function displayInquiries() {

    if (!inquiryList) return;

    inquiryList.replaceChildren();

    if (inquiries.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent = "No inquiries received yet.";

        inquiryList.appendChild(emptyMessage);
        return;
    }

    inquiries.forEach(function (inquiry) {

        const card = document.createElement("div");
        card.className = "inquiry-card";

        // Customer Name
        const heading = document.createElement("h3");
        heading.textContent = inquiry.name;

        // Email
        const email = document.createElement("p");
        email.textContent = "Email: " + inquiry.email;

        // Service
        const service = document.createElement("p");
        service.textContent = "Service: " + inquiry.service;

        // Message
        const message = document.createElement("p");
        message.textContent = "Message: " + inquiry.message;

        // Date
        const date = document.createElement("p");
        date.className = "inquiry-date";
        date.textContent =
            "Date: " + new Date(inquiry.createdAt).toLocaleString();

        // Status
        const statusLabel = document.createElement("label");
        statusLabel.textContent = "Status: ";

        const statusSelect = document.createElement("select");
        statusSelect.className = "inquiry-status";
        statusSelect.dataset.action = "status";
        statusSelect.dataset.id = inquiry.id;
        statusSelect.setAttribute(
            "aria-label",
            "Inquiry status for " + inquiry.name
        );

        ["Pending", "Completed"].forEach(function (status) {
            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            if (inquiry.status === status) {
                option.selected = true;
            }

            statusSelect.appendChild(option);
        });

        statusLabel.appendChild(statusSelect);

        // Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "btn delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = inquiry.id;

        // Add elements to card
        card.append(
            heading,
            email,
            service,
            message,
            date,
            statusLabel,
            deleteButton
        );

        inquiryList.appendChild(card);
    });
}


// ==========================================
// 6. UPDATE STATUS AND DELETE INQUIRIES
// ==========================================

if (inquiryList) {

    inquiryList.addEventListener("change", function (event) {
        const target = event.target;

        if (target instanceof HTMLSelectElement &&
            target.dataset.action === "status") {

            const inquiry = inquiries.find(function (item) {
                return item.id === target.dataset.id;
            });

            if (inquiry) {
                const oldStatus = inquiry.status;

                inquiry.status = target.value;

                if (!saveInquiries()) {
                    inquiry.status = oldStatus;
                    displayInquiries();
                    alert("Unable to save the status.");
                    return;
                }

                displayInquiries();
            }
        }
    });

    inquiryList.addEventListener("click", function (event) {
        const target = event.target;

        if (target instanceof HTMLButtonElement &&
            target.dataset.action === "delete") {

            const inquiryId = target.dataset.id;

            const confirmed = confirm(
                "Are you sure you want to delete this inquiry?"
            );

            if (!confirmed) return;

            const previousInquiries = inquiries;

            inquiries = inquiries.filter(function (item) {
                return item.id !== inquiryId;
            });

            if (!saveInquiries()) {
                inquiries = previousInquiries;
                alert("Unable to delete this inquiry.");
                return;
            }

            displayInquiries();
        }
    });
}


// ==========================================
// 7. FORM VALIDATION AND SUBMISSION
// ==========================================

if (
    contactForm &&
    formError &&
    successMessage &&
    nameInput &&
    emailInput &&
    messageInput &&
    serviceSelect
) {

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

        // Create new inquiry
        const newInquiry = {
            id: window.crypto && crypto.randomUUID
                ? crypto.randomUUID()
                : Date.now().toString() + Math.random().toString(16).slice(2),

            name: name,
            email: email,
            service: serviceSelect.value,
            message: message,
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        // Save inquiry
        inquiries.push(newInquiry);

        if (!saveInquiries()) {
            inquiries.pop();

            formError.textContent =
                "Unable to save your inquiry. Please try again.";

            formError.hidden = false;
            return;
        }

        // Display updated inquiries
        displayInquiries();

        // Show confirmation
        formError.hidden = true;
        successMessage.hidden = false;

        contactForm.reset();

        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        // Hide confirmation after 5 seconds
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


// ==========================================
// 8. SERVICE REQUEST BUTTONS
// ==========================================

document.querySelectorAll(".service-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        if (!serviceSelect || !contactSection) {
            return;
        }

        serviceSelect.value = button.dataset.service;

        contactSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// ==========================================
// 9. LOAD SAVED INQUIRIES ON PAGE OPEN
// ==========================================

displayInquiries();
