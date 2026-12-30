// CareerHub Homepage JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // HOMEPAGE SEARCH
    const searchButton = document.getElementById("homeSearchBtn");
    const keywordInput = document.getElementById("homeKeyword");
    const locationInput = document.getElementById("homeLocation");

    function searchJobs() {

        const keyword = keywordInput.value.trim();
        const location = locationInput.value.trim();

        if (!keyword && !location) {
            alert("Please enter a job title or location.");
            return;
        }

        const params = new URLSearchParams();

        if (keyword) params.set("keyword", keyword);
        if (location) params.set("location", location);

        window.location.href = "jobs.html?" + params.toString();
    }

    if (searchButton) {
        searchButton.addEventListener("click", searchJobs);
    }

    [keywordInput, locationInput].forEach(input => {

        if (input) {
            input.addEventListener("keydown", function (event) {

                if (event.key === "Enter") {
                    searchJobs();
                }

            });
        }

    });

});