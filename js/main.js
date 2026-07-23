/*======================================
  SELECT ELEMENTS
======================================*/

const header = document.getElementById("header");

const menuBtn = document.getElementById("menuBtn");

const nav = document.getElementById("nav");

const themeBtn = document.getElementById("theme");

const scrollTopBtn = document.getElementById("scrollTop");

/*======================================
  MOBILE MENU
======================================*/

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

    menuBtn.classList.toggle("active");

});

/*======================================
  CLOSE MENU AFTER CLICK
======================================*/

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuBtn.classList.remove("active");

    });

});

/*======================================
  HEADER ON SCROLL
======================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/*======================================
  SCROLL TO TOP BUTTON
======================================*/

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollTopBtn.style.display = "flex";

    } else {

        scrollTopBtn.style.display = "none";

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*======================================
  DARK MODE
======================================*/

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

/*======================================
  ACTIVE NAVIGATION
======================================*/

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("#nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 120;

        const sectionHeight =
            section.offsetHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

/*======================================
  SCROLL ANIMATION
======================================*/

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade-up");

}

});

},

{

threshold:.15

}

);

document.querySelectorAll(

".food-card,.offer-card,.feature,.review-card,.gallery-item,.hero-card,.contact-card"

).forEach(el=>{

observer.observe(el);

});

/*======================================
  IMAGE LAZY EFFECT
======================================*/

const images = document.querySelectorAll("img");

images.forEach(img=>{

img.addEventListener("load",()=>{

img.classList.add("loaded");

});

});

/*======================================
  PAGE LOADER
======================================*/

window.addEventListener("load",()=>{

document.body.classList.add("page-loaded");

});

/*======================================
  BUTTON RIPPLE EFFECT
======================================*/

document.querySelectorAll(

".btn,.btn-outline,.add-cart"

).forEach(button=>{

button.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const rect=button.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=(e.clientX-rect.left-size/2)+"px";

ripple.style.top=(e.clientY-rect.top-size/2)+"px";

ripple.classList.add("ripple");

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

/*======================================
  MENU FILTER
======================================*/

const filterButtons = document.querySelectorAll(".menu-filter button");

const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>{

btn.classList.remove("active");

});

button.classList.add("active");

const filter = button.dataset.filter;

foodCards.forEach(card=>{

if(filter==="all"){

card.style.display="block";

}else{

if(card.dataset.category===filter){

card.style.display="block";

}else{

card.style.display="none";

}

}

});

});

});

/*======================================
  SEARCH
======================================*/

const searchInput = document.querySelector("#search");

if(searchInput){

searchInput.addEventListener("keyup",()=>{

const value = searchInput.value.toLowerCase();

foodCards.forEach(card=>{

const title = card.querySelector("h3").innerText.toLowerCase();

if(title.includes(value)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

/*======================================
  HEADER HIDE / SHOW
======================================*/

let lastScroll = 0;

window.addEventListener("scroll",()=>{

const current = window.pageYOffset;

if(current > lastScroll && current > 150){

header.style.transform="translateY(-100%)";

}else{

header.style.transform="translateY(0)";

}

lastScroll = current;

});

/*======================================
  SMOOTH SCROLL
======================================*/

document.querySelectorAll('a[href^="#"]').forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

/*======================================
  MOBILE MENU CLOSE
======================================*/

document.addEventListener("click",(e)=>{

if(!nav.contains(e.target) &&
!menuBtn.contains(e.target)){

nav.classList.remove("active");

menuBtn.classList.remove("active");

}

});

/*======================================
  PARALLAX HERO
======================================*/

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

const offset=window.pageYOffset;

if(hero){

hero.style.backgroundPositionY=
offset*0.4+"px";

}

});

/*======================================
  COUNTER
======================================*/

const counters=document.querySelectorAll(".hero-card h3");

let started=false;

window.addEventListener("scroll",()=>{

const section=document.querySelector(".hero-bottom");

if(!section) return;

if(window.scrollY>=section.offsetTop-500 && !started){

started=true;

counters.forEach(counter=>{

let target=parseInt(counter.innerText.replace(/\D/g,""))||0;

let current=0;

let speed=Math.max(10,Math.floor(target/80));

const timer=setInterval(()=>{

current+=speed;

if(current>=target){

current=target;

clearInterval(timer);

}

counter.innerText=current;

});

});

}

});

/*======================================
  CONSOLE
======================================*/

console.log(

"%c3P4AD Restaurant",

"color:#d62828;font-size:22px;font-weight:bold"

);

console.log(

"Website Developed Successfully."

);