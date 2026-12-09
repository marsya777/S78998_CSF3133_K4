/* ===== Automatic slideshow ===== */
let slideIndex = 0;
function showSlides() {
  let slides = document.getElementsByClassName("slide");   // Error 3 fixed: correct class name
  // Hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  // Go back to the first slide after the last one
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].style.display = "block";           // Errors 4 and 5 fixed: arrays start at 0
  setTimeout(showSlides, 3000);                             // Error 6 fixed: pass the function, do not call it
}
showSlides();

/* ===== Progress bar with percentage, Reset and full message ===== */
let progress = 0;
const joinBtn = document.getElementById("join");            // Error 7 fixed: id is "join"
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const barBox = document.getElementById("barBox");
const percentText = document.getElementById("percent");
const fullMsg = document.getElementById("fullMsg");

// Update the bar width, the percentage text and the button state
function updateProgress() {
  bar.style.width = progress + "%";                         // Error 9 fixed: add the % unit
  percentText.textContent = progress + "%";
  barBox.setAttribute("aria-valuenow", progress);
  if (progress >= 100) {
    fullMsg.textContent = "Registration full!";
    joinBtn.disabled = true;                                // disable Join when full
  } else {
    fullMsg.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {                                     // Error 8 fixed: stop at 100
    progress += 10;
    updateProgress();
  }
});

// Reset button: set everything back to the start
resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgress();
});

/* ===== FAQ: each question opens and closes independently ===== */
const buttons = document.querySelectorAll(".collapsible");  // Error 10 fixed: class selector needs a dot
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;                   // the answer that follows this button
    if (panel.style.display === "block") {                  // Error 11 fixed: compare with ===
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});
