const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const resetBtn = document.getElementById('resetBtn');
const message = document.getElementById('message');
const hintText = document.getElementById('hintText');
const secretDisplay = document.getElementById('secretNumberDisplay');
const currentScoreEl = document.getElementById('currentScore');
const highScoreEl = document.getElementById('highScore');

const MIN_NUMBER = 1;
const MAX_NUMBER = 20;
const INITIAL_SCORE = 20;

let secretNumber;
let currentScore;
let highScore = 0;
let isGameActive = true;

function initGame() {
  secretNumber = Math.floor(Math.random() * MAX_NUMBER) + MIN_NUMBER;
  currentScore = INITIAL_SCORE;
  isGameActive = true;
  currentScoreEl.textContent = currentScore;
  guessInput.value = '';
  guessInput.disabled = false;
  secretDisplay.textContent = '?';
  secretDisplay.classList.remove('reveal');
  message.textContent = 'Start by entering a number and clicking Guess.';
  message.className = 'status-text';
  hintText.textContent = `Pick a number between ${MIN_NUMBER} and ${MAX_NUMBER}.`;
}

function updateHighScore() {
  if (currentScore > highScore) {
    highScore = currentScore;
    highScoreEl.textContent = highScore;
  }
}

function showMessage(text, type = '') {
  message.textContent = text;
  message.className = type ? `status-text ${type}` : 'status-text';
}

function processGuess() {
  if (!isGameActive) return;

  const guess = Number(guessInput.value.trim());
  if (!guess || guess < MIN_NUMBER || guess > MAX_NUMBER) {
    showMessage(`Please enter a valid number between ${MIN_NUMBER} and ${MAX_NUMBER}.`, 'danger');
    hintText.textContent = 'Only numbers in the allowed range are accepted.';
    return;
  }

  if (guess === secretNumber) {
    showMessage('🎉 Correct! You guessed the number!', 'success');
    secretDisplay.textContent = secretNumber;
    secretDisplay.classList.add('reveal');
    hintText.textContent = `The secret number was ${secretNumber}. Great job!`;
    updateHighScore();
    isGameActive = false;
    guessInput.disabled = true;
    return;
  }

  currentScore -= 1;
  currentScoreEl.textContent = currentScore;
  if (currentScore <= 0) {
    showMessage('💥 Game over! You lost all your points.', 'danger');
    secretDisplay.textContent = secretNumber;
    secretDisplay.classList.add('reveal');
    hintText.textContent = `The number was ${secretNumber}. Try again!`;
    currentScore = 0;
    currentScoreEl.textContent = currentScore;
    isGameActive = false;
    guessInput.disabled = true;
    return;
  }

  const highOrLow = guess > secretNumber ? 'Too high' : 'Too low';
  showMessage(`${highOrLow}! Try again.`, 'danger');
  hintText.textContent = `You have ${currentScore} guess${currentScore === 1 ? '' : 'es'} left.`;
}

guessBtn.addEventListener('click', processGuess);
guessInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    processGuess();
  }
});
resetBtn.addEventListener('click', initGame);

initGame();
