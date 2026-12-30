
document.addEventListener("DOMContentLoaded", function () {

  const applicantsTable = document.getElementById("applicantsTable");
  const statusFilter = document.getElementById("applicantStatusFilter");
  const message = document.getElementById("applicantsMessage");

  const currentUser = JSON.parse(
    localStorage.getItem("careerHubCurrentUser") || "null"
  );

  // CHECK RECRUITER LOGIN
  if (!currentUser || currentUser.role !== "recruiter") {
    alert("Please login as a recruiter.");
    window.location.href = "login.html";
    return;
  }

  // GET RECRUITER POSTED JOBS
  function getRecruiterJobs() {
    return JSON.parse(
      localStorage.getItem("careerHubJobs") || "[]"
    );
  }

  // GET ALL APPLICATIONS
  function getAllApplications() {
    return JSON.parse(
      localStorage.getItem("careerHubApplications") || "[]"
    );
  }

  // GET APPLICANTS FOR POSTED JOBS
  function getApplicants() {
    const jobs = getRecruiterJobs();
    const applications = getAllApplications();

    const postedJobTitles = jobs.map(job =>
      job.title.toLowerCase()
    );

    return applications.filter(app =>
      postedJobTitles.includes(app.jobTitle.toLowerCase())
    );
  }

  // SAVE APPLICATIONS
  function saveApplications(applications) {
    localStorage.setItem(
      "careerHubApplications",
      JSON.stringify(applications)
    );
  }

  // SAFE HTML
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  // UPDATE STATISTICS
  function updateStatistics(applicants) {

    document.getElementById("totalApplicantsCount").textContent =
      applicants.length;

    document.getElementById("pendingApplicantsCount").textContent =
      applicants.filter(app => app.status === "Pending").length;

    document.getElementById("shortlistedApplicantsCount").textContent =
      applicants.filter(app => app.status === "Shortlisted").length;

    document.getElementById("rejectedApplicantsCount").textContent =
      applicants.filter(app => app.status === "Rejected").length;
  }

  // DISPLAY APPLICANTS
  function displayApplicants() {

    const applicants = getApplicants();

    updateStatistics(applicants);

    const selectedStatus = statusFilter.value;

    const filteredApplicants = applicants.filter(app =>
      selectedStatus === "All" || app.status === selectedStatus
    );

    if (filteredApplicants.length === 0) {
      applicantsTable.innerHTML = `
        <tr>
          <td colspan="6" style="text-align:center; padding:30px;">
            No applicants found.
          </td>
        </tr>
      `;
      return;
    }

    applicantsTable.innerHTML = filteredApplicants.map(app => `
      <tr>
        <td>${escapeHTML(app.applicantName)}</td>
        <td>${escapeHTML(app.email)}</td>
        <td>${escapeHTML(app.jobTitle)}</td>
        <td>${escapeHTML(app.appliedDate)}</td>

        <td>
          <span class="applicant-status ${escapeHTML(
            app.status.toLowerCase()
          )}">
            ${escapeHTML(app.status)}
          </span>
        </td>

        <td>
          ${
            app.status !== "Shortlisted"
              ? `<button class="applicant-action-btn shortlist-btn"
                   data-action="shortlist" data-id="${app.id}">
                   Shortlist
                 </button>`
              : ""
          }

          ${
            app.status !== "Rejected"
              ? `<button class="applicant-action-btn reject-btn"
                   data-action="reject" data-id="${app.id}">
                   Reject
                 </button>`
              : ""
          }
        </td>
      </tr>
    `).join("");
  }

  // SHORTLIST / REJECT ACTIONS
  applicantsTable.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const applicationId = Number(button.dataset.id);
    const action = button.dataset.action;

    const newStatus =
      action === "shortlist" ? "Shortlisted" : "Rejected";

    const allApplications = getAllApplications();

    const updatedApplications = allApplications.map(app => {
      if (Number(app.id) === applicationId) {
        return {
          ...app,
          status: newStatus
        };
      }

      return app;
    });

    saveApplications(updatedApplications);

    message.textContent =
      `Applicant ${newStatus.toLowerCase()} successfully!`;

    message.style.color =
      newStatus === "Shortlisted" ? "green" : "red";

    displayApplicants();
  });

  // FILTER
  statusFilter.addEventListener("change", displayApplicants);

  // INITIAL DISPLAY
  displayApplicants();

});
