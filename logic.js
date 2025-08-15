let turn = 'O';
let total_turn = 0;

let winner = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

let board_array = new Array(9).fill('E');

// Score counters
let player1WinCount = 0; // 'O'
let player2WinCount = 0; // 'X'

// DOM elements for score display
const player1wins = document.getElementById('wins-calculator-player1');
const player2wins = document.getElementById('wins-calculator-player2');

// Function to check winner
function checkWinner() {
    for (let [index0, index1, index2] of winner) {
        if (
            board_array[index0] !== 'E' &&
            board_array[index0] === board_array[index1] &&
            board_array[index1] === board_array[index2]
        ) {
            return true;
        }
    }
    return false;
}

// Function to update player highlight
function updatePlayerIndicator() {
    let player1 = document.getElementById('player1');
    let player2 = document.getElementById('player2');

    if (turn === 'O') {
        player1.classList.add('active');
        player2.classList.remove('active');
    } else {
        player1.classList.remove('active');
        player2.classList.add('active');
    }
}

// Function to update score display
function updateScore() {
    player1wins.textContent = player1WinCount;
    player2wins.textContent = player2WinCount;
}

// Function to handle cell click
const printer = (event) => {
    const element = event.target;

    if (board_array[element.id] === 'E') {
        total_turn++;

        element.innerHTML = turn;
        board_array[element.id] = turn;

        if (checkWinner()) {
            document.getElementById('winning-message').innerHTML = `Winner is ${turn}`;

            // Update score
            if (turn === 'O') {
                player1WinCount++;
            } else {
                player2WinCount++;
            }
            updateScore();

            board.removeEventListener('click', printer);
            return;
        }

        // Toggle turn
        turn = (turn === 'O') ? 'X' : 'O';
        updatePlayerIndicator();
    }

    if (total_turn === 9) {
        document.getElementById('winning-message').innerHTML = "Draw!";
    }
};

// Initialize board click listener
const board = document.querySelector('.board');
board.addEventListener('click', printer);

// Restart button logic
const Restart = document.getElementById('restartButton');
Restart.addEventListener('click', () => {
    const cell = document.getElementsByClassName('cell');
    Array.from(cell).forEach((value) => {
        value.innerHTML = '';
    });

    turn = 'O';
    total_turn = 0;
    board_array = new Array(9).fill('E');
    document.getElementById('winning-message').innerHTML = "";
    board.addEventListener('click', printer);

    // Reset player highlight
    updatePlayerIndicator();
});

updatePlayerIndicator();
updateScore();
