
const manageJobsTable = document.getElementById("manageJobsTable");
const manageJobsMessage = document.getElementById("manageJobsMessage");

function getPostedJobs() {
  return JSON.parse(localStorage.getItem("careerHubJobs")) || [];
}

function savePostedJobs(jobs) {
  localStorage.setItem("careerHubJobs", JSON.stringify(jobs));
}


function displayManageJobs() {
  const jobs = getPostedJobs();

  const applications = JSON.parse(
    localStorage.getItem("careerHubApplications") || "[]"
  );

  document.getElementById("totalJobs").textContent = jobs.length;

  document.getElementById("activeJobsCount").textContent =
    jobs.filter(job => job.status === "Active").length;

  document.getElementById("closedJobsCount").textContent =
    jobs.filter(job => job.status === "Closed").length;

  if (jobs.length === 0) {
    manageJobsTable.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; padding:30px;">
          No jobs posted yet. Click "Post New Job" to get started.
        </td>
      </tr>
    `;
    return;
  }

  manageJobsTable.innerHTML = jobs.map(job => {

    const applicantCount = applications.filter(app =>
      app.jobTitle?.trim().toLowerCase() ===
      job.title?.trim().toLowerCase()
    ).length;

    return `
      <tr>
        <td>${escapeHTML(job.title)}</td>
        <td>${escapeHTML(job.company)}</td>
        <td>${escapeHTML(job.location)}</td>
        <td>${escapeHTML(job.type)}</td>
        <td>${applicantCount}</td>
        <td>
          <span class="job-status ${job.status === "Active" ? "active" : "closed"}">
            ${escapeHTML(job.status)}
          </span>
        </td>
        <td>
          ${
            job.status === "Active"
              ? `<button class="job-action-btn close-job-btn" data-action="close" data-id="${job.id}">Close</button>`
              : `<button class="job-action-btn close-job-btn" data-action="reopen" data-id="${job.id}">Reopen</button>`
          }
          <button class="job-action-btn delete-job-btn" data-action="delete" data-id="${job.id}">Delete</button>
        </td>
      </tr>
    `;
  }).join("");
}


function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

manageJobsTable.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const jobId = Number(button.dataset.id);
  const action = button.dataset.action;
  let jobs = getPostedJobs();

  if (action === "delete") {
    if (!confirm("Are you sure you want to delete this job?")) return;

    jobs = jobs.filter(job => Number(job.id) !== jobId);
    manageJobsMessage.textContent = "Job deleted successfully!";
  }

  if (action === "close" || action === "reopen") {
    jobs = jobs.map(job => {
      if (Number(job.id) === jobId) {
        return {
          ...job,
          status: action === "close" ? "Closed" : "Active"
        };
      }

      return job;
    });

    manageJobsMessage.textContent =
      action === "close" ? "Job closed successfully!" : "Job reopened successfully!";
  }

  savePostedJobs(jobs);
  displayManageJobs();
});

displayManageJobs();
