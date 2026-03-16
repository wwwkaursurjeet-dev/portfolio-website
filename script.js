// TYPING ANIMATION
const text = [
"Full Stack Developer",
"Website Designer",
"JavaScript Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

document.querySelector(".typing").textContent = letter;

if(letter.length === currentText.length){
count++;
index = 0;
}

setTimeout(type,150);

}

type();


// MOBILE MENU
const menu = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");

if(menu){
menu.addEventListener("click", () => {
navMenu.classList.toggle("active");
});
}


// SKILL BAR ANIMATION
const skillsSection = document.querySelector(".skills");
const skillBars = document.querySelectorAll(".skill-level");

window.addEventListener("scroll", () => {

if(!skillsSection) return;

const sectionTop = skillsSection.getBoundingClientRect().top;
const triggerPoint = window.innerHeight - 100;

if(sectionTop < triggerPoint){

skillBars.forEach(bar => {
bar.style.width = bar.classList.contains("html") ? "95%" :
bar.classList.contains("css") ? "90%" :
bar.classList.contains("js") ? "85%" :
bar.classList.contains("react") ? "80%" :
"75%";
});

}

});


// SMOOTH SCROLL
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
link.addEventListener("click", function(e){

const target = document.querySelector(this.getAttribute("href"));

if(target){
e.preventDefault();
target.scrollIntoView({
behavior: "smooth"
});
}

});
});


// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){

reveals.forEach(el => {

const windowHeight = window.innerHeight;
const elementTop = el.getBoundingClientRect().top;

if(elementTop < windowHeight - 100){
el.classList.add("active");
}

});

}

window.addEventListener("scroll", revealOnScroll);


// STICKY PROJECT PREVIEW
const items = document.querySelectorAll(".project-item");
const preview = document.getElementById("projectImage");

items.forEach(item => {

item.addEventListener("mouseenter", () => {

const img = item.getAttribute("data-img");

if(preview){
preview.src = img;
}

});

});


// ACTIVE NAVBAR HIGHLIGHT
const sections = document.querySelectorAll("section");
const navLinksHighlight = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop;

if (window.scrollY >= sectionTop - 150) {
current = section.getAttribute("id");
}

});

navLinksHighlight.forEach(link => {

link.classList.remove("active");

if (link.getAttribute("href") === "#" + current) {
link.classList.add("active");
}

});

});


// CHARTS (only run if charts exist)

const skillsCanvas = document.getElementById("skillsChart");
const projectsCanvas = document.getElementById("projectsChart");

if(skillsCanvas){

new Chart(skillsCanvas,{
type:'bar',
data:{
labels:['HTML','CSS','JS','React','Node'],
datasets:[{
data:[95,90,85,80,75],
backgroundColor:'#ff7a18',
borderRadius:8
}]
},
options:{
plugins:{
legend:{display:false}
},
scales:{
y:{display:false},
x:{grid:{display:false}}
}
}
});

}


if(projectsCanvas){

new Chart(projectsCanvas,{
type:'doughnut',
data:{
labels:['Business','E-commerce','UI'],
datasets:[{
data:[40,35,25],
backgroundColor:[
'#ff7a18',
'#ffb347',
'#ff3c78'
],
borderWidth:0
}]
},
options:{
cutout:'65%',
plugins:{
legend:{
position:'bottom'
}
}
}
});

}
let chartsLoaded = false;

function loadCharts(){

if(chartsLoaded) return;

const skillsCanvas = document.getElementById("skillsChart");
const projectsCanvas = document.getElementById("projectsChart");

if(!skillsCanvas || !projectsCanvas) return;

chartsLoaded = true;


// SKILLS BAR CHART
new Chart(skillsCanvas,{
type:'bar',
data:{
labels:['HTML','CSS','JS','React','Node'],
datasets:[{
data:[95,90,85,80,75],
backgroundColor:'#ff7a18',
borderRadius:8
}]
},
options:{
animation:{
duration:2000
},
plugins:{
legend:{display:false}
},
scales:{
y:{display:false},
x:{grid:{display:false}}
}
}
});


// PROJECT DOUGHNUT CHART
new Chart(projectsCanvas,{
type:'doughnut',
data:{
labels:['Business','E-commerce','UI'],
datasets:[{
data:[40,35,25],
backgroundColor:[
'#ff7a18',
'#ffb347',
'#ff3c78'
],
borderWidth:0
}]
},
options:{
cutout:'65%',
animation:{
animateRotate:true,
duration:2000
},
plugins:{
legend:{position:'bottom'}
}
}
});

}


window.addEventListener("scroll",()=>{

const dashboard = document.querySelector(".dashboard");

if(!dashboard) return;

const position = dashboard.getBoundingClientRect().top;

if(position < window.innerHeight - 100){
loadCharts();
}

});
