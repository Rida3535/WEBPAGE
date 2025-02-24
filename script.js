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

let startX = 0;
let currentIndex = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;
const slider = document.querySelector(".slider");

// Button navigation
document.querySelector(".prev").addEventListener("click", () => moveSlide(-1));
document.querySelector(".next").addEventListener("click", () => moveSlide(1));

// Touch gestures for mobile
slider.addEventListener("touchstart", handleTouchStart, false);
slider.addEventListener("touchmove", handleTouchMove, false);
slider.addEventListener("touchend", handleTouchEnd, false);

function handleTouchStart(event) {
    startX = event.touches[0].clientX;
}

function handleTouchMove(event) {
    let moveX = event.touches[0].clientX;
    let diff = moveX - startX;
    slider.style.transform = `translateX(${diff - currentIndex * 100}%)`;
}

function handleTouchEnd(event) {
    let endX = event.changedTouches[0].clientX;
    let diff = startX - endX;

    if (diff > 50) {
        moveSlide(1); // Swipe Left → Next Slide
    } else if (diff < -50) {
        moveSlide(-1); // Swipe Right → Previous Slide
    } else {
        slider.style.transform = `translateX(-${currentIndex * 100}%)`; // Reset if no major swipe
    }
}

function moveSlide(direction) {
    currentIndex = (currentIndex + direction + totalSlides) % totalSlides;
    slider.style.transition = "transform 0.5s ease-in-out";
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}
