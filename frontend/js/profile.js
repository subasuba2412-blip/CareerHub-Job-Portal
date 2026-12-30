document.addEventListener("DOMContentLoaded", async function () {

    // =====================================
    // LOGIN CHECK
    // =====================================

    let currentUser = null;

    try {
        currentUser = JSON.parse(
            localStorage.getItem("careerHubCurrentUser") || "null"
        );
    } catch (error) {
        currentUser = null;
    }

    if (!currentUser || !currentUser.email) {
        alert("Please login to access your profile.");
        window.location.href = "login.html";
        return;
    }

    const userRole = String(currentUser.role || "")
        .trim()
        .toLowerCase()
        .replace(/[\s_-]/g, "");

    if (userRole && !["jobseeker", "candidate"].includes(userRole)) {
        alert("This page is only for Job Seeker accounts.");
        window.location.href = "recruiter.html";
        return;
    }


    // =====================================
    // ELEMENTS
    // =====================================

    const profileForm = document.getElementById("profileForm");
    const message = document.getElementById("profileMessage");

    const profileUserName =
        document.getElementById("profileUserName");

    const logoutBtn =
        document.getElementById("logoutBtn");

    const photoInput =
        document.getElementById("profilePhotoInput");

    const profileAvatar =
        document.getElementById("profileAvatar");

    const removePhotoBtn =
        document.getElementById("removePhotoBtn");

    const resumeInput =
        document.getElementById("resumeInput");

    const resumeDetails =
        document.getElementById("resumeFileDetails");

    const resumeFileName =
        document.getElementById("resumeFileName");

    const resumeFileSize =
        document.getElementById("resumeFileSize");

    const removeResumeBtn =
        document.getElementById("removeResumeBtn");

    const completionText =
        document.getElementById("profileCompletion");

    const progressBar =
        document.getElementById("profileProgressBar");

    const educationContainer =
        document.getElementById("educationContainer");

    const projectContainer =
        document.getElementById("projectContainer");

    const addEducationBtn =
        document.getElementById("addEducationBtn");

    const addProjectBtn =
        document.getElementById("addProjectBtn");

    const emailInput =
        document.getElementById("profileEmail");


    if (!profileForm || !educationContainer || !projectContainer) {
        alert("Profile page elements are missing. Please check profile.html.");
        return;
    }


    // =====================================
    // USER DATA
    // =====================================

    const email = String(currentUser.email)
        .trim()
        .toLowerCase();

    const profileKey =
        "careerHubProfessionalProfile_" + email;

    const photoKey = email + ":photo";
    const resumeKey = email + ":resume";


    function getUsers() {

        try {
            const users = JSON.parse(
                localStorage.getItem("careerHubUsers") || "[]"
            );

            return Array.isArray(users) ? users : [];

        } catch (error) {
            return [];
        }

    }


    let users = getUsers();

    let userIndex = users.findIndex(user =>
        String(user.email || "").trim().toLowerCase() === email
    );

    const registeredUser =
        userIndex !== -1 ? users[userIndex] : currentUser;


    // =====================================
    // PROFILE FIELDS
    // =====================================

    const fields = [
        "profileName",
        "profilePhone",
        "profileLocation",
        "profileHeadline",
        "profileAbout",
        "careerObjective",
        "profileSkills",
        "profileExperience",
        "profileLinkedIn",
        "profileGitHub",
        "profilePortfolio"
    ];

    const inputs = {};

    fields.forEach(id => {
        inputs[id] = document.getElementById(id);
    });


    if (profileUserName) {
        profileUserName.textContent =
            currentUser.name || "Job Seeker";
    }

    if (emailInput) {
        emailInput.value = currentUser.email;
    }


    // =====================================
    // LOAD SAVED PROFILE
    // =====================================

    let savedData = {};

    try {
        savedData = JSON.parse(
            localStorage.getItem(profileKey) || "{}"
        ) || {};
    } catch (error) {
        savedData = {};
    }


    const oldData = {

        profileName: registeredUser.name || "",
        profilePhone: registeredUser.phone || "",
        profileAbout: registeredUser.about || "",
        profileSkills: registeredUser.skills || ""

    };


    const combinedData = {
        ...oldData,
        ...savedData
    };


    fields.forEach(id => {

        if (inputs[id]) {
            inputs[id].value = combinedData[id] || "";
        }

    });


    // =====================================
    // EDUCATION ENTRY CREATION
    // =====================================

    function createEducationEntry(data = {}) {

        const entry = document.createElement("div");

        entry.className = "repeatable-entry education-entry";

        entry.innerHTML = `
            <div class="repeatable-entry-heading">

                <h3>Education</h3>

                <button type="button" class="remove-entry-btn">
                    <i class="fa-solid fa-trash"></i>
                    Remove
                </button>

            </div>

            <div class="professional-form-grid">

                <div class="form-group">
                    <label>Qualification</label>

                    <input
                        type="text"
                        class="education-qualification"
                        placeholder="e.g. 10th, 12th, B.Sc">
                </div>

                <div class="form-group">
                    <label>School / College Name</label>

                    <input
                        type="text"
                        class="education-institution"
                        placeholder="Enter institution name">
                </div>

                <div class="form-group">
                    <label>Board / University</label>

                    <input
                        type="text"
                        class="education-board"
                        placeholder="Enter board or university">
                </div>

                <div class="form-group">
                    <label>Year of Completion</label>

                    <input
                        type="text"
                        class="education-year"
                        placeholder="e.g. 2023">
                </div>

                <div class="form-group">
                    <label>Percentage / CGPA</label>

                    <input
                        type="text"
                        class="education-score"
                        placeholder="e.g. 82%">
                </div>

                <div class="form-group">
                    <label>Group / Specialization</label>

                    <input
                        type="text"
                        class="education-specialization"
                        placeholder="e.g. Computer Science">
                </div>

            </div>
        `;


        // RESTORE DATA
        entry.querySelector(".education-qualification").value =
            data.qualification || "";

        entry.querySelector(".education-institution").value =
            data.institution || "";

        entry.querySelector(".education-board").value =
            data.board || "";

        entry.querySelector(".education-year").value =
            data.year || "";

        entry.querySelector(".education-score").value =
            data.score || "";

        entry.querySelector(".education-specialization").value =
            data.specialization || "";


        // REMOVE BUTTON
        entry.querySelector(".remove-entry-btn")
            .addEventListener("click", function () {

                if (educationContainer.children.length > 1) {
                    entry.remove();
                    updateEducationLabels();
                    updateCompletion();
                }

            });


        return entry;

    }


    function updateEducationLabels() {

        const entries = educationContainer.querySelectorAll(
            ".education-entry"
        );

        entries.forEach((entry, index) => {

            entry.querySelector("h3").textContent =
                "Education " + (index + 1);

            entry.querySelector(".remove-entry-btn").disabled =
                entries.length === 1;

        });

    }


    // LOAD SAVED EDUCATION
    let educationData = [];

    if (Array.isArray(savedData.educationEntries)) {

        educationData = savedData.educationEntries;

    } else {

        const oldEducation = {
            qualification:
                savedData.profileEducation ||
                registeredUser.education || "",

            institution:
                savedData.profileInstitution || "",

            board: "",

            year:
                savedData.profileGraduation || "",

            score:
                savedData.profilePercentage || "",

            specialization: ""
        };

        if (Object.values(oldEducation).some(value => value)) {
            educationData.push(oldEducation);
        }

    }


    educationContainer.innerHTML = "";

    if (educationData.length > 0) {

        educationData.forEach(item => {
            educationContainer.appendChild(
                createEducationEntry(item)
            );
        });

    } else {

        educationContainer.appendChild(
            createEducationEntry()
        );

    }

    updateEducationLabels();


    // ADD EDUCATION
    addEducationBtn.addEventListener("click", function () {

        educationContainer.appendChild(
            createEducationEntry()
        );

        updateEducationLabels();
        updateCompletion();

    });


    // COLLECT EDUCATION
    function collectEducation() {

        const entries = educationContainer.querySelectorAll(
            ".education-entry"
        );

        return Array.from(entries)
            .map(entry => ({

                qualification:
                    entry.querySelector(".education-qualification").value.trim(),

                institution:
                    entry.querySelector(".education-institution").value.trim(),

                board:
                    entry.querySelector(".education-board").value.trim(),

                year:
                    entry.querySelector(".education-year").value.trim(),

                score:
                    entry.querySelector(".education-score").value.trim(),

                specialization:
                    entry.querySelector(".education-specialization").value.trim()

            }))
            .filter(item =>
                Object.values(item).some(value => value !== "")
            );

    }


    // =====================================
    // PROJECT ENTRY CREATION
    // =====================================

    function createProjectEntry(data = {}) {

        const entry = document.createElement("div");

        entry.className = "repeatable-entry project-entry";

        entry.innerHTML = `
            <div class="repeatable-entry-heading">

                <h3>Project</h3>

                <button type="button" class="remove-entry-btn">
                    <i class="fa-solid fa-trash"></i>
                    Remove
                </button>

            </div>

            <div class="professional-form-grid">

                <div class="form-group">
                    <label>Project Title</label>

                    <input
                        type="text"
                        class="project-title"
                        placeholder="Enter project title">
                </div>

                <div class="form-group">
                    <label>Technologies Used</label>

                    <input
                        type="text"
                        class="project-technologies"
                        placeholder="e.g. HTML, CSS, JavaScript">
                </div>

                <div class="form-group full-width">
                    <label>Project Description (2–3 lines)</label>

                    <textarea
                        class="project-description"
                        rows="3"
                        maxlength="450"
                        placeholder="Describe your project, its purpose and features..."></textarea>
                </div>

                <div class="form-group full-width">
                    <label>
                        <i class="fa-solid fa-link"></i>
                        GitHub / Live Project Link
                    </label>

                    <input
                        type="url"
                        class="project-link"
                        placeholder="https://github.com/username/project">
                </div>

            </div>
        `;


        // RESTORE DATA
        entry.querySelector(".project-title").value =
            data.title || "";

        entry.querySelector(".project-technologies").value =
            data.technologies || "";

        entry.querySelector(".project-description").value =
            data.description || "";

        entry.querySelector(".project-link").value =
            data.link || "";


        // REMOVE PROJECT
        entry.querySelector(".remove-entry-btn")
            .addEventListener("click", function () {

                if (projectContainer.children.length > 1) {
                    entry.remove();
                    updateProjectLabels();
                    updateCompletion();
                }

            });


        return entry;

    }


    function updateProjectLabels() {

        const entries = projectContainer.querySelectorAll(
            ".project-entry"
        );

        entries.forEach((entry, index) => {

            entry.querySelector("h3").textContent =
                "Project " + (index + 1);

            entry.querySelector(".remove-entry-btn").disabled =
                entries.length === 1;

        });

    }


    // LOAD SAVED PROJECTS
    let projectData = [];

    if (Array.isArray(savedData.projectEntries)) {

        projectData = savedData.projectEntries;

    } else if (savedData.profileProjects) {

        projectData.push({

            title: "",
            technologies: "",
            description: savedData.profileProjects,
            link: ""

        });

    }


    projectContainer.innerHTML = "";

    if (projectData.length > 0) {

        projectData.forEach(item => {
            projectContainer.appendChild(
                createProjectEntry(item)
            );
        });

    } else {

        projectContainer.appendChild(
            createProjectEntry()
        );

    }

    updateProjectLabels();


    // ADD PROJECT
    addProjectBtn.addEventListener("click", function () {

        projectContainer.appendChild(
            createProjectEntry()
        );

        updateProjectLabels();
        updateCompletion();

    });


    // COLLECT PROJECTS
    function collectProjects() {

        const entries = projectContainer.querySelectorAll(
            ".project-entry"
        );

        return Array.from(entries)
            .map(entry => ({

                title:
                    entry.querySelector(".project-title").value.trim(),

                technologies:
                    entry.querySelector(".project-technologies").value.trim(),

                description:
                    entry.querySelector(".project-description").value.trim(),

                link:
                    entry.querySelector(".project-link").value.trim()

            }))
            .filter(item =>
                Object.values(item).some(value => value !== "")
            );

    }


    // =====================================
    // INDEXEDDB FILE STORAGE
    // =====================================

    function openDatabase() {

        return new Promise((resolve, reject) => {

            if (!window.indexedDB) {
                reject(new Error("IndexedDB is unavailable."));
                return;
            }

            const request = indexedDB.open(
                "CareerHubProfileFiles",
                1
            );

            request.onupgradeneeded = function (event) {

                const db = event.target.result;

                if (!db.objectStoreNames.contains("files")) {
                    db.createObjectStore("files");
                }

            };

            request.onsuccess = function () {
                resolve(request.result);
            };

            request.onerror = function () {
                reject(request.error);
            };

        });

    }


    async function saveFile(key, file) {

        const db = await openDatabase();

        return new Promise((resolve, reject) => {

            const transaction = db.transaction(
                "files",
                "readwrite"
            );

            transaction.objectStore("files").put({

                blob: file,
                name: file.name,
                size: file.size,
                type: file.type

            }, key);

            transaction.oncomplete = function () {
                db.close();
                resolve(true);
            };

            transaction.onerror = function () {
                db.close();
                reject(transaction.error);
            };

        });

    }


    async function getFile(key) {

        const db = await openDatabase();

        return new Promise((resolve, reject) => {

            const transaction = db.transaction(
                "files",
                "readonly"
            );

            const request = transaction
                .objectStore("files")
                .get(key);

            request.onsuccess = function () {
                resolve(request.result || null);
            };

            request.onerror = function () {
                reject(request.error);
            };

            transaction.oncomplete = function () {
                db.close();
            };

        });

    }


    async function deleteFile(key) {

        const db = await openDatabase();

        return new Promise((resolve, reject) => {

            const transaction = db.transaction(
                "files",
                "readwrite"
            );

            transaction.objectStore("files").delete(key);

            transaction.oncomplete = function () {
                db.close();
                resolve(true);
            };

            transaction.onerror = function () {
                db.close();
                reject(transaction.error);
            };

        });

    }


    // =====================================
    // PHOTO AND RESUME PREVIEW
    // =====================================

    let photoObjectURL = null;
    let resumeObjectURL = null;

    let hasPhoto = false;
    let hasResume = false;


    function formatFileSize(bytes) {

        if (bytes < 1024) {
            return bytes + " Bytes";
        }

        if (bytes < 1024 * 1024) {
            return (bytes / 1024).toFixed(1) + " KB";
        }

        return (bytes / (1024 * 1024)).toFixed(2) + " MB";

    }


    function displayPhoto(fileData) {

        if (!profileAvatar) return;

        if (photoObjectURL) {
            URL.revokeObjectURL(photoObjectURL);
            photoObjectURL = null;
        }

        if (!fileData) {

            profileAvatar.innerHTML =
                '<i class="fa-solid fa-user"></i>';

            hasPhoto = false;

            return;

        }

        photoObjectURL = URL.createObjectURL(fileData.blob);

        profileAvatar.innerHTML = "";

        const image = document.createElement("img");

        image.src = photoObjectURL;
        image.alt = "Profile Photo";

        profileAvatar.appendChild(image);

        hasPhoto = true;

    }


    function displayResume(fileData) {

        if (!resumeDetails) return;

        if (resumeObjectURL) {
            URL.revokeObjectURL(resumeObjectURL);
            resumeObjectURL = null;
        }

        if (!fileData) {

            resumeDetails.style.display = "none";
            hasResume = false;

            return;

        }

        resumeObjectURL = URL.createObjectURL(fileData.blob);

        if (resumeFileName) {
            resumeFileName.textContent = fileData.name;
        }

        if (resumeFileSize) {
            resumeFileSize.textContent =
                formatFileSize(fileData.size);
        }

        resumeDetails.style.display = "flex";

        hasResume = true;


        let openLink =
            document.getElementById("resumeOpenLink");

        if (!openLink) {

            openLink = document.createElement("a");

            openLink.id = "resumeOpenLink";
            openLink.className = "upload-file-btn";
            openLink.textContent = "View / Download";

            resumeDetails.insertBefore(
                openLink,
                removeResumeBtn
            );

        }

        openLink.href = resumeObjectURL;

        if (/\.pdf$/i.test(fileData.name)) {

            openLink.target = "_blank";
            openLink.rel = "noopener noreferrer";
            openLink.removeAttribute("download");

        } else {

            openLink.removeAttribute("target");
            openLink.download = fileData.name;

        }

    }


    // RESTORE FILES
    try {

        displayPhoto(
            await getFile(email + ":photo")
        );

        displayResume(
            await getFile(email + ":resume")
        );

    } catch (error) {

        console.error("File loading error:", error);

    }


    // =====================================
    // PHOTO UPLOAD
    // =====================================

    if (photoInput) {

        photoInput.addEventListener("change", async function () {

            const file = photoInput.files[0];

            if (!file) return;

            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (!allowedTypes.includes(file.type)) {

                alert("Please upload JPG, PNG or WEBP image.");

                photoInput.value = "";
                return;

            }

            if (file.size > 2 * 1024 * 1024) {

                alert("Profile photo must be below 2 MB.");

                photoInput.value = "";
                return;

            }

            try {

                await saveFile(photoKey, file);

                displayPhoto({
                    blob: file,
                    name: file.name,
                    size: file.size,
                    type: file.type
                });

                showMessage("Profile photo uploaded successfully!", true);

                updateCompletion();

            } catch (error) {

                console.error(error);

                alert("Unable to upload photo. Please try again.");

            }

        });

    }


    // REMOVE PHOTO
    if (removePhotoBtn) {

        removePhotoBtn.addEventListener("click", async function () {

            try {

                await deleteFile(photoKey);

                displayPhoto(null);

                photoInput.value = "";

                showMessage("Profile photo removed.", true);

                updateCompletion();

            } catch (error) {

                alert("Unable to remove profile photo.");

            }

        });

    }


    // =====================================
    // RESUME UPLOAD
    // =====================================

    if (resumeInput) {

        resumeInput.addEventListener("change", async function () {

            const file = resumeInput.files[0];

            if (!file) return;

            if (!/\.(pdf|doc|docx)$/i.test(file.name)) {

                alert("Only PDF, DOC and DOCX files are allowed.");

                resumeInput.value = "";
                return;

            }

            if (file.size > 5 * 1024 * 1024) {

                alert("Resume must be below 5 MB.");

                resumeInput.value = "";
                return;

            }

            if (file.size === 0) {

                alert("The selected file is empty.");

                resumeInput.value = "";
                return;

            }

            try {

                await saveFile(resumeKey, file);

                displayResume({
                    blob: file,
                    name: file.name,
                    size: file.size,
                    type: file.type
                });

                showMessage("Resume uploaded successfully!", true);

                updateCompletion();

            } catch (error) {

                console.error(error);

                alert("Unable to upload resume. Please try again.");

            }

        });

    }


    // REMOVE RESUME
    if (removeResumeBtn) {

        removeResumeBtn.addEventListener("click", async function () {

            try {

                await deleteFile(resumeKey);

                displayResume(null);

                resumeInput.value = "";

                showMessage("Resume removed successfully.", true);

                updateCompletion();

            } catch (error) {

                alert("Unable to remove resume.");

            }

        });

    }


    // =====================================
    // MESSAGE
    // =====================================

    function showMessage(text, success) {

        if (!message) return;

        message.textContent = text;

        message.style.color =
            success ? "#16a34a" : "#dc2626";

    }


    // =====================================
    // PROFILE COMPLETION
    // =====================================

    function updateCompletion() {

        const completionFields = [

            inputs.profileName,
            emailInput,
            inputs.profilePhone,
            inputs.profileLocation,
            inputs.profileHeadline,
            inputs.profileAbout,
            inputs.careerObjective,
            inputs.profileSkills,
            inputs.profileExperience,
            inputs.profileLinkedIn,
            inputs.profileGitHub,
            inputs.profilePortfolio

        ];

        const completedFields = completionFields.filter(input =>
            input && input.value.trim() !== ""
        ).length;

        let completed = completedFields;

        let total = completionFields.length + 4;

        const education = collectEducation();
        const projects = collectProjects();

        if (education.length > 0) completed++;

        if (projects.length > 0) completed++;

        if (hasPhoto) completed++;

        if (hasResume) completed++;

        const percentage = Math.round(
            (completed / total) * 100
        );

        if (completionText) {
            completionText.textContent = percentage + "%";
        }

        if (progressBar) {
            progressBar.style.width = percentage + "%";
        }

    }


    // UPDATE PROGRESS WHEN USER TYPES
    profileForm.addEventListener("input", updateCompletion);
    profileForm.addEventListener("change", updateCompletion);

    updateCompletion();


    // =====================================
    // SAVE PROFESSIONAL PROFILE
    // =====================================

    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const phone = inputs.profilePhone.value.trim();

        if (!/^[0-9]{10}$/.test(phone)) {

            showMessage(
                "Please enter a valid 10-digit phone number.",
                false
            );

            inputs.profilePhone.focus();

            return;

        }


        // COLLECT PERSONAL DATA
        const data = {};

        fields.forEach(id => {

            data[id] = inputs[id]
                ? inputs[id].value.trim()
                : "";

        });


        // COLLECT MULTIPLE EDUCATION ENTRIES
        data.educationEntries = collectEducation();


        // COLLECT MULTIPLE PROJECTS
        data.projectEntries = collectProjects();


        // LEGACY COMPATIBILITY
        const firstEducation =
            data.educationEntries[0] || {};

        data.profileEducation =
            firstEducation.qualification || "";

        data.profileInstitution =
            firstEducation.institution || "";

        data.profileGraduation =
            firstEducation.year || "";

        data.profilePercentage =
            firstEducation.score || "";

        data.profileProjects =
            data.projectEntries.map(project =>
                [
                    project.title,
                    project.technologies,
                    project.description,
                    project.link
                ].filter(Boolean).join("\n")
            ).join("\n\n");


        // SAVE PROFILE
        try {

            localStorage.setItem(
                profileKey,
                JSON.stringify(data)
            );


            // UPDATE REGISTERED USER IF FOUND
            if (userIndex !== -1) {

                users[userIndex] = {
                    ...users[userIndex],

                    name: data.profileName,
                    phone: data.profilePhone,

                    education: data.profileEducation,
                    skills: data.profileSkills,
                    about: data.profileAbout,

                    location: data.profileLocation,
                    headline: data.profileHeadline

                };

                localStorage.setItem(
                    "careerHubUsers",
                    JSON.stringify(users)
                );

            }


            // UPDATE CURRENT SESSION
            const updatedUser = {
                ...currentUser,
                name: data.profileName,
                phone: data.profilePhone
            };

            localStorage.setItem(
                "careerHubCurrentUser",
                JSON.stringify(updatedUser)
            );


            if (profileUserName) {
                profileUserName.textContent = data.profileName;
            }

            showMessage(
                "Professional profile saved successfully!",
                true
            );

            updateCompletion();

        } catch (error) {

            console.error("Profile save error:", error);

            showMessage(
                "Unable to save profile. Browser storage may be full.",
                false
            );

        }

    });


    // =====================================
    // LOGOUT
    // =====================================

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function () {

            localStorage.removeItem("careerHubCurrentUser");

            window.location.href = "login.html";

        });

    }


});