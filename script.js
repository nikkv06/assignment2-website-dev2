// Mobile menu button
const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("open");
    });
}

// Open popup boxes
const popupButtons = document.querySelectorAll("[data-popup]");

popupButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const popupId = button.getAttribute("data-popup");
        const popup = document.getElementById(popupId);

        if (popup) {
            popup.classList.add("active");
        }
    });
});

// Close popup boxes
const popups = document.querySelectorAll(".popup");
const closeButtons = document.querySelectorAll(".close-popup");

closeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        button.closest(".popup").classList.remove("active");
    });
});

popups.forEach(function (popup) {
    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            popup.classList.remove("active");
        }
    });
});

// Contact form message
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        formMessage.style.display = "block";
        contactForm.reset();
    });
}
