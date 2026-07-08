/*======================================================
KIRINYA COU SS - WEBSITE SCRIPT
======================================================*/

/*==========================
MOBILE MENU TOGGLE
==========================*/

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if(menuBtn){
menuBtn.addEventListener("click", () => {
navLinks.classList.toggle("active");
});
}

/*==========================
DARK / LIGHT MODE TOGGLE
==========================*/

const themeToggle = document.getElementById("themeToggle");

if(themeToggle){
themeToggle.addEventListener("click", () => {
document.body.classList.toggle("light");

let icon = themeToggle.querySelector("i");

if(document.body.classList.contains("light")){
icon.classList.remove("fa-moon");
icon.classList.add("fa-sun");
}else{
icon.classList.remove("fa-sun");
icon.classList.add("fa-moon");
}
});
}

/*==========================
SECTION SCROLL REVEAL
==========================*/

const sections = document.querySelectorAll("section");

const revealSections = () => {
sections.forEach(sec => {
const top = sec.getBoundingClientRect().top;
const trigger = window.innerHeight * 0.85;

if(top < trigger){
sec.classList.add("show");
}
});
};

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

/*==========================
COUNTER ANIMATION
==========================*/

const counters = document.querySelectorAll(".stat h2");

let started = false;

const runCounters = () => {
counters.forEach(counter => {
const target = +counter.getAttribute("data-count");
let count = 0;

const step = target / 100;

const update = () => {
count += step;

if(count < target){
counter.innerText = Math.floor(count);
requestAnimationFrame(update);
}else{
counter.innerText = target;
}
};

update();
});
};

window.addEventListener("scroll", () => {
const stats = document.querySelector(".stats");

if(!stats) return;

const rect = stats.getBoundingClientRect();

if(rect.top < window.innerHeight && !started){
started = true;
runCounters();
}
});

/*==========================
SMOOTH SCROLL FOR LINKS
==========================*/

document.querySelectorAll("a[href^='#']").forEach(link => {
link.addEventListener("click", function(e){
e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if(target){
target.scrollIntoView({
behavior:"smooth"
});
}
});
});

/*==========================
NAVBAR SCROLL EFFECT
==========================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
if(window.scrollY > 50){
navbar.style.background = "rgba(0,0,0,.6)";
}else{
navbar.style.background = "rgba(255,255,255,.08)";
}
});