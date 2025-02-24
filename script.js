function showAlert() {
    alert("Hello! Welcome to our interactive game UI!");
}

document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you for your feedback!");
});

// Modal functionality
document.getElementById("neon_button").addEventListener("click", function() {
    document.getElementById("group-members").style.display = "block";
});

document.querySelector(".close-btn").addEventListener("click", function() {
    document.getElementById("group-members").style.display = "none";
});

// Close modal when clicking outside
window.addEventListener("click", function(event) {
    if (event.target === document.getElementById("group-members")) {
        document.getElementById("group-members").style.display = "none";
    }
});

document.addEventListener("DOMContentLoaded", function () {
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
});

