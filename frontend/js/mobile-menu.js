document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const dashboardLayout = document.querySelector(".dashboard-layout");

    if (!menuToggle || !dashboardLayout) return;

    const menuIcon = menuToggle.querySelector("i");

    function openMenu() {
        dashboardLayout.classList.add("sidebar-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close menu");

        if (menuIcon) {
            menuIcon.classList.remove("fa-bars");
            menuIcon.classList.add("fa-xmark");
        }
    }

    function closeMenu() {
        dashboardLayout.classList.remove("sidebar-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");

        if (menuIcon) {
            menuIcon.classList.remove("fa-xmark");
            menuIcon.classList.add("fa-bars");
        }
    }

    function toggleMenu() {
        if (dashboardLayout.classList.contains("sidebar-open")) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // HAMBURGER BUTTON
    menuToggle.addEventListener("click", toggleMenu);

    // CLICK MENU LINK
    dashboardLayout.querySelectorAll(".sidebar a, .dashboard-sidebar a")
        .forEach(link => {
            link.addEventListener("click", closeMenu);
        });

    // CLICK OUTSIDE SIDEBAR
    document.addEventListener("click", function (event) {

        const sidebar = dashboardLayout.querySelector(
            ".sidebar, .dashboard-sidebar"
        );

        if (!dashboardLayout.classList.contains("sidebar-open")) {
            return;
        }

        if (
            !sidebar?.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // ESCAPE KEY
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // CLOSE WHEN SWITCHING TO DESKTOP
    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });

});