// Loader

window.addEventListener("load",()=>{
setTimeout(()=>{
document.getElementById("loader").style.display="none";
},1000);
});

// Theme

const themeBtn =
document.getElementById("themeToggle");

themeBtn.onclick=()=>{
document.body.classList.toggle("light");
};

// Mobile Menu

const hamburger =
document.querySelector(".hamburger");

const nav =
document.querySelector(".nav-links");

hamburger.onclick=()=>{
nav.classList.toggle("show");
};

// Typing Effect

const roles=[
"Full Stack Developer",
"Frontend Engineer",
"React Developer",
"UI Designer"
];

let roleIndex=0;
let charIndex=0;

function type(){
let current=roles[roleIndex];

document.getElementById("typing")
.textContent=
current.slice(0,charIndex++);

if(charIndex>current.length){
charIndex=0;
roleIndex=(roleIndex+1)%roles.length;
}

setTimeout(type,150);
}

type();

// Scroll Progress

window.addEventListener("scroll",()=>{

const winScroll=
document.documentElement.scrollTop;

const height=
document.documentElement.scrollHeight-
document.documentElement.clientHeight;

document.getElementById("progressBar")
.style.width=
(winScroll/height)*100+"%";

});

// Intersection Observer

const observer =
new IntersectionObserver(entries=>{

entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show");
}
});

});

document.querySelectorAll(".fade")
.forEach(el=>observer.observe(el));

// Project Filter

const filterBtns =
document.querySelectorAll("[data-filter]");

filterBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

let filter=btn.dataset.filter;

document.querySelectorAll(".project-card")
.forEach(card=>{

if(filter==="all" ||
card.classList.contains(filter)){
card.style.display="block";
}
else{
card.style.display="none";
}

});

});

});

// Music Player

const songs=[
{
title:"Track 1",
src:"music/song1.mp3"
},
{
title:"Track 2",
src:"music/song2.mp3"
},
{
title:"Track 3",
src:"music/song3.mp3"
}
];

const audio=
document.getElementById("audio");

const playlist=
document.getElementById("playlist");

let current=0;

songs.forEach((song,index)=>{
const li=document.createElement("li");
li.textContent=song.title;

li.onclick=()=>{
loadSong(index);
audio.play();
};

playlist.appendChild(li);
});

function loadSong(index){

current=index;

audio.src=songs[index].src;

document.getElementById("songTitle")
.textContent=songs[index].title;

document.querySelectorAll("#playlist li")
.forEach(li=>li.classList.remove("active-track"));

playlist.children[index]
.classList.add("active-track");

}

loadSong(0);

document.getElementById("play")
.onclick=()=>{
audio.paused?
audio.play():
audio.pause();
};

document.getElementById("next")
.onclick=()=>{
loadSong((current+1)%songs.length);
audio.play();
};

document.getElementById("prev")
.onclick=()=>{
loadSong(
(current-1+songs.length)%songs.length
);
audio.play();
};

audio.addEventListener("timeupdate",()=>{

document.getElementById("progress")
.value=
(audio.currentTime/audio.duration)*100;

});

document.getElementById("progress")
.oninput=e=>{
audio.currentTime=
(e.target.value/100)*audio.duration;
};

document.getElementById("volume")
.oninput=e=>{
audio.volume=e.target.value;
};

audio.addEventListener("ended",()=>{

if(document.getElementById("loop").checked){
loadSong((current+1)%songs.length);
audio.play();
}

});

// Contact Form

document.getElementById("contactForm")
.addEventListener("submit",e=>{

e.preventDefault();

const name=
document.getElementById("name").value.trim();

const email=
document.getElementById("email").value.trim();

const subject=
document.getElementById("subject").value.trim();

const message=
document.getElementById("message").value.trim();

const emailRegex=
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!name || !email || !subject || !message){
alert("All fields required");
return;
}

if(!emailRegex.test(email)){
alert("Invalid email");
return;
}

alert("Message Sent Successfully");

e.target.reset();

});

// Back To Top

document.getElementById("topBtn")
.onclick=()=>{
window.scrollTo({
top:0,
behavior:"smooth"
});
};

// Active Navigation

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let currentSection="";

sections.forEach(section=>{

const top=
section.offsetTop-200;

if(scrollY>=top){
currentSection=section.id;
}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(
link.getAttribute("href")
===`#${currentSection}`
){
link.classList.add("active");
}

});

});