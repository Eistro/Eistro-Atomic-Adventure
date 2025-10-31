// Minimal browser wrapper for the Atomic Adventure game.
// This is a basic UI: a log area and an input. Convert the rest of your JavaScript game logic
// into functions that call `print()` and `promptUser()` as shown here.

const logEl = document.getElementById('log');
const inputEl = document.getElementById('input');
const submitBtn = document.getElementById('submit');
const restartBtn = document.getElementById('restart');

function appendLine(text = '') {
  logEl.textContent += text + '\n';
  logEl.scrollTop = logEl.scrollHeight;
}

// printWithDelay preserves the feel of the original ~2s pause
function printWithDelay(text, ms = 1200) {
  return new Promise(resolve => {
    appendLine(text);
    setTimeout(resolve, ms);
  });
}

// Simple function to request one-line input from the user.
// It resolves with the entered string (trimmed).
function promptUser(promptText = '') {
  return new Promise(resolve => {
    if (promptText) appendLine(promptText);
    inputEl.focus();

    function onSubmit() {
      const value = inputEl.value.trim();
      inputEl.value = '';
      submitBtn.removeEventListener('click', onSubmit);
      inputEl.removeEventListener('keydown', onKey);
      resolve(value);
    }
    function onKey(e) {
      if (e.key === 'Enter') onSubmit();
    }
    submitBtn.addEventListener('click', onSubmit);
    inputEl.addEventListener('keydown', onKey);
  });
}

// Example: small slice of the original game using the wrapper functions.
// Extend these functions (or paste your converted code) to drive the game flow.
async function intro() {
  await printWithDelay('Welcome to the Atomic Adventure!');
  await printWithDelay('Goal: Complete at least three successful experiments and unlock the Quantum ending!');
  await printWithDelay('Choice A: Travel to the 1800’s and meet John Dalton');
  await printWithDelay('Choice B: Skip to 1904 and meet J.J. Thomson');
  let answer = (await promptUser('Your choice (a/b):')).toLowerCase();
  if (answer === 'a') {
    await dalton();
  } else if (answer === 'b') {
    await printWithDelay('Skipping to J.J. Thomson…');
    await JJThomson();
  } else {
    await printWithDelay('Not a valid choice. Try again!');
    await intro();
  }
}

// Minimal replacements for scenes
async function dalton() {
  await printWithDelay('\nYou travel to Dalton\'s time...');
  await printWithDelay('Observe his youth or theory? (youth/theory)');
  let c = (await promptUser()).toLowerCase();
  if (c === 'youth' || c === 'theory') {
    await printWithDelay('Dalton: All matter is made of tiny, indivisible atoms!');
    await daltonKeyPoints();
  } else {
    await printWithDelay('Invalid input. Back to Dalton.');
    await dalton();
  }
}

async function daltonKeyPoints() {
  await printWithDelay('\nWhat key point? A: Indivisible  B: Identical  C: Different  D: Ratios  E: Rearrange');
  let cmd = (await promptUser('Your choice (a/b/c/d/e):')).toLowerCase();
  await printWithDelay('You selected: ' + cmd);
  await printWithDelay('(This demo stops here. Add more scene logic by converting the rest of your game.)');
  await printWithDelay('Returning to main menu...');
  await intro();
}

async function JJThomson() {
  await printWithDelay('\nYou meet J.J. Thomson in the lab.');
  await printWithDelay('(Demo stops here; extend with other scenes.)');
  await intro();
}

// Simple restart handling
async function startGame() {
  logEl.textContent = '';
  await intro();
}

restartBtn.addEventListener('click', () => {
  startGame().catch(err => appendLine('Error: ' + err.message));
});

// Run automatically on load
startGame().catch(err => appendLine('Startup error: ' + err.message));