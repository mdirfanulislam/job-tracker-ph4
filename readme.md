# 💼 Job Application Tracker

A simple and interactive **Job Application Tracker** built with HTML, JavaScript, Tailwind CSS, and DaisyUI.

This project allows users to manage job applications by categorizing them into **All Jobs**, **Interview**, and **Rejected** sections. Users can update the status of a job, remove jobs, and keep track of application statistics.

# 🚀 Live Demo

🔗 **Live Website:** [https://job-tracker-ph4.vercel.app/]

# 📌 Features

* 📋 View all available job applications
* 💼 Track total available jobs
* 🟢 Mark a job as **Interview**
* 🔴 Mark a job as **Rejected**
* 📊 Display total, interview, and rejected job counts
* 🔄 Switch between All, Interview, and Rejected tabs
* 🗑️ Delete jobs from the job list
* 🚫 Disable Interview/Rejected buttons after selecting a status
* 📭 Display a "No jobs available" message when a section is empty
* ⚡ Dynamically create job cards for Interview and Rejected sections

# 🛠️ Technologies Used

* **HTML5** — Structure of the application
* **JavaScript (ES6)** — Application logic and DOM manipulation
* **Tailwind CSS** — Styling and responsive layout
* **DaisyUI** — UI components
* **Font Awesome** — Icons
* **CSS** — Custom styling

The project loads Tailwind CSS, DaisyUI, Font Awesome, and a custom stylesheet through the HTML document.

# 📂 Project Structure

Job-Application-Tracker/
│
├── index.html
├── style/
│   └── style.css
│
├── script/
│   └── alljob.js
│
├── jobs.png
│
└── README.md

# ⚙️ How It Works

# 1. Job Statistics

The dashboard displays three statistics:

* **Total** — Total number of available jobs
* **Interview** — Number of jobs marked for interview
* **Rejected** — Number of rejected jobs

The initial page contains 8 job cards and displays the corresponding statistics.

# 2. Job Categories

The application has three tabs:

All
Interview
Rejected

Clicking a tab displays the corresponding job section.

The tabs use a `data-target` attribute to determine which panel should be displayed.

# 3. Mark a Job as Interview

When the user clicks the **INTERVIEW** button:

1. The selected job is identified.
2. The Interview/Rejected buttons are disabled.
3. The job card is cloned.
4. The status is changed to `INTERVIEW`.
5. The job is added to the `interviews` array.
6. The updated job is displayed in the Interview section.
7. The Interview counter is increased.

interviews.push(job);
showInInterview(job);

# 4. Mark a Job as Rejected

The **REJECTED** button works similarly.

The job is added to the `rejected` array and displayed in the Rejected section.

rejected.push(job);
showInRejected(job);

# 5. Delete a Job

Users can remove jobs using the trash icon.

When a job is deleted:

* The job card is removed from the DOM.
* The total job count is decreased.
* The available job count is updated.
* The "No jobs available" message is displayed when there are no jobs remaining.

The delete functionality is implemented using event listeners and DOM manipulation.

# 🧠 JavaScript Concepts Used

This project was built to practice several important JavaScript concepts:

# DOM Selection

document.querySelectorAll()
document.getElementById()

Used to select buttons, job cards, panels, and counters.

# Event Listeners

element.addEventListener('click', ...)

Used to respond to user interactions.

# Event Object

e.preventDefault();
e.target;

Used to control browser behavior and identify the clicked element.

# Event Delegation

The Interview and Rejected lists use event delegation:

document.getElementById('interviewJobList')
    .addEventListener('click', ...)


This allows dynamically created job cards to respond to events.

# Array Manipulation

Two arrays are used to maintain application state:

let interviews = [];
let rejected = [];

Jobs are added using:

interviews.push(job);
rejected.push(job);

# DOM Manipulation

The project dynamically creates elements:

const li = document.createElement('li');

and inserts job information using:

li.innerHTML = job.content;

# Cloning DOM Elements

The selected job card is cloned using:

const jobClone = parentLi.cloneNode(true);

This allows the original job information to be reused in the Interview or Rejected sections.

# 🎨 UI Design

The interface uses a clean card-based design.

Each job card contains:

* Company name
* Job title
* Location/type/salary
* Application status
* Job description
* Interview button
* Rejected button
* Delete button

The HTML uses Tailwind utility classes for layout, spacing, typography, colors, borders, and shadows.

# ▶️ How to Run Locally

# 1. Clone the repository

git clone [https://github.com/mdirfanulislam/job-tracker-ph4.git]

# 2. Open the project

Navigate to the project folder.

# 3. Run the application

Open `index.html` in your browser.

No backend or database is required.

# 📚 What I Learned

Through this project, I practiced:

* DOM manipulation
* JavaScript event handling
* Event delegation
* Array operations
* Dynamic element creation
* DOM element cloning
* Working with `classList`
* Using `data-*` attributes
* Managing UI state with JavaScript
* Using Tailwind CSS and DaisyUI
* Building an interactive frontend project

# 🔮 Future Improvements

Some possible improvements for the project:

* [ ] Add jobs dynamically through a form
* [ ] Store job data using `localStorage`
* [ ] Add search functionality
* [ ] Add job filtering
* [ ] Add application dates
* [ ] Add job links
* [ ] Add pagination for large job lists
* [ ] Improve mobile responsiveness
* [ ] Add persistent application status
* [ ] Add backend/database support
* [ ] Add authentication for multiple users

# 👨‍💻 Author

**IRFAN**

CSE Student | Aspiring AI-Driven Full-Stack Software Engineer

⭐ If you find this project useful, consider giving the repository a star!