let step = 1;
let noSize = 1;
let yesSize = 1;

// Ordered rejection messages for each step
const noMessages = {
    1: [
        "IT'S JUST GETTING STARTED ",
        "Come the fuck on",
        "It's not that hard to click yes",
        ">:(",
        ""
    ],
    2: [
        "wow that's rude",
        "ok it's like that now?",
        "you're not escaping this",
        "u hate me ok.",
        "u can't click no."
    ],
    3: [
        "aw u don't wanna?",
        "u gon make me cry",
        "mean..",
        "click yes...",
        "i said click yes ml"
    ]
};

// Track message index for each step
let noMsgIndex = {
    1: 0,
    2: 0,
    3: 0
};

// GIF lists
const noGifs = [
    "https://media.tenor.com/LXtxivswW4kAAAAj/kuromi-mad.gif",
    "https://media.tenor.com/48lboYjPLqAAAAAj/kuromi-sanrio.gif",
    "https://media.tenor.com/mzMRcoX6fzEAAAAj/kuromi-angry.gif",
    "https://media.tenor.com/a-YosE2UKygAAAAj/kuromi.gif",
    "https://media.tenor.com/HXF0SAVzvKwAAAAj/kuromishankuromishankuromishanshankuromimimimi.gif",
    "https://media.tenor.com/TjxY7rIsgH4AAAAj/kuromi-nooo.gif",
    "https://media.tenor.com/48lboYjPLqAAAAAj/kuromi-sanrio.gif"
];

const yesGifs = [
    "https://media.tenor.com/I5u6kuH-aqgAAAAj/kuromi-sanrio.gif",
    "https://media.tenor.com/Y2KiOkjRcGsAAAAj/kuromi-love.gif",
    "https://media.tenor.com/Y2KiOkjRcGsAAAAj/kuromi-love.gif",
    "https://media.tenor.com/fBRl3Hd28lwAAAAj/kuromi-cupid.gif"
];

let noIndex = 0;
let yesIndex = 0;

function answerYes() {
    const question = document.getElementById("question");
    const gif = document.getElementById("gif");

    gif.src = yesGifs[yesIndex];
    yesIndex = (yesIndex + 1) % yesGifs.length;
    gif.style.display = "block";

    if (step === 1) {
        resetButtons();
        question.innerText = "Do you like me?";
        step++;
    } else if (step === 2) {
        resetButtons();
        question.innerText = "Would you be my princess?";
        step++;
    } else if (step === 3) {
        question.style.display = "none";
        const gif = document.getElementById("gif");
        gif.src = "https://media1.tenor.com/m/twMzn0txUPwAAAAC/my-melody-kuromi.gif";
        gif.style.display = "block";
        gif.style.margin = "0 auto"; // center horizontally
        gif.style.position = "static"; // remove left positioning effect
    hideButtons();
    }
}

function answerNo() {
    const noBtn = document.getElementById("noBtn");
    const yesBtn = document.getElementById("yesBtn");
    const question = document.getElementById("question");
    const gif = document.getElementById("gif");

    gif.src = noGifs[noIndex];
    noIndex = (noIndex + 1) % noGifs.length;
    gif.style.display = "block";

    noSize -= 0.2;
    yesSize += 0.2;

    noBtn.style.transform = `scale(${noSize})`;
    yesBtn.style.transform = `scale(${yesSize})`;

    if (noSize <= 0) {
        noBtn.style.display = "none";
    }

    const messages = noMessages[step];
    const index = noMsgIndex[step];
    question.innerText = messages[index];
    noMsgIndex[step] = (index + 1) % messages.length;
}

function resetButtons() {
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    yesSize = 1;
    noSize = 1;

    yesBtn.style.transform = "scale(1)";
    noBtn.style.transform = "scale(1)";
    noBtn.style.display = "inline-block";
}

function hideButtons() {
    document.getElementById("buttons").style.display = "none";
}
