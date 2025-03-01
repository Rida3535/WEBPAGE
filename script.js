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

    particlesJS("particles-js-1", {
        particles: {
            number: {
                value: 50, // Number of particles
                density: {
                    enable: true,
                    value_area: 800, // Area covered by particles
                },
            },
            color: {
                value: "#00836B", // Particle color (matches your theme)
            },
            shape: {
                type: "circle", // Particle shape
            },
            opacity: {
                value: 0.5, // Particle opacity
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false,
                },
            },
            size: {
                value: 3, // Particle size
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false,
                },
            },
            line_linked: {
                enable: true,
                distance: 150, // Distance between linked particles
                color: "#00836B", // Line color
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 2, // Particle movement speed
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                },
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse", // Repulse particles on hover
                },
                onclick: {
                    enable: true,
                    mode: "push", // Push particles on click
                },
                resize: true,
            },
        },
        retina_detect: true,
    });
    
    particlesJS("particles-js-2", {
        particles: {
            number: {
                value: 50, // Number of particles
                density: {
                    enable: true,
                    value_area: 800, // Area covered by particles
                },
            },
            color: {
                value: "#00836B", // Particle color (matches your theme)
            },
            shape: {
                type: "circle", // Particle shape
            },
            opacity: {
                value: 0.5, // Particle opacity
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false,
                },
            },
            size: {
                value: 3, // Particle size
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false,
                },
            },
            line_linked: {
                enable: true,
                distance: 150, // Distance between linked particles
                color: "#00836B", // Line color
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 2, // Particle movement speed
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                },
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse", // Repulse particles on hover
                },
                onclick: {
                    enable: true,
                    mode: "push", // Push particles on click
                },
                resize: true,
            },
        },
        retina_detect: true,
    });
    
    particlesJS("particles-js-3", {
        particles: {
            number: {
                value: 50, // Number of particles
                density: {
                    enable: true,
                    value_area: 800, // Area covered by particles
                },
            },
            color: {
                value: "#00836B", // Particle color (matches your theme)
            },
            shape: {
                type: "circle", // Particle shape
            },
            opacity: {
                value: 0.5, // Particle opacity
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false,
                },
            },
            size: {
                value: 3, // Particle size
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false,
                },
            },
            line_linked: {
                enable: true,
                distance: 150, // Distance between linked particles
                color: "#00836B", // Line color
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 2, // Particle movement speed
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                },
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse", // Repulse particles on hover
                },
                onclick: {
                    enable: true,
                    mode: "push", // Push particles on click
                },
                resize: true,
            },
        },
        retina_detect: true,
    });
    
    particlesJS("particles-js-4", {
        particles: {
            number: {
                value: 50, // Number of particles
                density: {
                    enable: true,
                    value_area: 800, // Area covered by particles
                },
            },
            color: {
                value: "#00836B", // Particle color (matches your theme)
            },
            shape: {
                type: "circle", // Particle shape
            },
            opacity: {
                value: 0.5, // Particle opacity
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false,
                },
            },
            size: {
                value: 3, // Particle size
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false,
                },
            },
            line_linked: {
                enable: true,
                distance: 150, // Distance between linked particles
                color: "#00836B", // Line color
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 2, // Particle movement speed
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                },
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse", // Repulse particles on hover
                },
                onclick: {
                    enable: true,
                    mode: "push", // Push particles on click
                },
                resize: true,
            },
        },
        retina_detect: true,
    });
    
    particlesJS("particles-js-5", {
        particles: {
            number: {
                value: 50, // Number of particles
                density: {
                    enable: true,
                    value_area: 800, // Area covered by particles
                },
            },
            color: {
                value: "#00836B", // Particle color (matches your theme)
            },
            shape: {
                type: "circle", // Particle shape
            },
            opacity: {
                value: 0.5, // Particle opacity
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false,
                },
            },
            size: {
                value: 3, // Particle size
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false,
                },
            },
            line_linked: {
                enable: true,
                distance: 150, // Distance between linked particles
                color: "#00836B", // Line color
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 2, // Particle movement speed
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                },
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse", // Repulse particles on hover
                },
                onclick: {
                    enable: true,
                    mode: "push", // Push particles on click
                },
                resize: true,
            },
        },
        retina_detect: true,
    });
    
    particlesJS("particles-js-6", {
        particles: {
            number: {
                value: 50, // Number of particles
                density: {
                    enable: true,
                    value_area: 800, // Area covered by particles
                },
            },
            color: {
                value: "#00836B", // Particle color (matches your theme)
            },
            shape: {
                type: "circle", // Particle shape
            },
            opacity: {
                value: 0.5, // Particle opacity
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false,
                },
            },
            size: {
                value: 3, // Particle size
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false,
                },
            },
            line_linked: {
                enable: true,
                distance: 150, // Distance between linked particles
                color: "#00836B", // Line color
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 2, // Particle movement speed
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                },
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse", // Repulse particles on hover
                },
                onclick: {
                    enable: true,
                    mode: "push", // Push particles on click
                },
                resize: true,
            },
        },
        retina_detect: true,
    });
    
    particlesJS("particles-js-7", {
        particles: {
            number: {
                value: 50, // Number of particles
                density: {
                    enable: true,
                    value_area: 800, // Area covered by particles
                },
            },
            color: {
                value: "#00836B", // Particle color (matches your theme)
            },
            shape: {
                type: "circle", // Particle shape
            },
            opacity: {
                value: 0.5, // Particle opacity
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false,
                },
            },
            size: {
                value: 3, // Particle size
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 0.1,
                    sync: false,
                },
            },
            line_linked: {
                enable: true,
                distance: 150, // Distance between linked particles
                color: "#00836B", // Line color
                opacity: 0.4,
                width: 1,
            },
            move: {
                enable: true,
                speed: 2, // Particle movement speed
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                },
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse", // Repulse particles on hover
                },
                onclick: {
                    enable: true,
                    mode: "push", // Push particles on click
                },
                resize: true,
            },
        },
        retina_detect: true,
    });
});