// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.onclick = () => {

    navbar.classList.toggle("active");

};

// =========================
// CLOSE MENU WHEN CLICK LINK
// =========================

document.querySelectorAll(".navbar a").forEach(link => {

    link.onclick = () => {

        navbar.classList.remove("active");

    };

});

// =========================
// TYPING TEXT EFFECT
// =========================

const words = [

    "Full Stack Developer",
    "Web Developer",
    "Programmer",
    "Problem Solver"

];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let currentChar = "";
let isDeleting = false;

const typingText = document.querySelector(".typing-text");

function typeEffect() {

    currentWord = words[wordIndex];

    if (isDeleting) {

        currentChar = currentWord.substring(0, charIndex--);

    } else {

        currentChar = currentWord.substring(0, charIndex++);

    }

    typingText.textContent = currentChar;

    let speed = isDeleting ? 80 : 120;

    // WORD COMPLETE

    if (!isDeleting && charIndex === currentWord.length) {

        speed = 1500;
        isDeleting = true;

    }

    // DELETE COMPLETE

    else if (isDeleting && charIndex === 0) {

        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 300;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();

// =========================
// HEADER SHADOW ON SCROLL
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    header.classList.toggle("sticky", window.scrollY > 100);

});

// =========================
// SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const top = window.scrollY;
        const offset = section.offsetTop - 150;
        const height = section.offsetHeight;

        if (top >= offset && top < offset + height) {

            section.classList.add("show");

        }

    });

});

// =========================
// BUTTON RIPPLE EFFECT
// =========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("mousemove", e => {

        const x = e.pageX - button.offsetLeft;
        const y = e.pageY - button.offsetTop;

        button.style.setProperty('--x', x + 'px');
        button.style.setProperty('--y', y + 'px');

    });

});

// =========================
// CONSOLE MESSAGE
// =========================

console.log(

    "%cWelcome to Adhira Portfolio 🚀",
    "color:#00e5ff; font-size:20px; font-weight:bold;"

);