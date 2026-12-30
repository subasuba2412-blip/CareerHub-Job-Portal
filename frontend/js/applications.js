
document.addEventListener("DOMContentLoaded", function () {

  const applicationsTable = document.getElementById("applicationsTable");
  const statusFilter = document.getElementById("statusFilter");

  const currentUser = JSON.parse(
    localStorage.getItem("careerHubCurrentUser") || "null"
  );

  // CHECK LOGIN
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  // GET APPLICATIONS
  function getApplications() {
    const allApplications = JSON.parse(
      localStorage.getItem("careerHubApplications") || "[]"
    );

    return allApplications.filter(
      app => app.email === currentUser.email
    );
  }

  // GET POSTED JOB DETAILS
  function getJobDetails(jobTitle) {
    const postedJobs = JSON.parse(
      localStorage.getItem("careerHubJobs") || "[]"
    );

    const matchedJob = postedJobs.find(
      job => job.title?.trim().toLowerCase() ===
             jobTitle?.trim().toLowerCase()
    );

    if (matchedJob) {
      return {
        company: matchedJob.company,
        location: matchedJob.location
      };
    }

    const sampleJobs = {
      "Frontend Developer": {
        company: "Tech Solutions Pvt Ltd",
        location: "Chennai"
      },
      "Web Developer": {
        company: "Digital Wave Technologies",
        location: "Remote"
      },
      "UI/UX Designer": {
        company: "Creative Studio",
        location: "Bangalore"
      },
      "Digital Marketing Assistant": {
        company: "Digital Marketing Agency",
        location: "Coimbatore"
      }
    };

    return sampleJobs[jobTitle] || {
      company: "Not available",
      location: "Not available"
    };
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
  function updateStatistics(applications) {

    const total = applications.length;

    const pending = applications.filter(
      app => app.status === "Pending"
    ).length;

    const shortlisted = applications.filter(
      app => app.status === "Shortlisted"
    ).length;

    document.getElementById("totalApplications").textContent = total;

    document.getElementById("pendingApplications").textContent = pending;

    document.getElementById("shortlistedApplications").textContent = shortlisted;
  }

  // DISPLAY APPLICATIONS
  function displayApplications() {

    const applications = getApplications();

    updateStatistics(applications);

    const selectedStatus = statusFilter
      ? statusFilter.value
      : "All";

    const filteredApplications = applications.filter(app =>
      selectedStatus === "All" || app.status === selectedStatus
    );

    if (filteredApplications.length === 0) {
      applicationsTable.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center; padding:30px;">
            No applications found.
          </td>
        </tr>
      `;
      return;
    }

    applicationsTable.innerHTML = filteredApplications.map(app => {

      const details = getJobDetails(app.jobTitle);

      const company = app.company || details.company;
      const location = app.location || details.location;

      const status = app.status || "Pending";

      return `
        <tr>

          <td>${escapeHTML(app.jobTitle)}</td>

          <td>${escapeHTML(company)}</td>

          <td>${escapeHTML(location)}</td>

          <td>${escapeHTML(app.appliedDate)}</td>

          <td>
            <span class="status-badge ${escapeHTML(status.toLowerCase())}">
              ${escapeHTML(status)}
            </span>
          </td>

        </tr>
      `;

    }).join("");
  }

  // STATUS FILTER
  if (statusFilter) {
    statusFilter.addEventListener("change", displayApplications);
  }

  // INITIAL LOAD
  displayApplications();

});
