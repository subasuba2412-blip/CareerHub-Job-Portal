document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("forgotPasswordForm");

    const emailInput = document.getElementById("resetEmail");
    const phoneInput = document.getElementById("resetPhone");
    const passwordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");

    const message = document.getElementById("resetMessage");


    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = emailInput.value.trim().toLowerCase();
        const phone = phoneInput.value.trim();
        const newPassword = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;


        // CHECK PASSWORD MATCH
        if (newPassword !== confirmPassword) {

            message.style.color = "#dc2626";
            message.textContent = "Passwords do not match!";

            return;
        }


        // CHECK PASSWORD LENGTH
        if (newPassword.length < 6) {

            message.style.color = "#dc2626";
            message.textContent = "Password must contain at least 6 characters.";

            return;
        }


        // GET REGISTERED USERS
        let users = JSON.parse(
            localStorage.getItem("careerHubUsers") || "[]"
        );


        // FIND USER BY EMAIL AND PHONE
        const userIndex = users.findIndex(user =>
            user.email.trim().toLowerCase() === email &&
            user.phone.trim() === phone
        );


        // USER NOT FOUND
        if (userIndex === -1) {

            message.style.color = "#dc2626";
            message.textContent =
                "Email or phone number does not match our records.";

            return;
        }


        // UPDATE PASSWORD
        users[userIndex].password = newPassword;


        // SAVE UPDATED USERS
        localStorage.setItem(
            "careerHubUsers",
            JSON.stringify(users)
        );


        // SUCCESS MESSAGE
        message.style.color = "#16a34a";

        message.textContent =
            "Password reset successful! Redirecting to login...";


        form.reset();


        // REDIRECT TO LOGIN
        setTimeout(function () {

            window.location.href = "login.html";

        }, 2000);

    });

});