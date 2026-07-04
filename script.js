// ==============================
// PASSWORD
// ==============================

const passwordPage = document.getElementById("passwordPage");
const website = document.getElementById("website");

function checkPassword() {

    const password = document.getElementById("password").value;

    if(password === "2008.01.08"){

        passwordPage.style.display = "none";

        website.style.display = "block";

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

        startTyping();

        startReasons();

        createHearts();

    }

    else{

        document.getElementById("wrong").innerHTML =
        "Hmm... Are you really Hurtsaa? 🤨";

        navigator.vibrate?.(200);

    }

}



// ==============================
// SMOOTH SCROLL
// ==============================

function scrollToSection(id){

    document.getElementById(id).scrollIntoView({

        behavior:"smooth"

    });

}



// ==============================
// HERO TYPING
// ==============================

const heroMessage =

`Every year people celebrate your birthday.

But today...

I wanted to celebrate YOU.

Thank you for making me smile.

I hope this little website makes your day.

❤️`;

let heroIndex = 0;

function startTyping(){

const box = document.getElementById("typing");

function type(){

if(heroIndex < heroMessage.length){

box.innerHTML += heroMessage.charAt(heroIndex);

heroIndex++;

setTimeout(type,40);

}

}

type();

}



// ==============================
// FLOATING HEARTS
// ==============================

function createHearts(){

setInterval(()=>{

const heart = document.createElement("div");

heart.className = "heart";

heart.innerHTML = Math.random()>.5 ? "💙" : "🤍";

heart.style.left = Math.random()*100+"vw";

heart.style.fontSize = (18+Math.random()*28)+"px";

heart.style.animationDuration = (6+Math.random()*5)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},11000);

},500);

}



// ==============================
// 50 REASONS
// ==============================

const reasons=[

"Your smile ❤️",

"Your laugh",

"The way you care about me",

"Your sleepy voice",

"Your kindness",

"Your hugs",

"Your patience",

"Your cute face",

"The way you always support me",

"You're hardworking",

"You make me laugh",

"You always make my day better",

"The way you look at me",

"Your eyes",

"Your personality",

"Your honesty",

"Your warmth",

"You make me feel safe",

"You're my comfort",

"My favorite person",

"The way you tease me",

"Your little habits",

"You always try your best",

"Your confidence",

"You make ordinary days special",

"You're handsome",

"You inspire me",

"You understand me",

"You listen to me",

"You believe in me",

"You're funny",

"You're sweet",

"You make me feel loved",

"You never give up",

"You're thoughtful",

"You're my peace",

"You're strong",

"You make life exciting",

"You make memories unforgettable",

"You make me smile without trying",

"You always surprise me",

"You have a beautiful heart",

"You care about others",

"You make me happy",

"I can be myself with you",

"I trust you",

"I admire you",

"I love every moment with you",

"You're my favorite hello",

"Because you're simply YOU ❤️"

];

let reasonIndex=0;

function startReasons(){

const box=document.getElementById("reasonBox");

setInterval(()=>{

box.innerHTML=

`<h2>

${reasonIndex+1}. ${reasons[reasonIndex]}

</h2>`;

reasonIndex++;

if(reasonIndex>=reasons.length){

reasonIndex=0;

}

},2000);

}



// ==============================
// QUIZ
// ==============================

function correct(){

alert("Correct!! ❤️ +100 Love Points");

}

function wrong(){

alert("Wrong 😤 Try again!");

}

// ==============================
// LOVE LETTER
// ==============================

const letter = `

Dear Hurtsaa,

Happy Birthday. 🎂❤️

I made this little website because
I wanted to give you something
that you could keep forever.

Thank you for making me laugh.

Thank you for making me smile.

Thank you for being my comfort.

Thank you for always being you.

I know we won't always have
perfect days.

But no matter what happens,

I hope you'll always remember

that someone out there

loves you

more than words can explain.

I hope every dream you have
comes true.

I hope this birthday becomes
one you'll never forget.

Happy Birthday,
my favorite person.

I love you.

Forever.

❤️
- Gunj

`;

let letterStarted=false;

window.addEventListener("scroll",()=>{

const section=document.getElementById("letter");

if(!section)return;

const top=section.getBoundingClientRect().top;

if(top<window.innerHeight/1.5 && !letterStarted){

letterStarted=true;

typeLetter();

}

});

function typeLetter(){

const box=document.getElementById("letterText");

let i=0;

function write(){

if(i<letter.length){

box.innerHTML+=letter.charAt(i);

i++;

setTimeout(write,35);

}

}

write();

}



// ==============================
// GIFT
// ==============================

const gift=document.getElementById("giftBox");

if(gift){

gift.onclick=function(){

gift.style.transform="scale(0) rotate(720deg)";

gift.style.opacity="0";

launchConfetti();

document.getElementById("ending").style.opacity="1";

document.getElementById("ending").innerHTML=`

🎉 Happy Birthday Hurtsaa ❤️<br><br>

I love you.<br>

Today.<br>

Tomorrow.<br>

Next year.<br>

And every birthday after that.<br><br>

Thank you for existing.<br><br>

Forever yours,<br>

Gunj 💙

`;

};

}



// ==============================
// CONFETTI
// ==============================

function launchConfetti(){

for(let i=0;i<180;i++){

const piece=document.createElement("div");

piece.style.position="fixed";

piece.style.left=Math.random()*100+"vw";

piece.style.top="-20px";

piece.style.width="8px";

piece.style.height="14px";

piece.style.background=
["#38bdf8","#60a5fa","#93c5fd","#ffffff","#fbbf24"][Math.floor(Math.random()*5)];

piece.style.pointerEvents="none";

piece.style.zIndex="9999";

piece.style.borderRadius="3px";

document.body.appendChild(piece);

let y=-20;

let x=Math.random()*6-3;

let speed=3+Math.random()*5;

const fall=setInterval(()=>{

y+=speed;

piece.style.top=y+"px";

piece.style.left=(parseFloat(piece.style.left)+x)+"px";

piece.style.transform=`rotate(${y*2}deg)`;

if(y>window.innerHeight+40){

clearInterval(fall);

piece.remove();

}

},16);

}

}



// ==============================
// SHOOTING STARS
// ==============================

setInterval(()=>{

const star=document.createElement("div");

star.style.position="fixed";

star.style.width="3px";

star.style.height="3px";

star.style.background="white";

star.style.borderRadius="50%";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*40+"vh";

star.style.boxShadow="0 0 20px white";

star.style.zIndex="1";

document.body.appendChild(star);

star.animate([

{transform:"translate(0,0)",opacity:1},

{transform:"translate(-300px,250px)",opacity:0}

],{

duration:1500

});

setTimeout(()=>{

star.remove();

},1500);

},4000);



// ==============================
// PHOTO ENLARGE
// ==============================

document.querySelectorAll(".photo img").forEach(img=>{

img.onclick=function(){

if(this.classList.contains("zoom")){

this.classList.remove("zoom");

this.style.transform="scale(1)";

this.style.zIndex="1";

this.style.position="relative";

}else{

this.classList.add("zoom");

this.style.transform="scale(1.4)";

this.style.zIndex="1000";

this.style.position="relative";

}

};

});



// ==============================
// END
// ==============================

console.log("Happy Birthday Hurtsaa ❤️");