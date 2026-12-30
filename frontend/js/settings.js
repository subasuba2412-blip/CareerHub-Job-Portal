document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(
        localStorage.getItem("careerHubCurrentUser") || "null"
    );

    // LOGIN CHECK
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    if (currentUser.role !== "jobseeker") {
        window.location.href = "login.html";
        return;
    }

    // ELEMENTS
    const userName = document.getElementById("settingsUserName");

    const emailNotifications =
        document.getElementById("emailNotifications");

    const jobAlerts =
        document.getElementById("jobAlerts");

    const applicationUpdates =
        document.getElementById("applicationUpdates");

    const saveBtn =
        document.getElementById("saveSettingsBtn");

    const message =
        document.getElementById("settingsMessage");

    const logoutBtn =
        document.getElementById("logoutBtn");


    // DISPLAY USER NAME
    if (userName) {
        userName.textContent = currentUser.name || "Job Seeker";
    }


    // USER-SPECIFIC SETTINGS KEY
    const settingsKey =
        "careerHubSettings_" + currentUser.email;


    // DEFAULT SETTINGS
    const defaultSettings = {
        emailNotifications: true,
        jobAlerts: true,
        applicationUpdates: true
    };


    // LOAD SAVED SETTINGS
    const savedSettings = JSON.parse(
        localStorage.getItem(settingsKey) ||
        JSON.stringify(defaultSettings)
    );


    emailNotifications.checked =
        savedSettings.emailNotifications;

    jobAlerts.checked =
        savedSettings.jobAlerts;

    applicationUpdates.checked =
        savedSettings.applicationUpdates;


    // SAVE PREFERENCES
    saveBtn.addEventListener("click", function () {

        const settings = {
            emailNotifications: emailNotifications.checked,
            jobAlerts: jobAlerts.checked,
            applicationUpdates: applicationUpdates.checked
        };

        localStorage.setItem(
            settingsKey,
            JSON.stringify(settings)
        );

        message.textContent = "Preferences saved successfully!";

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