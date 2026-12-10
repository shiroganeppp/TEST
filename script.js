let answered = false;
let correctCount = 0;

let wrongCount = 0;
let currentCocktail;
function loadQuestion() {

    let randomIndex;

    do {

        randomIndex =
            Math.floor(Math.random() * cocktails.length);

    }
    while (
        currentCocktail &&
        cocktails[randomIndex].name === currentCocktail.name
    );

    currentCocktail = cocktails[randomIndex];

    document.getElementById("recipe").innerHTML =
        currentCocktail.recipe;

        document.getElementById("cocktailWord").innerText = "";

    answered = false;
    const choicesDiv =
    document.getElementById("choices");
    

choicesDiv.innerHTML = "";
let choices = [];

// 正解を追加
choices.push(currentCocktail.name);
while (choices.length < 3) {

    const randomCocktail =
        cocktails[Math.floor(Math.random() * cocktails.length)];

    if (!choices.includes(randomCocktail.name)) {

        choices.push(randomCocktail.name);

    }
}
choices.sort(() => Math.random() - 0.5);
choices.forEach(choice => {

    choicesDiv.innerHTML +=
        `<button class="choiceButton"
onclick="checkAnswer('${choice}', this)">
            ${choice}
        </button><br><br>`;

});
}
const cocktails = [
    {
        name: "ギムレット",
        recipe: "ジン45ml<br>ライムジュース15ml",
        word: "長いお別れ"
    },
    {
        name: "マティーニ",
        recipe: "ジン45ml<br>ドライベルモット15ml",
        word: "棘のある美しさ"
    },
    {
        name: "モスコミュール",
        recipe: "ウォッカ45ml<br>ライムジュース15ml<br>ジンジャーエール適量",
        word: "喧嘩したらその日のうちに仲直りする"
    },
    {
        name: "ネグローニ",
        recipe: "ジン20ml<br>カンパリml<br>スイートベルモット20ml",
        word: "初恋"
    },
    {
        name: "ホワイトレディ",
        recipe: "ジン30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
        word: "純心"
    },
    {
        name: "XYZ",
        recipe: "ラム30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
        word: "もう後がない"
    },
    {
        name: "バラライカ",
        recipe: "ウォッカ30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
        word: "恋は焦らず"
    },
    {
        name: "ダイキリ",
        recipe: "ラム45ml<br>ライムジュース15ml<br>シロップ1tsp",
        word: "希望"
    },
    {
        name: "サイドカー",
        recipe: "ブランデー30ml<br>ホワイトキュラソー15ml<br>レモンジュース15ml",
        word: "いつも二人で"
    },
    {
        name: "ソルティ・ドッグ",
        recipe: "ウォッカ45ml<br>グレープフルーツジュース適量<br>スノースタイル",
        word: "寡黙"
    },
];

function checkAnswer(answer, button){

    const buttons =
    document.querySelectorAll(".choiceButton");

    buttons.forEach(btn => {

    if(btn.innerText === currentCocktail.name){

        btn.style.backgroundColor = "lightgreen";

    }
    else{

        btn.style.backgroundColor = "#ffb3b3";

    }
document.getElementById("showWordButton").style.display =
    "inline-block";
});

    if(answered){
        return;
    }

    answered = true;

    if(answer === currentCocktail.name){

    const result =
        document.getElementById("result");

    result.innerText =
        "✅正解！ 正解は " + currentCocktail.name;

    result.style.color = "green";
    result.style.fontWeight = "bold";
    result.style.fontSize = "32px";

    correctCount++;
    document.getElementById("showWordButton").style.display =
    "inline-block";
    document.getElementById("showWordButton").style.display =
    "none";

document.getElementById("cocktailWord").innerText = "";

}
else{

    const result =
        document.getElementById("result");

    result.innerText =
        "❌不正解！ 正解は " + currentCocktail.name;

    result.style.color = "red";
    result.style.fontWeight = "bold";
    result.style.fontSize = "32px";

    wrongCount++;
    
document.getElementById("cocktailWord").innerText = "";

}

    updateScore();
}
loadQuestion();

function nextQuestion() {
    document.getElementById("showWordButton").style.display =
    "none";

document.getElementById("cocktailWord").innerText = "";

    loadQuestion();

    document.getElementById("result").innerText = "";

    document.getElementById("result").style.color =
        "black";

    answered = false;
document.getElementById("showWordButton").style.display =
    "inline-block";
}
function updateScore() {

    document.getElementById("correctCount").innerText =
        correctCount;

    document.getElementById("wrongCount").innerText =
        wrongCount;

    const total = correctCount + wrongCount;

    let accuracy = 0;

    if(total > 0){
        accuracy =
            Math.round((correctCount / total) * 100);
    }

    document.getElementById("accuracy").innerText =
        accuracy;
}
function resetScore() {

    correctCount = 0;
    wrongCount = 0;

    updateScore();

    document.getElementById("result").innerText = "";

}
function showWord() {

    document.getElementById("cocktailWord").innerText =
        "🍸 カクテル言葉: " + currentCocktail.word;

}
