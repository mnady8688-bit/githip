// ================================
// 1. Select HTML Elements
// ================================

const backToTop = document.getElementById("backToTop");

const contactForm = document.getElementById("contactForm");

const formFeedback = document.getElementById("formFeedback");

const navLinks = document.querySelectorAll(".navbar .nav-link");

const sections = document.querySelectorAll("main section");


// Display Current Year

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// ================================
// 2. Back To Top Button
// ================================

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

    updateScrollSpy();

});


// Scroll to Top

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ================================
// 3. Custom ScrollSpy
// ================================

function updateScrollSpy() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 130;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

}


// ================================
// 4. Contact Form Feedback
// ================================

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    if (name === "" || email === "" || message === "") {

        formFeedback.textContent =
            "Please fill in all fields.";

        formFeedback.style.color = "#dc3545";

        return;

    }


    formFeedback.textContent =
        "Thank you " + name + "! Your message is ready.";

    formFeedback.style.color = "#198754";


    contactForm.reset();

});