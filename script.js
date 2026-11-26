
/* =========================================================
   RAHULDEV NAYAK - PORTFOLIO JAVASCRIPT
   Premium Light Portfolio
========================================================= */

"use strict";


/* =========================================================
   DOM ELEMENTS
========================================================= */

const header = document.getElementById("header");

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-links a");

const backToTop = document.getElementById("backToTop");

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

const typingElement = document.querySelector(".typing-text");


/* =========================================================
   FOOTER YEAR
========================================================= */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

function openMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }

    navLinks.classList.add("open");

    menuToggle.classList.add("active");

    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");

}


function closeMenu() {

    if (!menuToggle || !navLinks) {
        return;
    }

    navLinks.classList.remove("open");

    menuToggle.classList.remove("active");

    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");

}


function toggleMenu() {

    if (!navLinks) {
        return;
    }

    if (navLinks.classList.contains("open")) {

        closeMenu();

    } else {

        openMenu();

    }

}


if (menuToggle) {

    menuToggle.addEventListener("click", toggleMenu);

}


/* Close menu when navigation link clicked */

navItems.forEach(link => {

    link.addEventListener("click", () => {

        closeMenu();

    });

});


/* Close menu on Escape */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMenu();

    }

});


/* Close mobile menu when desktop layout is restored */

window.addEventListener("resize", () => {

    if (window.innerWidth > 850) {

        closeMenu();

    }

});


/* =========================================================
   SMOOTH SCROLL
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const targetElement = document.querySelector(targetId);

        if (!targetElement) {
            return;
        }

        event.preventDefault();

        targetElement.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});


/* =========================================================
   HEADER SCROLL EFFECT
========================================================= */

function updateHeader() {

    if (!header) {
        return;
    }

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

const sections = document.querySelectorAll("main section[id]");


function updateActiveNavigation() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 180;

    sections.forEach(section => {

        if (scrollPosition >= section.offsetTop) {

            currentSection = section.id;

        }

    });


    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

updateActiveNavigation();


/* =========================================================
   TYPING ANIMATION
========================================================= */

if (typingElement) {

    const words = [

        "Full Stack Python Developer",

        "Aspiring Software Engineer",

        "Python Developer",

        "Web Developer"

    ];


    let wordIndex = 0;

    let characterIndex = 0;

    let isDeleting = false;

    let typingSpeed = 100;


    function typeEffect() {

        const currentWord = words[wordIndex];

        if (!isDeleting) {

            typingElement.textContent =
                currentWord.substring(0, characterIndex + 1);

            characterIndex++;

            typingSpeed = 100;

            if (characterIndex >= currentWord.length) {

                isDeleting = true;

                typingSpeed = 1500;

            }

        } else {

            typingElement.textContent =
                currentWord.substring(0, characterIndex - 1);

            characterIndex--;

            typingSpeed = 50;

            if (characterIndex <= 0) {

                isDeleting = false;

                wordIndex = (wordIndex + 1) % words.length;

                typingSpeed = 400;

            }

        }

        setTimeout(typeEffect, typingSpeed);

    }


    typeEffect();

}


/* =========================================================
   SCROLL REVEAL ANIMATION
========================================================= */

const revealElements = document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        }

    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

}


/* =========================================================
   SKILLS ANIMATION
========================================================= */

const skillBars = document.querySelectorAll(".skill-progress");


if ("IntersectionObserver" in window) {

    const skillObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const skillBar = entry.target;

                    const width = skillBar.getAttribute("data-width");

                    if (width) {

                        skillBar.style.width = width;

                    }

                    observer.unobserve(skillBar);

                }

            });

        },

        {

            threshold: 0.3

        }

    );


    skillBars.forEach(bar => {

        skillObserver.observe(bar);

    });

} else {

    skillBars.forEach(bar => {

        bar.style.width = bar.getAttribute("data-width");

    });

}


/* =========================================================
   BACK TO TOP
========================================================= */

function updateBackToTop() {

    if (!backToTop) {
        return;
    }

    if (window.scrollY > 450) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

}


window.addEventListener("scroll", updateBackToTop, {
    passive: true
});

updateBackToTop();


if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================================
   CONTACT FORM
   Opens user's email application.
   Does NOT directly send email.
========================================================= */

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const nameInput = document.getElementById("name");

        const emailInput = document.getElementById("email");

        const messageInput = document.getElementById("message");


        if (!nameInput || !emailInput || !messageInput) {

            return;

        }


        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const message = messageInput.value.trim();


        if (!name || !email || !message) {

            if (formMessage) {

                formMessage.textContent =
                    "Please complete all fields.";

            }

            return;

        }


        if (!emailInput.checkValidity()) {

            if (formMessage) {

                formMessage.textContent =
                    "Please enter a valid email address.";

            }

            emailInput.focus();

            return;

        }


        const subject = encodeURIComponent(
            "Portfolio Contact - " + name
        );


        const body = encodeURIComponent(

            "Hello Rahuldev,\n\n" +

            "Name: " + name + "\n" +

            "Email: " + email + "\n\n" +

            "Message:\n" + message + "\n\n" +

            "Sent from your portfolio website."

        );


        const recipient = "Rahuldevnayak37@gmail.com";


        const mailtoURL =

            "mailto:" + recipient +

            "?subject=" + subject +

            "&body=" + body;


        if (formMessage) {

            formMessage.textContent =
                "Opening your email application...";

        }


        window.location.href = mailtoURL;


    });

}


/* =========================================================
   IMAGE VALIDATION
========================================================= */

const profileImages = document.querySelectorAll(
    ".hero-image-wrapper img, .about-image img"
);


profileImages.forEach(image => {

    image.addEventListener("error", () => {

        console.error(
            "Portfolio image could not be loaded:",
            image.getAttribute("src")
        );

    });

});


/* =========================================================
   INITIALIZATION
========================================================= */

console.log("Portfolio JavaScript loaded successfully.");

console.log("Premium Light Portfolio initialized.");

