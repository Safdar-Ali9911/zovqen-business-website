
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


const contactForm = document.getElementById("contact-form");
const formError = document.getElementById("form-error");
const successMessage = document.getElementById("form-success");

const serviceSelect = document.getElementById("service");
const contactSection = document.getElementById("contact");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

const inquiryList = document.getElementById("inquiry-list");
const storageError = document.getElementById("storage-error");
const inquirySearch = document.getElementById("inquiry-search");
const totalCount = document.getElementById("total-count");
const pendingCount = document.getElementById("pending-count");
const completedCount = document.getElementById("completed-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const deleteDialog = document.getElementById("delete-dialog");
const cancelDeleteButton = document.getElementById("cancel-delete");
const confirmDeleteButton = document.getElementById("confirm-delete");

let successTimeout;
let activeStatusFilter = "All";
let searchTerm = "";
let pendingDeleteId = null;


const STORAGE_KEY = "zovqen_inquiries";

function getInquiries() {
    try {
        const savedValue = localStorage.getItem(STORAGE_KEY);

        if (savedValue === null) {
            return [
                {
                    id: "sample-1",
                    name: "Ali Khan",
                    email: "ali@example.com",
                    phone: "+92 300 1234567",
                    service: "Web Development",
                    message: "I need a modern website for my retail business.",
                    status: "Pending",
                    createdAt: "2026-12-18T10:30:00.000Z"
                },
                {
                    id: "sample-2",
                    name: "Sara Ahmed",
                    email: "sara@example.com",
                    phone: "+92 301 7654321",
                    service: "UI/UX Design",
                    message: "Looking for a professional interface design for a startup.",
                    status: "Completed",
                    createdAt: "2026-12-17T14:15:00.000Z"
                },
                {
                    id: "sample-3",
                    name: "Usman Malik",
                    email: "usman@example.com",
                    phone: "+92 333 4567890",
                    service: "E-Commerce Solutions",
                    message: "Please help me build an online store for my shop.",
                    status: "Pending",
                    createdAt: "2026-12-16T09:45:00.000Z"
                }
            ];
        }

        const savedInquiries = JSON.parse(savedValue);

        if (!Array.isArray(savedInquiries)) {
            throw new Error("Saved inquiries are not a list.");
        }

        return savedInquiries.filter(function (inquiry) {
            return inquiry &&
                typeof inquiry.id === "string" &&
                typeof inquiry.name === "string" &&
                typeof inquiry.email === "string" &&
                (typeof inquiry.phone === "undefined" ||
                    typeof inquiry.phone === "string") &&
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

if (localStorage.getItem(STORAGE_KEY) === null) {
    saveInquiries();
}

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


function displayInquiries() {

    if (!inquiryList) return;

    inquiryList.replaceChildren();

    if (totalCount) totalCount.textContent = String(inquiries.length);
    if (pendingCount) {
        pendingCount.textContent = String(
            inquiries.filter(function (inquiry) {
                return inquiry.status === "Pending";
            }).length
        );
    }
    if (completedCount) {
        completedCount.textContent = String(
            inquiries.filter(function (inquiry) {
                return inquiry.status === "Completed";
            }).length
        );
    }

    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filteredInquiries = inquiries.filter(function (inquiry) {
        const matchesStatus =
            activeStatusFilter === "All" ||
            inquiry.status === activeStatusFilter;

        const searchableText = [
            inquiry.name,
            inquiry.email,
            inquiry.phone || "",
            inquiry.service,
            inquiry.message
        ].join(" ").toLowerCase();

        return matchesStatus &&
            (!normalizedSearch ||
                searchableText.includes(normalizedSearch));
    });

    if (filteredInquiries.length === 0) {
        const emptyMessage = document.createElement("p");

        emptyMessage.className = "empty-message";
        emptyMessage.textContent =
            inquiries.length === 0
                ? "No inquiries received yet."
                : "No inquiries match your search or filter.";

        inquiryList.appendChild(emptyMessage);
        return;
    }

    const table = document.createElement("table");
    table.className = "inquiry-table";

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    ["Customer", "Service", "Message", "Date", "Status", "Action"].forEach(function (headingText) {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = headingText;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    filteredInquiries.forEach(function (inquiry) {
        const row = document.createElement("tr");

        const customerCell = document.createElement("td");
        const customerName = document.createElement("strong");
        customerName.className = "customer-name";
        customerName.textContent = inquiry.name;
        const customerEmail = document.createElement("span");
        customerEmail.className = "customer-email";
        customerEmail.textContent = inquiry.email;
        const customerPhone = document.createElement("span");
        customerPhone.className = "customer-email";
        customerPhone.textContent = inquiry.phone || "Phone not provided";
        customerCell.append(customerName, customerEmail, customerPhone);

        const serviceCell = document.createElement("td");
        serviceCell.textContent = inquiry.service;

        const messageCell = document.createElement("td");
        messageCell.className = "message-cell";
        messageCell.textContent = inquiry.message;

        const dateCell = document.createElement("td");
        dateCell.className = "table-date";
        dateCell.textContent = new Date(inquiry.createdAt).toLocaleDateString(
            undefined,
            { year: "numeric", month: "short", day: "numeric" }
        );

        const statusCell = document.createElement("td");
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
            option.selected = inquiry.status === status;
            statusSelect.appendChild(option);
        });

        statusSelect.classList.toggle(
            "completed-status",
            inquiry.status === "Completed"
        );
        statusCell.appendChild(statusSelect);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "table-delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = inquiry.id;
        deleteButton.setAttribute(
            "aria-label",
            "Delete inquiry from " + inquiry.name
        );
        actionCell.appendChild(deleteButton);

        row.append(
            customerCell,
            serviceCell,
            messageCell,
            dateCell,
            statusCell,
            actionCell
        );
        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    inquiryList.appendChild(table);
}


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
            pendingDeleteId = target.dataset.id;
            if (deleteDialog) {
                deleteDialog.hidden = false;
                if (cancelDeleteButton) cancelDeleteButton.focus();
            }
        }
    });
}

function closeDeleteDialog() {
    pendingDeleteId = null;
    if (deleteDialog) deleteDialog.hidden = true;
}

if (cancelDeleteButton) {
    cancelDeleteButton.addEventListener("click", closeDeleteDialog);
}

if (deleteDialog) {
    deleteDialog.addEventListener("click", function (event) {
        if (event.target === deleteDialog) closeDeleteDialog();
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && deleteDialog && !deleteDialog.hidden) {
        closeDeleteDialog();
    }
});

if (confirmDeleteButton) {
    confirmDeleteButton.addEventListener("click", function () {
        if (!pendingDeleteId) return;

        const previousInquiries = inquiries;
        inquiries = inquiries.filter(function (item) {
            return item.id !== pendingDeleteId;
        });

        if (!saveInquiries()) {
            inquiries = previousInquiries;
            storageError.textContent =
                "Unable to delete this inquiry. Please try again.";
            storageError.hidden = false;
        } else {
            if (storageError) storageError.hidden = true;
            displayInquiries();
        }

        closeDeleteDialog();
    });
}

if (inquirySearch) {
    inquirySearch.addEventListener("input", function () {
        searchTerm = inquirySearch.value;
        displayInquiries();
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        activeStatusFilter = button.dataset.filter || "All";

        filterButtons.forEach(function (filterButton) {
            filterButton.classList.toggle(
                "active",
                filterButton === button
            );
        });

        displayInquiries();
    });
});


if (
    contactForm &&
    formError &&
    successMessage &&
    nameInput &&
    emailInput &&
    phoneInput &&
    messageInput &&
    serviceSelect
) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        window.clearTimeout(successTimeout);
        successMessage.hidden = true;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const message = messageInput.value.trim();

        emailInput.value = email;
        phoneInput.value = phone;

        const fields = [
            { input: nameInput, errorId: "name-error" },
            { input: emailInput, errorId: "email-error" },
            { input: phoneInput, errorId: "phone-error" },
            { input: serviceSelect, errorId: "service-error" },
            { input: messageInput, errorId: "message-error" }
        ];

        fields.forEach(function (field) {
            field.input.classList.remove("invalid");
            field.input.setAttribute("aria-invalid", "false");
            const errorElement = document.getElementById(field.errorId);
            if (errorElement) errorElement.textContent = "";
        });

        let invalidField = null;
        const phoneDigits = phone.replace(/\D/g, "");
        const phoneIsValid =
            /^[+]?[\d\s().-]+$/.test(phone) &&
            phoneDigits.length >= 7 &&
            phoneDigits.length <= 15;

        if (!name) {
            invalidField = nameInput;
            document.getElementById("name-error").textContent =
                "Please enter your full name.";
        } else if (name.length < 2) {
            invalidField = nameInput;
            document.getElementById("name-error").textContent =
                "Name must contain at least 2 characters.";
        } else if (!email) {
            invalidField = emailInput;
            document.getElementById("email-error").textContent =
                "Please enter your email address.";
        } else if (!emailInput.checkValidity()) {
            invalidField = emailInput;
            document.getElementById("email-error").textContent =
                "Please enter a valid email address.";
        } else if (!phone) {
            invalidField = phoneInput;
            document.getElementById("phone-error").textContent =
                "Please enter your phone number.";
        } else if (!phoneIsValid) {
            invalidField = phoneInput;
            document.getElementById("phone-error").textContent =
                "Enter a valid phone number with 7 to 15 digits.";
        } else if (!serviceSelect.value) {
            invalidField = serviceSelect;
            document.getElementById("service-error").textContent =
                "Please select a service.";
        } else if (!message) {
            invalidField = messageInput;
            document.getElementById("message-error").textContent =
                "Please enter a message.";
        } else if (message.length < 10) {
            invalidField = messageInput;
            document.getElementById("message-error").textContent =
                "Message must contain at least 10 characters.";
        }

        if (invalidField) {
            invalidField.classList.add("invalid");
            invalidField.setAttribute("aria-invalid", "true");
            formError.textContent =
                "Please correct the highlighted fields before submitting.";
            formError.hidden = false;
            invalidField.focus();
            return;
        }

        const newInquiry = {
            id: window.crypto && crypto.randomUUID
                ? crypto.randomUUID()
                : Date.now().toString() + Math.random().toString(16).slice(2),

            name: name,
            email: email,
            phone: phone,
            service: serviceSelect.value,
            message: message,
            status: "Pending",
            createdAt: new Date().toISOString()
        };

        inquiries.push(newInquiry);

        if (!saveInquiries()) {
            inquiries.pop();

            formError.textContent =
                "Unable to save your inquiry. Please try again.";

            formError.hidden = false;
            return;
        }

        displayInquiries();

        formError.hidden = true;
        successMessage.hidden = false;

        contactForm.reset();
        [nameInput, emailInput, phoneInput, serviceSelect, messageInput].forEach(function (input) {
            input.classList.remove("invalid");
            input.setAttribute("aria-invalid", "false");
        });
        ["name-error", "email-error", "phone-error", "service-error", "message-error"].forEach(function (id) {
            const errorElement = document.getElementById(id);
            if (errorElement) errorElement.textContent = "";
        });

        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        successTimeout = window.setTimeout(function () {
            successMessage.hidden = true;
        }, 5000);
    });

    contactForm.addEventListener("input", function (event) {
        formError.hidden = true;
        if (event.target && event.target.id) {
            event.target.classList.remove("invalid");
            event.target.setAttribute("aria-invalid", "false");
            const errorElement = document.getElementById(event.target.id + "-error");
            if (errorElement) errorElement.textContent = "";
        }
    });

    contactForm.addEventListener("change", function (event) {
        formError.hidden = true;
        if (event.target && event.target.id) {
            event.target.classList.remove("invalid");
            event.target.setAttribute("aria-invalid", "false");
            const errorElement = document.getElementById(event.target.id + "-error");
            if (errorElement) errorElement.textContent = "";
        }
    });
}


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


displayInquiries();
