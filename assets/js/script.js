'use strict';



const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const navbarToggler = document.querySelector("[data-nav-toggler]");

navbarToggler.addEventListener("click", function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
});

for (let i = 0; i < navbarLinks.length; i++) {
  navbarLinks[i].addEventListener("click", function () {
    navbar.classList.remove("active");
    navbarToggler.classList.remove("active");
  });
}



/**
 * search toggle
 */

const searchTogglers = document.querySelectorAll("[data-search-toggler]");
const searchBox = document.querySelector("[data-search-box]");

for (let i = 0; i < searchTogglers.length; i++) {
  searchTogglers[i].addEventListener("click", function () {
    searchBox.classList.toggle("active");
  });
}



/**
 * header
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 200) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * upcoming release countdown
 * NEW FEATURE
 */

document.addEventListener("DOMContentLoaded", function () {
  const releaseDate = new Date("2026-12-25T00:00:00").getTime();

  const releaseDays = document.getElementById("release-days");
  const releaseHours = document.getElementById("release-hours");
  const releaseMinutes = document.getElementById("release-minutes");
  const releaseSeconds = document.getElementById("release-seconds");

  function updateReleaseCountdown() {
    const now = new Date().getTime();
    const distance = releaseDate - now;

    if (!releaseDays || !releaseHours || !releaseMinutes || !releaseSeconds) {
      console.log("Countdown IDs are missing. Check your HTML IDs.");
      return;
    }

    if (distance <= 0) {
      releaseDays.textContent = "00";
      releaseHours.textContent = "00";
      releaseMinutes.textContent = "00";
      releaseSeconds.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    releaseDays.textContent = String(days).padStart(2, "0");
    releaseHours.textContent = String(hours).padStart(2, "0");
    releaseMinutes.textContent = String(minutes).padStart(2, "0");
    releaseSeconds.textContent = String(seconds).padStart(2, "0");
  }

  updateReleaseCountdown();
  setInterval(updateReleaseCountdown, 1000);
});