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

    // Navbar Hamburger Toggle (Fixed)
        const hamburger = document.querySelector(".hamburger");
        const navbarLinks = document.querySelector(".navbar-links");
    
        hamburger.addEventListener("click", function () {
            navbarLinks.classList.toggle("active");
        });
    

    // Team Members Modal
    const teamMembersBtn = document.getElementById("teamMembersBtn");
    const teamMembersModal = document.getElementById("teamMembersModal");
    const closeBtn = document.querySelector(".close-btn");

    if (teamMembersBtn && teamMembersModal && closeBtn) {
        teamMembersBtn.addEventListener("click", function () {
            teamMembersModal.style.display = "flex";
        });

        closeBtn.addEventListener("click", function () {
            teamMembersModal.style.display = "none";
        });

        window.addEventListener("click", function (event) {
            if (event.target === teamMembersModal) {
                teamMembersModal.style.display = "none";
            }
        });
    } else {
        console.warn("Team Members modal elements not found.");
    }

    // Image COntainer Section
    const video = document.getElementById("flowchartVideo");

    function checkVisibility() {
        let rect = video.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            video.play();
            video.classList.add("playing");
        } else {
            video.pause();
            video.classList.remove("playing");
        }
    }    

    window.addEventListener("scroll", checkVisibility);
    checkVisibility(); // Check on page load
});