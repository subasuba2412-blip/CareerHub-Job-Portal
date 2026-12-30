document.addEventListener("DOMContentLoaded", function () {

    const keywordInput = document.getElementById("keyword");
    const locationInput = document.getElementById("location");
    const jobTypeSelect = document.getElementById("jobType");
    const filterBtn = document.getElementById("filterBtn");
    const jobsGrid = document.getElementById("jobsGrid");
    const noResults = document.getElementById("noResults");

    // SAFE LOCAL STORAGE READER
    function getStorageData(key) {
        try {
            return JSON.parse(localStorage.getItem(key) || "[]");
        } catch (error) {
            return [];
        }
    }

    // HTML SECURITY
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    // LOAD RECRUITER POSTED JOBS
    function loadRecruiterJobs() {

        const recruiterJobs = getStorageData("careerHubJobs");

        // Remove previously generated recruiter jobs
        document.querySelectorAll(".recruiter-job-card").forEach(card => {
            card.remove();
        });

        // Display only active jobs
        const activeJobs = recruiterJobs.filter(job =>
            String(job.status || "Active").toLowerCase() === "active"
        );

        activeJobs.forEach(job => {

            const jobCard = document.createElement("article");

            jobCard.className = "job-card recruiter-job-card";

            const jobTitle = escapeHTML(job.title);
            const company = escapeHTML(job.company);
            const location = escapeHTML(job.location);
            const jobType = escapeHTML(job.type);
            const experience = escapeHTML(job.experience || "Not specified");
            const salary = escapeHTML(job.salary || "Salary not specified");
            const description = escapeHTML(job.description || "No description available.");

            jobCard.innerHTML = `
                <div class="job-top">

                    <div class="company-icon">
                        <i class="fa-solid fa-building"></i>
                    </div>

                    <span class="job-type">${jobType}</span>

                </div>

                <h3>${jobTitle}</h3>

                <p class="company-name">${company}</p>

                <div class="job-info">

                    <span>
                        <i class="fa-solid fa-location-dot"></i>
                        ${location}
                    </span>

                    <span>
                        <i class="fa-solid fa-briefcase"></i>
                        ${experience}
                    </span>

                </div>

                <p class="job-description">
                    ${description}
                </p>

                <div class="job-bottom">

                    <span class="salary">
                        ${salary}
                    </span>

                    <button
                        class="apply-btn"
                        data-job="${jobTitle}"
                        data-job-id="${escapeHTML(job.id)}"
                        data-company="${company}"
                        data-location="${location}">
                        Apply Now
                    </button>

                </div>
            `;

            jobsGrid.appendChild(jobCard);

        });

    }


    // GET ALL JOB CARDS
    function getJobCards() {
        return Array.from(
            document.querySelectorAll("#jobsGrid .job-card")
        );
    }


    // SEARCH AND FILTER
    function filterJobs() {

        const keyword = keywordInput.value.trim().toLowerCase();
        const location = locationInput.value.trim().toLowerCase();
        const jobType = jobTypeSelect.value.toLowerCase();

        const jobCards = getJobCards();

        let visibleCount = 0;

        jobCards.forEach(card => {

            const cardText = card.textContent.toLowerCase();

            const matchesKeyword =
                !keyword || cardText.includes(keyword);

            const matchesLocation =
                !location || cardText.includes(location);

            const matchesJobType =
                !jobType || cardText.includes(jobType);

            const showJob =
                matchesKeyword &&
                matchesLocation &&
                matchesJobType;

            card.style.display = showJob ? "" : "none";

            if (showJob) visibleCount++;

        });

        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }

    }


    // SEARCH BUTTON
    if (filterBtn) {
        filterBtn.addEventListener("click", filterJobs);
    }


    // ENTER KEY SEARCH
    [keywordInput, locationInput].forEach(input => {

        if (input) {

            input.addEventListener("keydown", function (event) {

                if (event.key === "Enter") {
                    filterJobs();
                }

            });

        }

    });


    // JOB TYPE FILTER
    if (jobTypeSelect) {
        jobTypeSelect.addEventListener("change", filterJobs);
    }


    // READ SEARCH PARAMETERS
    const params = new URLSearchParams(window.location.search);

    if (keywordInput) {
        keywordInput.value = params.get("keyword") || "";
    }

    if (locationInput) {
        locationInput.value = params.get("location") || "";
    }


    // APPLY FOR JOB
    if (jobsGrid) {

        jobsGrid.addEventListener("click", function (event) {

            const applyButton = event.target.closest("[data-job]");

            if (!applyButton) return;

            const currentUser = JSON.parse(
                localStorage.getItem("careerHubCurrentUser") || "null"
            );

            // CHECK LOGIN
            if (!currentUser) {

                alert("Please login or register to apply for this job.");

                window.location.href = "login.html";

                return;

            }

            // CHECK USER ROLE
            if (currentUser.role !== "jobseeker") {

                alert("Only job seekers can apply for jobs.");

                return;

            }

            const jobTitle = applyButton.dataset.job;
            const jobId = applyButton.dataset.jobId || "";

            let applications = getStorageData("careerHubApplications");

            // CHECK DUPLICATE APPLICATION
            const alreadyApplied = applications.some(app => {

                if (app.email !== currentUser.email) return false;

                if (jobId && app.jobId) {
                    return String(app.jobId) === String(jobId);
                }

                return app.jobTitle === jobTitle;

            });

            if (alreadyApplied) {

                alert("You have already applied for this job!");

                return;

            }

            // SAVE APPLICATION
            const newApplication = {

                id: Date.now(),

                jobId: jobId,

                jobTitle: jobTitle,

                company: applyButton.dataset.company || "",

                location: applyButton.dataset.location || "",

                applicantName: currentUser.name,

                email: currentUser.email,

                status: "Pending",

                appliedDate: new Date().toLocaleDateString()

            };

            applications.push(newApplication);

            localStorage.setItem(
                "careerHubApplications",
                JSON.stringify(applications)
            );

            alert("Application submitted successfully!");

        });

    }


    // INITIALIZE PAGE
    loadRecruiterJobs();

    filterJobs();

});