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
    if (index >= slides.length) currentIndex = 0;
    if (index < 0) currentIndex = slides.length - 1;
    document.querySelector(".image-slider").style.transform = `translateX(${-currentIndex * 100}%)`;
}
function nextSlide() { currentIndex++; showSlide(currentIndex); }
function prevSlide() { currentIndex--; showSlide(currentIndex); }
