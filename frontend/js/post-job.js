
const postJobForm = document.getElementById("postJobForm");
const postJobMessage = document.getElementById("postJobMessage");

postJobForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const job = {
    id: Date.now(),
    title: document.getElementById("jobTitle").value.trim(),
    company: document.getElementById("company").value.trim(),
    location: document.getElementById("location").value.trim(),
    type: document.getElementById("jobType").value,
    experience: document.getElementById("experience").value,
    salary: document.getElementById("salary").value.trim(),
    description: document.getElementById("description").value.trim(),
    requirements: document.getElementById("requirements").value.trim(),
    applicants: 0,
    status: "Active",
    postedDate: new Date().toLocaleDateString()
  };

  if (
    !job.title ||
    !job.company ||
    !job.location ||
    !job.type ||
    !job.experience ||
    !job.description ||
    !job.requirements
  ) {
    postJobMessage.textContent = "Please fill all required fields.";
    postJobMessage.style.color = "red";
    return;
  }

  let postedJobs = JSON.parse(localStorage.getItem("careerHubJobs")) || [];

  postedJobs.push(job);

  localStorage.setItem("careerHubJobs", JSON.stringify(postedJobs));

  postJobMessage.textContent = "Job posted successfully!";
  postJobMessage.style.color = "green";

  postJobForm.reset();

  setTimeout(() => {
    window.location.href = "manage-jobs.html";
  }, 1200);
});
