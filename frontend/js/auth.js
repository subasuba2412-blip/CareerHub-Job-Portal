
// CAREERHUB TEMPORARY FRONTEND LOGIN
// Backend integration later MongoDB + JWT use pannuvom.

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

// REGISTER
if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const phone = document.getElementById("phone").value.trim();
    const role = document.getElementById("role").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const message = document.getElementById("message");

    if (password !== confirmPassword) {
      message.textContent = "Passwords do not match!";
      message.style.color = "red";
      return;
    }

    const users = JSON.parse(localStorage.getItem("careerHubUsers")) || [];

    if (users.some(user => user.email === email)) {
      message.textContent = "Email already registered!";
      message.style.color = "red";
      return;
    }

    users.push({ name, email, phone, role, password });

    localStorage.setItem("careerHubUsers", JSON.stringify(users));

    message.textContent = "Registration successful! Please login.";
    message.style.color = "green";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1000);
  });
}

// LOGIN
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("message");

    const users = JSON.parse(localStorage.getItem("careerHubUsers")) || [];

    const user = users.find(
      item => item.email === email && item.password === password
    );

    if (!user) {
      message.textContent = "Invalid email or password!";
      message.style.color = "red";
      return;
    }

    localStorage.setItem("careerHubCurrentUser", JSON.stringify({
      name: user.name,
      email: user.email,
      role: user.role
    }));

    message.textContent = "Login successful!";
    message.style.color = "green";

    setTimeout(() => {
      window.location.href =
        user.role === "recruiter" ? "recruiter.html" : "dashboard.html";
    }, 1000);
  });
}
