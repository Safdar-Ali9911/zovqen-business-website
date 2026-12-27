# ZOVQEN – Digital Solutions

A responsive business website built using HTML, CSS, and JavaScript for a fictional digital solutions company.

## Features

- Responsive website design
- Navigation menu
- JavaScript mobile menu
- Six detailed services, each with a request-information button
- About section
- Inquiry form with service selection, JavaScript validation, and an on-page confirmation
- Admin dashboard with total, pending, and completed inquiry counters
- Searchable and status-filtered inquiry table
- Browser-only inquiry management with local storage, Pending/Completed status updates, and delete controls
- Field-level validation for name, email, phone, service, and message with clear error feedback
- Confirmation dialog before deleting an inquiry
- Success confirmation after a valid inquiry submission
- Testimonials section with three sample reviews
- Responsive layout for desktop, tablet, and mobile
- Modern dark-themed UI

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Font Awesome

## Inquiry Management

Visitors can submit their name, email address, selected service, and message. JavaScript validates the required fields and displays an on-page confirmation after a successful submission.

Submitted inquiries are saved in the current browser's local storage and shown in the Inquiry Management section. Each inquiry can be marked Pending or Completed, or deleted. This is a front-end demonstration: inquiries are not sent to a server or email inbox, and local browser data is not shared across devices.

## Project Structure

Zovqen/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
    ├── desktop.png
    ├── mobile.png
    ├── week-1.png
    ├── week-2.png
    ├── week-3.png
    ├── week-4.png
    ├── week-5.png
    ├── week-5-mobile.png
    ├── admin-dashboard.png
    └── admin-dashboard-mobile.png

## Week 1 – Initial Website

**Objective:** Create the first version of a professional business website.

- Chose a fictional digital solutions company, ZOVQEN.
- Built Home, About, Services, and Contact sections with a navigation bar and footer.
- Organized the project into separate HTML, CSS, and JavaScript files.
- Added responsive styling and an interactive mobile navigation menu.

![Week 1 screenshot showing the homepage and navigation](screenshots/week-1.png)

## Week 2 – Responsive Website Improvements

**Objective:** Improve usability and presentation on desktop and mobile.

- Made the navigation work across the page and added a JavaScript-powered mobile menu.
- Added a customer inquiry form with required-field and email validation.
- Added three sample testimonials.
- Refined responsive layouts and checked the site at desktop, tablet, and mobile sizes.

![Week 2 screenshot showing testimonials and the inquiry form](screenshots/week-2.png)

## Week 3 – Service Details and Inquiry Flow

**Objective:** Help visitors explore services and send a relevant inquiry.

- Added detailed descriptions for six digital services.
- Added a request-information button to each service; each button selects that service in the inquiry form.
- Added service selection, JavaScript form validation, and an on-page submission confirmation.
- Kept the form and service layout usable on desktop and mobile.

![Week 3 screenshot showing the detailed service cards](screenshots/week-3.png)

## Week 4 – Inquiry Management

**Objective:** Let visitors submit inquiries and manage sample submissions through an admin dashboard.

- Collected customer name, email, selected service, and message, validating every required field.
- Saved submissions in browser local storage and displayed them in an organized management table.
- Added total, pending, and completed inquiry counters.
- Added status filters and search across customer details, service, and message text.
- Added Pending/Completed status controls and a delete option for each inquiry.
- Added sample inquiries for initial dashboard demonstration and kept all changes in local storage.
- Kept the dashboard responsive on desktop and mobile. No server or email integration is used.

![Week 4 screenshot showing the inquiry management dashboard](screenshots/week-4.png)

Additional responsive screenshots of the completed admin dashboard are available in [`screenshots/admin-dashboard.png`](screenshots/admin-dashboard.png) and [`screenshots/admin-dashboard-mobile.png`](screenshots/admin-dashboard-mobile.png).

## Week 5 – Admin Dashboard for Inquiry Management

**Objective:** Create a front-end admin dashboard for reviewing and managing customer inquiries.

- Added summary cards showing the total, pending, and completed inquiry counts.
- Replaced the card-only inquiry view with an organized, responsive dashboard table.
- Added search across customer names, email addresses, services, and inquiry messages.
- Added filters for All, Pending, and Completed inquiries.
- Added status dropdowns so each inquiry can be marked as Pending or Completed.
- Added a delete option for removing individual inquiries.
- Added sample customer inquiries to demonstrate the dashboard for a new visitor.
- Saved the initial sample data, status updates, new submissions, and deleted inquiries in browser local storage.
- Updated the dashboard styling for desktop and mobile layouts and preserved existing website features.
- Verified the table, counters, search, filters, status updates, and responsive screenshots in the browser.

![Week 5 admin dashboard screenshot](screenshots/week-5.png)

![Week 5 mobile admin dashboard screenshot](screenshots/week-5-mobile.png)

## Week 6 – Form Validation and User Experience

**Objective:** Improve the reliability of the inquiry form and dashboard.

- Added validation for full name, email address, phone number, service selection, and message.
- Added clear field-level error messages and highlighted invalid inputs.
- Prevented empty or incomplete inquiries from being submitted.
- Added a valid phone-number check supporting international formatting and 7 to 15 digits.
- Added a visible success message after an inquiry is saved successfully.
- Added an accessible confirmation dialog before an inquiry is deleted.
- Preserved inquiry data and status updates in browser local storage.
- Reviewed layouts at desktop, tablet, and mobile screen sizes.

![Week 6 desktop validation screenshot](screenshots/week-6.png)

![Week 6 mobile validation screenshot](screenshots/week-6-mobile.png)

## Screenshots

Week-specific screenshots are shown under each project week above. Additional [desktop](screenshots/desktop.png) and [mobile](screenshots/mobile.png) overview screenshots are in the [`screenshots/`](screenshots/) folder.

## GitHub Repository

[View Project on GitHub](https://github.com/Safdar-Ali9911/zovqen-business-website)