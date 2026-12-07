/*let storenum=10;//store the hidden number

let attempts=0;//initialize game varriables
let bestScore=0;
//get element by html id
const guessInput=document.getElementById("guessInput");
const checkButton=document.getElementById("checkButton");
const resultMessage=document.getElementById("resultMessage");
const scoreDisplay=document.getElementById("scoreDisplay");
const newGameButton=document.getElementById("newGameButton");
//disppay initial sccore

scoreDisplay.textContent="best score: "+bestScore;
//create checkGuess function
function checkGuess() {
    //get input value
    const guessinput=Number(guessInput.value);
    
    //valediate input
    if (guessInput.value===" "|| !Number.isInteger(guessinput)|| guessinput<1|| guessinput>100) {
        resultMessage.textContent="Please enter a valid number between 1 and 100.";
        return;
    }
    //count attempts
    attempts++;
    
    //compare guess with storenum
    if (guessInput===storenum) {
        resultMessage.textContent="Congratulations! You guessed the number in "+attempts+" attempts.";
        //update best score
        if (attempts<bestScore || bestScore===0) {
            bestScore=attempts;
            scoreDisplay.textContent="Best score: "+bestScore;
        
        //disable input and button
        guessInput.disabled=true;
        checkButton.disabled=true;

        }
        else if (guessInput<storenum) {
            resultMessage.textContent="Too low! Try again.";
        }
        else {
            resultMessage.textContent="Too high! Try again.";
        }
        //input clear after each guess
        guessInput.value="";
    }
        //submit button event listener
        checkButton.addEventListener("click",checkGuess);
        //enter key functionality
        guessInput.addEventListener("keypress",function(event) {
            if (event.key==="Enter") {
                checkGuess();
            }
        });
        //new game functionality
        newGameButton.addEventListener("click",function() {
            
            attempts=0;
            guessInput.value="";
            guessInput.disabled=false;
            checkButton.disabled=false;
            guessInput.value="";
            resultMessage.textContent="new game started! Guess a number between 1 and 100.";
            guessInput.focus();
        });

        

    
    


}*/
let storedNum = 10;
let attempts = 0;
let bestScore = 0;

// Select HTML elements
const guessInput = document.querySelector("#guessInput");
const guessButton = document.querySelector("#guessButton");
const resultMessage = document.querySelector("#resultMessage");
const scoreDisplay = document.querySelector("#scoreDisplay");
const newGameButton = document.querySelector("#newGameButton");

// Display initial score
scoreDisplay.textContent = "Best Score: " + bestScore;

// Game function
function checkGuess() {

    // Get input value
    const guessInputValue = Number(guessInput.value);

    // Validate input
    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guessInputValue) ||
        guessInputValue < 1 ||
        guessInputValue > 20
    ) {
        resultMessage.textContent =
            "Enter a valid number between 1 and 20";
        return;
    }

    // Count attempts
    attempts++;

    // Compare numbers
    if (guessInputValue === storedNum) {

        resultMessage.textContent =
            "Congratulations! You guessed correctly in " +
            attempts + " attempts.";

        if (bestScore === 0 || attempts < bestScore) {
            bestScore = attempts;
            scoreDisplay.textContent =
                "Best Score: " + bestScore;
        }

        guessButton.disabled = true;

    } else if (guessInputValue < storedNum) {

        resultMessage.textContent = "Too low! Try again.";

    } else {

        resultMessage.textContent = "Too high! Try again.";
    }

    guessInput.value = "";
}

// Button event
guessButton.addEventListener("click", checkGuess);

// New game
newGameButton.addEventListener("click", function () {

    attempts = 0;
    guessInput.value = "";
    resultMessage.textContent = "New game started!";
    guessButton.disabled = false;

});
