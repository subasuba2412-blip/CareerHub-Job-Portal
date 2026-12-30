document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // RECRUITER LOGOUT
    // =================================

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function () {

            localStorage.removeItem("careerHubCurrentUser");

            window.location.href = "login.html";

        });

    }


    // =================================
    // RECRUITER DASHBOARD JOBS
    // =================================

    const jobs = [
        {
            title: "Frontend Developer",
            location: "Chennai",
            type: "Full-time",
            applicants: 12,
            status: "Active"
        },
        {
            title: "Web Developer",
            location: "Remote",
            type: "Remote",
            applicants: 8,
            status: "Active"
        },
        {
            title: "UI/UX Designer",
            location: "Bangalore",
            type: "Full-time",
            applicants: 5,
            status: "Active"
        }
    ];

    const table = document.getElementById("recruiterJobsTable");

    const activeJobs = document.getElementById("activeJobs");
    const totalApplicants = document.getElementById("totalApplicants");
    const totalShortlisted = document.getElementById("totalShortlisted");


    // UPDATE STATISTICS
    if (activeJobs) {
        activeJobs.textContent = jobs.length;
    }

    if (totalApplicants) {
        totalApplicants.textContent =
            jobs.reduce((total, job) => total + job.applicants, 0);
    }

    if (totalShortlisted) {
        totalShortlisted.textContent = 0;
    }


    // DISPLAY JOBS
    if (table) {

        table.innerHTML = "";

        jobs.forEach(job => {

            const row = document.createElement("tr");

            [
                job.title,
                job.location,
                job.type,
                job.applicants
            ].forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });


            const statusCell = document.createElement("td");

            const badge = document.createElement("span");

            badge.className = "status-badge status-shortlisted";

            badge.textContent = job.status;

            statusCell.appendChild(badge);

            row.appendChild(statusCell);

            table.appendChild(row);

        });

    }

});