// Game state variables
let gameState = {
    teamScore: 0,
    wickets: 0,
    overs: 0,
    balls: 0,
    currentBatsmen: {
        striker: {
            name: "Rahul",
            score: 0
        },
        nonStriker: {
            name: "Rohit",
            score: 0
        }
    },
    isNextFreeHit: false
};

// DOM elements
const teamScoreElement = document.getElementById('teamScore');
const oversElement = document.getElementById('overs');
const rahulScoreElement = document.getElementById('rahulScore');
const rohitScoreElement = document.getElementById('rohitScore');

// Update display functions
function updateDisplay() {
    teamScoreElement.textContent = `${gameState.teamScore}/${gameState.wickets}`;
    
    // Display overs in format: current_over.balls_in_current_over
    oversElement.textContent = `${gameState.overs}.${gameState.balls} Overs`;
    
    // Update batsmen display
    rahulScoreElement.textContent = `${gameState.currentBatsmen.striker.name}: ${gameState.currentBatsmen.striker.score}*`;
    rohitScoreElement.textContent = `${gameState.currentBatsmen.nonStriker.name}: ${gameState.currentBatsmen.nonStriker.score}`;
    
    // Update striker highlighting
    rahulScoreElement.className = 'batsman striker';
    rohitScoreElement.className = 'batsman';
}

// Helper function to increment ball count
function incrementBall() {
    // Don't increment if 10 wickets have fallen
    if (gameState.wickets >= 10) {
        return;
    }

    if (gameState.balls < 5) {
        gameState.balls++;
    } else {
        // End of over
        gameState.balls = 0;
        gameState.overs++;
        // Switch striker at the end of every over
        switchStriker();
    }
}

// Run scoring functions
function addRuns(runs) {
    // Don't allow runs if 10 wickets have fallen
    if (gameState.wickets >= 10) {
        return;
    }

    gameState.teamScore += runs;
    gameState.currentBatsmen.striker.score += runs;
    
    // Switch striker for odd runs
    if (runs % 2 === 1) {
        switchStriker();
    }
    
    incrementBall();
    gameState.isNextFreeHit = false;
    updateDisplay();
}

// Extra runs functions
function wideRun() {
    if (gameState.wickets >= 10) return;
    gameState.teamScore++;
    updateDisplay();
}

function noball() {
    if (gameState.wickets >= 10) return;
    gameState.teamScore++;
    if (gameState.isRahulStriker) {
        gameState.rahulScore++;
    } else {
        gameState.rohitScore++;
    }
    gameState.isNextFreeHit = true;
    updateDisplay();
}

function freeHit() {
    if (gameState.wickets >= 10) return;
    gameState.teamScore++;
    gameState.isNextFreeHit = true;
    updateDisplay();
}

function bye() {
    if (gameState.wickets >= 10) return;
    gameState.teamScore++;
    incrementBall();
    updateDisplay();
}

function legBye() {
    if (gameState.wickets >= 10) return;
    gameState.teamScore++;
    incrementBall();
    updateDisplay();
}

// Wicket functions
function wicket() {
    if (!gameState.isNextFreeHit && gameState.wickets < 10) {
        gameState.wickets++;
        // Reset the current striker's score to 0
        gameState.currentBatsmen.striker.score = 0;
        incrementBall();
    }
    gameState.isNextFreeHit = false;
    updateDisplay();
}

function lbw() {
    wicket();  // Same functionality as regular wicket
}

// Control functions
function switchStriker() {
    // Swap striker and non-striker
    const temp = gameState.currentBatsmen.striker;
    gameState.currentBatsmen.striker = gameState.currentBatsmen.nonStriker;
    gameState.currentBatsmen.nonStriker = temp;
    updateDisplay();
}

function resetGame() {
    gameState = {
        teamScore: 0,
        wickets: 0,
        overs: 0,
        balls: 0,
        currentBatsmen: {
            striker: {
                name: "Rahul",
                score: 0
            },
            nonStriker: {
                name: "Rohit",
                score: 0
            }
        },
        isNextFreeHit: false
    };
    updateDisplay();
}

// Helper function to get ordinal suffix for numbers
function getOrdinalSuffix(number) {
    const j = number % 10;
    const k = number % 100;
    if (j == 1 && k != 11) {
        return "st";
    }
    if (j == 2 && k != 12) {
        return "nd";
    }
    if (j == 3 && k != 13) {
        return "rd";
    }
    return "th";
}

// Initialize the display
updateDisplay();
