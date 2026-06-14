// ================= ELEMENTS =================

const typewriter = document.getElementById("typewriter");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const funnyMessage =
document.getElementById("funnyMessage");

const mainCard =
document.getElementById("mainCard");

const finalScreen =
document.getElementById("finalScreen");

const hugBtn =
document.getElementById("hugBtn");

const successMessage =
document.getElementById("successMessage");

const bgMusic =
document.getElementById("bgMusic");


// START SCREEN

const startScreen =
document.getElementById("startScreen");

const startBtn =
document.getElementById("startBtn");




// ================= VARIABLES =================

let noCount = 0;

let yesScale = 1;




// ================= MESSAGES =================

const messages = [

"Aiyo Akka! Think once more! 🥺❤️",

"System Error 403 : Akka is too kind to say No 😜",

"Retrying connection to Akka's heart ❤️",

"Emergency Cute Thambi Protocol Activated 🥺",

"Loading childhood memories 😂",

"AI Prediction : 99.99% chance Akka still loves her thambi ❤️",

"Family Supreme Court says forgive him 😂",

"This is getting serious 😭",

"Still angry? 🥺",

"Please Akka 😭",

"Come on... ❤️",

"I'm waiting 🥺",

"Okay Akka... I understand 😔",

"Catch me if you can 😜"

];




// ================= APOLOGY TEXT =================

const apologyText =

`I know I made a mistake.

Forgetting something important hurt you.

And I understand why you were angry.

I never wanted to make you feel unimportant.

I'm truly sorry, Akka.

Please forgive this silly thambi ❤️`;




// ================= START BUTTON =================

startBtn.addEventListener("click",()=>{

    bgMusic.volume = .25;

    bgMusic.play().catch(()=>{});

    startScreen.style.display="none";

    typeEffect();

});




// ================= TYPEWRITER =================

let index = 0;

function typeEffect(){

    if(index < apologyText.length){

        typewriter.innerHTML +=
        apologyText.charAt(index);

        index++;

        setTimeout(typeEffect,40);

    }

}




// ================= NO BUTTON =================

noBtn.addEventListener("mouseover",()=>{

    if(noCount < messages.length){

        funnyMessage.innerHTML =
        messages[noCount];

    }

    else{

        funnyMessage.innerHTML =
        "Catch me if you can 😜";

    }

    noCount++;



    // YES grows slowly

    if(yesScale < 1.8){

        yesScale += .05;

    }

    yesBtn.style.transform =
    `translate(-50%,-50%) scale(${yesScale})`;



    // MOVE INSIDE BUTTON AREA

    const area =
    document.querySelector(".buttons");

    const areaWidth =
    area.clientWidth;

    const areaHeight =
    area.clientHeight;

    const buttonWidth =
    noBtn.offsetWidth;

    const buttonHeight =
    noBtn.offsetHeight;



    const randomX =
    Math.random() *
    (areaWidth-buttonWidth);

    const randomY =
    Math.random() *
    (areaHeight-buttonHeight);



    noBtn.style.left =
    randomX+"px";

    noBtn.style.top =
    randomY+"px";

});




// ================= AKKA CATCHES NO =================

noBtn.addEventListener("click",()=>{

    funnyMessage.innerHTML=

    `
    😱 SHE CAUGHT THE NO BUTTON!

    <br><br>

    Achievement Unlocked 🏆

    <br><br>

    World's Fastest Akka 😂❤️

    <br><br>

    But...

    <br><br>

    I'll still love you forever ❤️
    `;

});




// ================= YES BUTTON =================

yesBtn.addEventListener("click",()=>{

    mainCard.style.display="none";

    finalScreen.style.display="block";

    setInterval(createHeart,150);

});




// ================= HEARTS =================

function createHeart(){

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML="❤️";

    heart.style.left =
    Math.random()*100+"vw";

    heart.style.fontSize =
    Math.random()*20+20+"px";

    heart.style.animationDuration =
    Math.random()*3+3+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

// ================= HUG BUTTON =================

hugBtn.addEventListener("click",()=>{

    // Hide button
    hugBtn.style.display = "none";


    // STAGE 1

    successMessage.innerHTML =

    `
    <div class="fadeText">

        <h2>🎉 Mission Successful 🎉</h2>

        <h2>❤️ Bond Restored ❤️</h2>

        <h2>Angry Akka Status : OFFLINE 😂</h2>

    </div>
    `;



    // STAGE 2

    setTimeout(()=>{

        successMessage.innerHTML =

        `
        <div class="fadeText">

            <h1>⭐ THE BEST SISTER IN THE WORLD ⭐</h1>

            <br>

            <p>

            Thank you for listening to your stupid thambi ❤️

            <br><br>

            No matter how old we become...

            <br><br>

            You'll always be my first friend,

            my guide,

            and one of the greatest blessings in my life.

            <br><br>

            Love you forever ❤️

            </p>

        </div>
        `;

    },4000);




    // STAGE 3

    setTimeout(()=>{

        successMessage.innerHTML =

        `
        <div class="fadeText">

            <h1>❤️ FOREVER SIBLINGS ❤️</h1>

            <br>

            <h2>System Status</h2>

            <br>

            <p>

            Angry Akka : OFFLINE ✔

            <br><br>

            Love : INFINITE ❤️

            <br><br>

            Thambi IQ : LOW 😂

            <br><br>

            Sibling Bond : UNBREAKABLE ❤️

            <br><br>

            Forgiveness Level : 100%

            </p>

        </div>
        `;

    },10000);




    // STAGE 4

    setTimeout(()=>{

        successMessage.innerHTML =

        `
        <div class="fadeText">

            <h1>❤️ THE END ❤️</h1>

            <br>

            <h2>

            Or...

            <br><br>

            The Beginning Of A New Argument Tomorrow 😂

            </h2>

        </div>
        `;

    },17000);




    // FINAL MESSAGE

    setTimeout(()=>{

        successMessage.innerHTML =

        `
        <div class="fadeText">

            <h1>♾️ FOREVER ♾️</h1>

            <br>

            <p>

            No matter how much we fight...

            <br><br>

            No matter how angry you get...

            <br><br>

            I won't leave you.

            <br><br>

            Because sisters like you are once in a lifetime.

            <br><br>

            And I'll always be there...

            <br><br>

            As your annoying,

            stupid,

            but loving thambi ❤️

            <br><br>

            You'll always have me.

            <br><br>

            Forever. ❤️♾️

            </p>

        </div>
        `;

    },24000);

});