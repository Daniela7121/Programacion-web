let randomNumber;
let attemptsLeft;
let guessedNumbers;

const guessInput = document.getElementById('guess');
const checkBtn = document.getElementById('checkBtn');
const messageDiv = document.getElementById('message');
const historyDiv = document.getElementById('history');
const attemptsSpan = document.getElementById('attempts');
const restartBtn = document.getElementById('restartBtn');
const body = document.body;

function startGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = 10;
  guessedNumbers = [];
  attemptsSpan.textContent = attemptsLeft;
  messageDiv.textContent = '';
  historyDiv.innerHTML = '';
  guessInput.value = '';
  guessInput.disabled = false;
  checkBtn.disabled = false;
  restartBtn.style.display = 'none';
  body.style.background = 'linear-gradient(to right, #6a11cb, #2575fc)';
}

function createCard(guess, status) {
  const card = document.createElement('div');
  card.classList.add('attempt-card');
  card.textContent = guess;
  if(status) card.classList.add(status);
  historyDiv.appendChild(card);
}

function checkGuess() {
  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    messageDiv.textContent = 'Please enter a number between 1 and 100.';
    return;
  }

  if (guessedNumbers.includes(guess)) {
    messageDiv.textContent = 'You already tried that number.';
    return;
  }

  guessedNumbers.push(guess);
  attemptsLeft--;
  attemptsSpan.textContent = attemptsLeft;

  let status = '';
  if (guess === randomNumber) {
    messageDiv.textContent = `Correct! You guessed the number ${randomNumber}.`;
    status = 'correct';
    body.style.background = 'linear-gradient(to right, #28a745, #218838)';
    createCard(guess, status);
    endGame();
  } else {
    if (guess < randomNumber) {
      messageDiv.textContent = 'Too low!';
      status = 'too-low';
    } else {
      messageDiv.textContent = 'Too high!';
      status = 'too-high';
    }
    createCard(guess, status);

    if(attemptsLeft === 0){
      messageDiv.textContent = `Game over! The number was ${randomNumber}.`;
      endGame();
    }
  }

  guessInput.value = '';
  guessInput.focus();
}

function endGame() {
  guessInput.disabled = true;
  checkBtn.disabled = true;
  restartBtn.style.display = 'inline-block';
}

checkBtn.addEventListener('click', checkGuess);
restartBtn.addEventListener('click', startGame);
guessInput.addEventListener('keypress', function(e){
  if(e.key === 'Enter') checkGuess();
});

startGame();
