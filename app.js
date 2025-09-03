let gameseq = [];
let userseq = [];

let started = false;
let level = 0;

let btns = ["red", "yellow", "green", "purple"];

let leveldata = document.querySelector("h3");
let heading = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game is now Started !");
        started = true;
        level = 0; // reset level before starting
        levelUp();
    }
});

function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function checkAns(idx) {
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        // show Game Over message
        heading.innerHTML = `Game Over ! Your Score was <b>${level}</b> <br> Press ANY Key To Start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(() => document.querySelector("body").style.backgroundColor = "white", 150);
        reset();
    }
}

function levelUp() {
    userseq = [];
    level++;
    leveldata.innerText = `Level ${level}`;

    let randIndx = Math.floor(Math.random() * btns.length);
    let randcolor = btns[randIndx];
    let randbtn = document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    btnflash(randbtn);
}

function btnPress() {
    let btn = this;
    btnflash(btn);

    let usercolor = btn.getAttribute("id");
    userseq.push(usercolor);

    checkAns(userseq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    // don't clear heading here, otherwise Game Over disappears
    level = 0;
}
