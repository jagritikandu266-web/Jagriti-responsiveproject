// Sticky Navbar

const header = document.getElementById("header");

window.addEventListener("scroll",()=>{

header.classList.toggle("sticky",window.scrollY>80);

});

// Mobile Menu

const menuBtn=document.getElementById("menu-btn");
const menu=document.getElementById("menu");

menuBtn.onclick=()=>{

menu.classList.toggle("show");

};

// Active Navigation

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});