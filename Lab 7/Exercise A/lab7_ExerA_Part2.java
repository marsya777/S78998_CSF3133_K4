<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>EcoKampus Volunteer Day</title>
<!-- Step 8: CSS and JavaScript are now in external files -->
<link rel="stylesheet" href="lab7_ExerA.css">
</head>
<body>
<!--
Errors found in the given code (line numbers refer to the given code):
Error 1 (Line 8): .banner has position static, so the absolute banner text is not placed on the image. Changed to position relative.
Error 2 (Line 12): background-color rgb(0, 0, 0) is solid black, not transparent. Changed to rgba(0, 0, 0, 0.5).
Error 3 (Line 39): getElementsByClassName("slides") uses the wrong class name. The class is "slide".
Error 4 (Line 44): slideIndex is reset to 1 (1-based) but array positions start at 0, so the counter and the array do not match.
Error 5 (Line 45): slides[slideIndex] is out of range on the last slide (undefined). Changed to slides[slideIndex - 1].
Error 6 (Line 46): setTimeout(showSlides(), 3000) calls the function immediately and loops forever. Changed to setTimeout(showSlides, 3000).
Error 7 (Line 51): getElementById("Join") has the wrong case. The id is "join".
Error 8 (Line 52): progress <= 100 allows the bar to go past 100 percent. Changed to progress < 100.
Error 9 (Line 54): style.width = progress has no unit. Changed to progress + "%".
Error 10 (Line 58): querySelector("collapsible") is missing the dot for a class selector. Changed to ".collapsible".
Error 11 (Line 61): the single equals sign assigns a value instead of comparing. Changed to the strict comparison ===.
-->

<!-- Step 5: vertical side navigation fixed on the left -->
<nav class="sidenav" aria-label="Page sections">
  <a href="#home">Home</a>
  <a href="#gallery">Gallery</a>
  <a href="#progress">Progress</a>
  <a href="#faq">FAQ</a>
</nav>

<div class="main-content">

  <!-- Banner with transparent text placed on the image -->
  <section id="home">
    <div class="banner">
      <img src="studentcleaningbeach.jpg" alt="Students cleaning the beach">
      <h1 class="banner-text">EcoKampus Volunteer Day</h1>
    </div>
  </section>

  <!-- Automatic slideshow -->
  <section id="gallery">
    <h2>Photo Gallery</h2>
    <div class="slide"><img src="beachcleanup.jpg" alt="Beach clean-up"></div>
    <div class="slide"><img src="treeplanting.jpg" alt="Tree planting"></div>
    <div class="slide"><img src="recyclingbooth.jpg" alt="Recycling booth"></div>
  </section>

  <!-- Step 6: progress bar with percentage text, Reset button and full message -->
  <section id="progress">
    <h2>Volunteer Registration Progress</h2>
    <div class="progress-container" role="progressbar" aria-label="Volunteer registration progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="barBox">
      <div class="progress-bar" id="bar"></div>
    </div>
    <p id="percent">0%</p>
    <p id="fullMsg" class="full-msg"></p>
    <button type="button" id="join">Join as Volunteer</button>
    <button type="button" id="reset">Reset</button>
  </section>

  <!-- Step 7: FAQ with three questions that open and close independently -->
  <section id="faq">
    <h2>Frequently Asked Questions</h2>
    <button type="button" class="collapsible">Who can join?</button>
    <div class="content"><p>All UMT students are welcome.</p></div>
    <button type="button" class="collapsible">What should I bring?</button>
    <div class="content"><p>Bring a water bottle, a hat and a pair of gloves. Bags and tools are provided.</p></div>
    <button type="button" class="collapsible">What time does the event start?</button>
    <div class="content"><p>Registration opens at 8:00 am and the clean-up starts at 8:30 am.</p></div>
  </section>

</div>

<script src="lab7_ExerA.js"></script>
</body>
</html>
