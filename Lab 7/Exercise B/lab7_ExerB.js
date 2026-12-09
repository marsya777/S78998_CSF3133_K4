/* ===== Progress bar: 25% for each completed field ===== */
const fields = document.querySelectorAll("#signup input, #signup select");  // name, email, phone, activity
const bar = document.getElementById("bar");
const barBox = document.getElementById("barBox");
const percentText = document.getElementById("percent");
const readyMsg = document.getElementById("readyMsg");

// Count the filled fields and update the bar, the text and the message
function updateProgress() {
  let filled = 0;
  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filled++;
    }
  });
  const percent = filled * 25;               // each field is worth 25%
  bar.style.width = percent + "%";
  percentText.textContent = percent + "%";
  barBox.setAttribute("aria-valuenow", percent);
  readyMsg.textContent = (percent === 100) ? "Ready to submit!" : "";
}

// Update whenever a field changes, so the bar goes up when filled and down when cleared
fields.forEach(function (field) {
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

/* ===== Form submit: show a thank-you message (no server is used) ===== */
const form = document.getElementById("signup");
const thanks = document.getElementById("thanks");
form.addEventListener("submit", function (event) {
  event.preventDefault();                    // stay on the page
  thanks.textContent = "Thank you for joining KampusFit!";
  form.reset();                              // clear the fields
  updateProgress();                          // bar goes back to 0%
});
