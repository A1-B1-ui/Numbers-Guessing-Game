
const hint = document.getElementById("hint");
const noOfGuessesRef = document.getElementById("no-of-guesses");
const guessedNumsRef = document.getElementById("guessed-nums");
const restartButton = document.getElementById("restart");
const game = document.getElementById("game");
const guessInput = document.getElementById("guess");
const checkButton = document.getElementById("check-btn");

let answer, noOfGuesses, guessedNumsArr;

const play = () => {
    const userGuess = Number(guessInput.value);

    if (userGuess < 1 || userGuess > 100 || isNaN(userGuess)) {
        alert("Please enter a valid number between 1 and 100.");
        return;
    }

    guessedNumsArr.push(userGuess);
    noOfGuesses += 1;

    if (userGuess !== answer) {
        hint.innerHTML = userGuess < answer
            ? "Too low. Try again!"
            : "Too high. Try again!";

        noOfGuessesRef.innerHTML = `No. of Guesses: ${noOfGuesses}`;
        guessedNumsRef.innerHTML = `Guessed numbers are: ${guessedNumsArr.join(", ")}`;

        hint.classList.remove("error");
        setTimeout(() => {
            hint.classList.add("error");
        }, 10);
    } else {
        hint.innerHTML = `🎉 Congratulations!<br>
            The number was <span>${answer}</span>.<br>
            You guessed it in <span>${noOfGuesses}</span> tries.`;

        hint.classList.add("success");
        game.style.display = "none";
        restartButton.style.display = "block";
    }

    guessInput.value = ""; 
};


const init = () => {
    answer = Math.floor(Math.random() * 100) + 1;
    noOfGuesses = 0;
    guessedNumsArr = [];

    console.log("New game started! The number is:", answer);

    noOfGuessesRef.innerHTML = "No. of Guesses: 0";
    guessedNumsRef.innerHTML = "Guessed numbers are: None";
    hint.innerHTML = "";
    hint.classList.remove("success", "error");
    game.style.display = "block";
    restartButton.style.display = "none";
    guessInput.value = "";
};

checkButton.addEventListener("click", play);
restartButton.addEventListener("click", init);
guessInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        play();
    }
});
init();



