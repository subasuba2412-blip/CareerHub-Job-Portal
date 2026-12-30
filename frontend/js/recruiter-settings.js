document.addEventListener("DOMContentLoaded", function () {

    // CHECK LOGIN
    const currentUser = JSON.parse(
        localStorage.getItem("careerHubCurrentUser") || "null"
    );

    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    // CHECK RECRUITER ROLE
    if (currentUser.role !== "recruiter") {
        window.location.href = "dashboard.html";
        return;
    }

    // ELEMENTS
    const recruiterName = document.getElementById("recruiterName");
    const recruiterEmail = document.getElementById("recruiterEmail");

    const newApplicantAlerts =
        document.getElementById("newApplicantAlerts");

    const jobStatusAlerts =
        document.getElementById("jobStatusAlerts");

    const weeklySummary =
        document.getElementById("weeklySummary");

    const saveBtn =
        document.getElementById("saveRecruiterSettings");

    const message =
        document.getElementById("recruiterSettingsMessage");

    const logoutBtn =
        document.getElementById("logoutBtn");


    // DISPLAY RECRUITER DETAILS
    recruiterName.textContent = currentUser.name || "Recruiter";
    recruiterEmail.textContent = currentUser.email || "-";


    // USER-SPECIFIC SETTINGS
    const settingsKey =
        "careerHubRecruiterSettings_" + currentUser.email;


    // DEFAULT SETTINGS
    const defaultSettings = {
        newApplicantAlerts: true,
        jobStatusAlerts: true,
        weeklySummary: false
    };


    // LOAD SAVED SETTINGS
    let savedSettings = defaultSettings;

    try {
        savedSettings = JSON.parse(
            localStorage.getItem(settingsKey)
        ) || defaultSettings;
    } catch (error) {
        savedSettings = defaultSettings;
    }


    newApplicantAlerts.checked =
        savedSettings.newApplicantAlerts ?? true;

    jobStatusAlerts.checked =
        savedSettings.jobStatusAlerts ?? true;

    weeklySummary.checked =
        savedSettings.weeklySummary ?? false;


    // SAVE PREFERENCES
    saveBtn.addEventListener("click", function () {

        const settings = {
            newApplicantAlerts: newApplicantAlerts.checked,
            jobStatusAlerts: jobStatusAlerts.checked,
            weeklySummary: weeklySummary.checked
        };

        localStorage.setItem(
            settingsKey,
            JSON.stringify(settings)
        );

        message.textContent =
            "Recruiter preferences saved successfully!";

        setTimeout(function () {
            message.textContent = "";
        }, 3000);

    });


    // LOGOUT
    if (logoutBtn) {

        logoutBtn.addEventListener("click", function () {

            localStorage.removeItem("careerHubCurrentUser");

            window.location.href = "login.html";

        });

    }

});