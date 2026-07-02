// ===============================
// Typing Animation
// ===============================

const words = [
  "Software Developer",
  "Python Programmer",
  "AI Enthusiast",
  "Web Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.querySelector(".hero-text h2");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex++);
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = 120;

    if (!isDeleting && charIndex === currentWord.length + 1) {
        speed = 1500;
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// ===============================
// Navbar Active Effect
// ===============================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});


// ===============================
// Hero Image Animation
// ===============================

const profile = document.querySelector(".hero-image img");

setInterval(() => {

    profile.style.transform = "translateY(-10px)";

    setTimeout(() => {

        profile.style.transform = "translateY(0px)";

    }, 1000);

}, 2000);


// ===============================
// Button Click
// ===============================

document.querySelector(".btn").addEventListener("click", function(e){

    e.preventDefault();

    alert("Resume will be added soon!");

});

document.querySelector(".btn2").addEventListener("click", function(e){

    e.preventDefault();

    alert("Thank you for visiting my Portfolio!");

});


// ===============================
// Console Message
// ===============================

console.log("Welcome to Mohan Raj Portfolio 🚀");
// Contact Form

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    contactForm.reset();

});
// Scroll To Top Button

const topBtn = document.getElementById("topBtn");

window.onscroll = function(){

    if(document.documentElement.scrollTop > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

};

topBtn.onclick = function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};
// ================= COUNTER =================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = Math.ceil(target / 80);

        if(count < target){

            counter.innerText = count + increment;

            setTimeout(updateCounter,30);

        }

        else{

            counter.innerText = target + "+";

        }

    };

    updateCounter();

});
// ================= LOADER =================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(function () {

        loader.style.display = "none";

    }, 500);

});