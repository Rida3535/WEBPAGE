document.addEventListener("DOMContentLoaded", function () {
    console.log("DOM fully loaded.");

    // Feedback Form
    const feedbackForm = document.getElementById("feedbackForm");
    if (feedbackForm) {
        feedbackForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Thank you for your feedback!");
        });
    } else {
        console.warn("Feedback form not found.");
    }

    // Modal functionality
    const neonButton = document.getElementById("neon_button");
    const groupMembers = document.getElementById("group-members");
    const closeBtn = document.querySelector(".close-btn");

    if (neonButton && groupMembers && closeBtn) {
        neonButton.addEventListener("click", function () {
            groupMembers.style.display = "block";
        });

        closeBtn.addEventListener("click", function () {
            groupMembers.style.display = "none";
        });

        window.addEventListener("click", function (event) {
            if (event.target === groupMembers) {
                groupMembers.style.display = "none";
            }
        });
    } else {
        console.warn("Modal elements not found.");
    }

    // Swiper Initialization
    if (typeof Swiper !== "undefined") {
        var swiper = new Swiper(".swiper", {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
        });

        console.log("Swiper initialized successfully.");
    } else {
        console.error("Swiper is not defined! Check script loading order.");
    }

    // Navbar Hamburger Toggle
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".navbar-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    } else {
        console.warn("Hamburger menu elements not found.");
    }
});
