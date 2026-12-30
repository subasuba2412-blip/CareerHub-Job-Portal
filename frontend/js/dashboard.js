
document.addEventListener("DOMContentLoaded", function () {

  const currentUser = JSON.parse(
    localStorage.getItem("careerHubCurrentUser") || "null"
  );

  // Check login
  if (!currentUser) {
    window.location.href = "login.html";
    return;
  }

  // Display user name if element exists
  const userNameElement = document.getElementById("userName");

  if (userNameElement) {
    userNameElement.textContent = currentUser.name;
  }

  // Get current user's applications
  function getApplications() {
    const allApplications = JSON.parse(
      localStorage.getItem("careerHubApplications") || "[]"
    );

    return allApplications.filter(
      app => app.email === currentUser.email
    );
  }

  // Update dashboard statistics
  function updateDashboard() {

    const applications = getApplications();

    const total = applications.length;

    const pending = applications.filter(
      app => app.status === "Pending"
    ).length;

    const shortlisted = applications.filter(
      app => app.status === "Shortlisted"
    ).length;

    document.getElementById("appliedCount").textContent = total;

    document.getElementById("pendingCount").textContent = pending;

    document.getElementById("shortlistedCount").textContent = shortlisted;
  }

  // Logout
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("careerHubCurrentUser");
      window.location.href = "login.html";
    });
  }

  updateDashboard();

});
