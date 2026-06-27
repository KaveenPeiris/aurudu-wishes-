/* WISH SYSTEM */
const wishes = [
"සුභ අලුත් අවුරුද්දක් වේවා 🌸 <br> இனிய புத்தாண்டு வாழ்த்துக்கள் 🌼",
"සතුටින් පිරි වසරක් 🎊 <br> வளமான வாழ்வு 🌺",
"සිහින සැබෑ වේවා 🌟 <br> கனவுகள் நனவாகட்டும் 💖"
];

const wishEl = document.getElementById("wish");

function generateWish() {
    wishEl.innerHTML = "";
    let name = document.getElementById("name").value;
    let msg = wishes[Math.floor(Math.random()*wishes.length)];

    if(name) msg = `<b>${name}</b>,<br>` + msg;

    let i = 0;
    let cursor = document.createElement("span");
    cursor.className = "cursor";
    cursor.innerHTML = "|";
    wishEl.appendChild(cursor);

    function type() {
        if(i < msg.length){
            let char = msg.charAt(i);
            if(char === '<') {
                // Handle HTML tags
                let tagEnd = msg.indexOf('>', i);
                if(tagEnd !== -1) {
                    let tag = msg.substring(i, tagEnd + 1);
                    wishEl.insertBefore(document.createRange().createContextualFragment(tag), cursor);
                    i = tagEnd + 1;
                } else {
                    wishEl.insertBefore(document.createTextNode(char), cursor);
                    i++;
                }
            } else {
                wishEl.insertBefore(document.createTextNode(char), cursor);
                i++;
            }
            setTimeout(type, 50);
        } else {
            // Typing finished, remove cursor after a delay
            setTimeout(() => {
                if(cursor.parentNode) cursor.parentNode.removeChild(cursor);
            }, 1000);
        }
    }
    type();
}

generateWish();

/* SLIDER */
let slides = document.querySelectorAll(".slide");
let i = 0;
setInterval(()=>{
    slides[i].classList.remove("active");
    i = (i+1)%slides.length;
    slides[i].classList.add("active");
},4000);

/* FIREWORKS */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];

function firework(){
    let x = Math.random()*canvas.width;
    let y = Math.random()*canvas.height/2;

    for(let i=0;i<80;i++){
        particles.push({
            x,y,
            dx:(Math.random()-0.5)*6,
            dy:(Math.random()-0.5)*6,
            life:100,
            color:`hsl(${Math.random()*360},100%,50%)`
        });
    }
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach((p,index)=>{
        ctx.beginPath();
        ctx.arc(p.x,p.y,2,0,Math.PI*2);
        ctx.fillStyle=p.color;
        ctx.fill();

        p.x+=p.dx;
        p.y+=p.dy;
        p.life--;

        if(p.life<=0) particles.splice(index,1);
    });
    requestAnimationFrame(animate);
}

setInterval(firework,1200);
animate();

/* SHARE */
function shareWhatsApp(){
    let text = wishEl.innerText;
    window.open("https://wa.me/?text="+encodeURIComponent(text));
}

function shareFacebook(){
    window.open("https://www.facebook.com/sharer/sharer.php?u="+location.href);
}

/* MUSIC */
const music = document.getElementById("music");
function toggleMusic(){
    if(music.paused) music.play();
    else music.pause();
}

/* KOHA SOUND */
function playKoha(){
    let audio = new Audio("https://www.soundjay.com/nature/bird-1.mp3");
    audio.play();
}

/* UPLOAD BACKGROUND */
document.getElementById("upload").addEventListener("change", function(e){
    let file = e.target.files[0];
    let reader = new FileReader();

    reader.onload = function(){
        document.querySelector(".slider").style.background =
        `url(${reader.result}) center/cover`;
    }
    reader.readAsDataURL(file);
});