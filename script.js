let optionsHy = {
    "մրգեր": [
        "Խնձոր", "Տանձ", "Սալոր", "Դեղձ", "Բանան", "Նարինջ", "Սեխ", "Ձմերուկ"
    ],
    "կենդանիներ": [
        "Առյուծ", "Վագր", "Արջ", "Գայլ", "Ձի", "Շուն", "Կատու", "Եղնիկ"
    ],
    "երկրներ": [
        "Հայաստան", "Վրաստան", "Ռուսաստան", "Ֆրանսիա", "Գերմանիա", "Իտալիա", "Իսպանիա", "Չինաստան"
    ]
};

let optionsEn = {
    fruits: [
        "Apple", "Blueberry", "Mandarin", "Pineapple", "Pomegranate", "Watermelon"
    ],
    animals: ["Hedgehog", "Rhinoceros", "Squirrel", "Panther", "Walrus", "Zebra"],
    countries: [
        "India", "Hungary", "Kyrgyzstan", "Switzerland", "Zimbabwe", "Dominica"
    ]
};

let hyconstters = [
    "Ա", "Բ", "Գ", "Դ", "Ե", "Զ", "Է", "Ը", "Թ", "Ժ", "Ի", "Լ", "Խ", "Ծ", "Կ", "Հ", "Ձ", "Ղ", "Ճ", "Մ", "Յ", "Ն", "Շ", "Ո", "Չ", "Պ", "Ջ", "Ռ", "Ս", "Վ", "Տ", "Ր", "Ց", "Ու", "Փ", "Ք", "Օ", "Ֆ"
];
let enconstters = [];
for (let i = 65; i <= 90; i++) {
    enconstters.push(String.fromCharCode(i));
}

let lang = "hy";
let options = optionsHy;
let lives = 6;
let wins = 0;
let losses = 0;
let winCount = 0;
let count = 0;
let chosenWord = "";

let constterContainer = document.getElementById("constter-container");
let optionsContainer = document.getElementById("options-container");
let userInputSection = document.getElementById("user-input-section");
let newGameContainer = document.getElementById("new-game-container");
let newGameButton = document.getElementById("new-game-button");
let canvas = document.getElementById("canvas");
let resultText = document.getElementById("result-text");
let hyBtn = document.getElementById("hy-btn");
let enBtn = document.getElementById("en-btn");

hyBtn.onclick = function () {
    lang = "hy";
    options = optionsHy;
    startNewGame();
};
enBtn.onclick = function () {
    lang = "en";
    options = optionsEn;
    startNewGame();
};

function updateStats(l, w, ls) {
    document.getElementById("lives").innerText = lang === "hy" ? "Կյանքեր: " + l : "Lives: " + l;
    document.getElementById("wins").innerText = lang === "hy" ? "Հաղթանակներ: " + w : "Wins: " + w;
    document.getElementById("losses").innerText = lang === "hy" ? "Պարտություններ: " + ls : "Losses: " + ls;
}

function displayOptions() {
    let buttonCon = document.createElement("div");
    for (let value in options) {
        buttonCon.innerHTML += `<button class="options" onclick="generateWord('${value}')">${value}</button>`;
    }
    optionsContainer.appendChild(buttonCon);

    let optionsButtons = document.querySelectorAll(".options");
    optionsButtons.forEach((button) => {
        button.addEventListener("click", function () {
            hyBtn.disabled = true;
            enBtn.disabled = true;
        });
    });
}

function blocker() {
    let optionsButtons = document.querySelectorAll(".options");
    let constterButtons = document.querySelectorAll(".constters");
    optionsButtons.forEach((button) => {
        button.disabled = true;
    });
    constterButtons.forEach((button) => {
        button.disabled = true;
    });
    hyBtn.disabled = true;
    enBtn.disabled = true;
    newGameContainer.classList.remove("hide");
}

function generateWord(optionValue) {
    let optionsButtons = document.querySelectorAll(".options");
    optionsButtons.forEach((button) => {
        if (button.innerText === optionValue) {
            button.classList.add("active");
        }
        button.disabled = true;
    });
    constterContainer.classList.remove("hide");
    userInputSection.innerText = "";
    let optionArray = options[optionValue];
    chosenWord = optionArray[Math.floor(Math.random() * optionArray.length)];
    chosenWord = chosenWord.toUpperCase();
    let displayItem = chosenWord.replace(/./g, '<span class="dashes">_</span>');
    userInputSection.innerHTML = displayItem;
}

function startNewGame() {
    lives = 6;
    winCount = 0;
    count = 0;
    userInputSection.innerHTML = "";
    optionsContainer.innerHTML = "";
    constterContainer.classList.add("hide");
    newGameContainer.classList.add("hide");
    constterContainer.innerHTML = "";
    updateStats(lives, wins, losses);

    hyBtn.disabled = false;
    enBtn.disabled = false;

    let constters = lang === "hy" ? hyconstters : enconstters;
    for (let i = 0; i < constters.length; i++) {
        let button = document.createElement("button");
        button.classList.add("constters");
        button.innerText = constters[i];
        button.addEventListener("click", function () {
            handleconstterClick(button);
        });
        constterContainer.append(button);
    }
    displayOptions();

    let { initialDrawing, head, body, leftArm, rightArm, base, puddle } = canvasCreator();
    initialDrawing();
    head();
    body();
    leftArm();
    rightArm();
    base();
    puddle();
}

function wrongGuess() {
    lives--;
    count++;
    updateStats(lives, wins, losses);
    meltSnowman(count);
    if (lives === 0) {
        losses++;
        updateStats(lives, wins, losses);
        resultText.innerHTML =
            lang === "hy"
                ? `<h2 class='lose-msg'>Պարտվեցիր!!</h2><p>Բառը էր <span>${chosenWord}</span></p>`
                : `<h2 class='lose-msg'>You Lose!!</h2><p>The word was <span>${chosenWord}</span></p>`;
        document.getElementById("lo_sound").play();
        blocker();
    }
}

function playerWins() {
    wins++;
    updateStats(lives, wins, losses);
    resultText.innerHTML =
        lang === "hy"
            ? `<h2 class='win-msg'>Հաղթեցիր!!</h2><p>Բառը էր <span>${chosenWord}</span></p>`
            : `<h2 class='win-msg'>You Win!!</h2><p>The word was <span>${chosenWord}</span></p>`;
    document.getElementById("win_sound").play();
    blocker();
}

function handleconstterClick(button) {
    let charArray = chosenWord.split("");
    let dashes = document.getElementsByClassName("dashes");
    if (charArray.includes(button.innerText)) {
        charArray.forEach((char, index) => {
            if (char === button.innerText) {
                dashes[index].innerText = char;
                winCount += 1;
                if (winCount == charArray.length) {
                    playerWins();
                }
            }
        });
    } else {
        wrongGuess();
    }
    button.disabled = true;
}

let canvasCreator = () => {
    let context = canvas.getContext("2d");
    context.beginPath();
    context.strokeStyle = "#000";
    context.lineWidth = 2;
    let clearCircle = (x, y, r) => {
        context.clearRect(x - r - 2, y - r - 2, r * 2 + 4, r * 2 + 4);
    };
    let clearLine = (fromX, fromY, toX, toY) => {
        context.beginPath();
        context.strokeStyle = "#fff";
        context.lineWidth = 4;
        context.moveTo(fromX, fromY);
        context.lineTo(toX, toY);
        context.stroke();
        context.strokeStyle = "#000";
        context.lineWidth = 2;
    };
    let drawLine = (fromX, fromY, toX, toY) => {
        context.beginPath();
        context.moveTo(fromX, fromY);
        context.lineTo(toX, toY);
        context.stroke();
    };
    let drawCircle = (x, y, r) => {
        context.beginPath();
        context.arc(x, y, r, 0, Math.PI * 2, true);
        context.stroke();
    };
    let head = () => {
        drawCircle(70, 40, 10);
        context.beginPath();
        context.arc(66, 38, 1.5, 0, Math.PI * 2);
        context.arc(74, 38, 1.5, 0, Math.PI * 2);
        context.fill();
        context.beginPath();
        context.strokeStyle = "orange";
        drawLine(70, 40, 78, 42);
        context.strokeStyle = "#000";
    };
    let body = () => {
        drawCircle(70, 65, 15);
        context.beginPath();
        context.arc(70, 60, 1.5, 0, Math.PI * 2);
        context.arc(70, 70, 1.5, 0, Math.PI * 2);
        context.fill();
    };
    let leftArm = () => {
        drawLine(60, 60, 45, 50);
    };
    let rightArm = () => {
        drawLine(80, 60, 95, 50);
    };
    let base = () => {
        drawCircle(70, 100, 20);
    };
    let puddle = () => {
        context.beginPath();
        context.fillStyle = "#ccc";
        context.ellipse(70, 125, 30, 10, 0, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = "#000";
        context.stroke();
        context.fillStyle = "#000";
    };
    let initialDrawing = () => {
        context.clearRect(0, 0, context.canvas.width, context.canvas.height);
        drawLine(10, 130, 130, 130);
    };
    return {
        initialDrawing,
        head,
        body,
        leftArm,
        rightArm,
        base,
        puddle,
        clearHead: () => clearCircle(70, 40, 12),
        clearBody: () => clearCircle(70, 65, 17),
        clearLeftArm: () => clearLine(60, 60, 45, 50),
        clearRightArm: () => clearLine(80, 60, 95, 50),
        clearBase: () => clearCircle(70, 100, 22),
        clearPuddle: () => clearCircle(70, 125, 30, 10),
    };
};

let meltSnowman = (count) => {
    let {
        clearHead,
        clearBody,
        clearLeftArm,
        clearRightArm,
        clearBase,
        clearPuddle,
    } = canvasCreator();
    switch (count) {
        case 1:
            clearHead();
            break;
        case 2:
            clearBody();
            break;
        case 3:
            clearLeftArm();
            break;
        case 4:
            clearRightArm();
            break;
        case 5:
            clearBase();
            break;
        case 6:
            clearPuddle();
            break;
        default:
            break;
    }
};

newGameButton.addEventListener("click", startNewGame);
window.onload = startNewGame;