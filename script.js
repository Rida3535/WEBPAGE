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

let currentIndex = 0;

function showSlide(index) {
    const slides = document.querySelectorAll(".slide");
    const slider = document.querySelector(".image-slider");

    if (slides.length === 0) return; // Prevent errors if no slides exist

    // Ensure index wraps around
    if (index >= slides.length) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = slides.length - 1;
    } else {
        currentIndex = index;
    }

    // Move the slider
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Ensure these functions are correctly linked to the buttons
document.querySelector(".left").addEventListener("click", function () {
    prevSlide();
});

document.querySelector(".right").addEventListener("click", function () {
    nextSlide();
});

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

// Auto-slide every 3 seconds
setInterval(nextSlide, 3000);



