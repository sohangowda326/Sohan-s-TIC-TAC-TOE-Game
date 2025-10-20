// --- Game State Variables ---
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let isPvP = true; // true for Player vs Player, false for Player vs Computer

const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetButton = document.getElementById('reset-button');
const modePvP = document.getElementById('mode-pvp');
const modePvC = document.getElementById('mode-pvc');

// --- Winning Conditions ---
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

// --- Utility Functions ---

const updateStatus = (message) => {
    statusDisplay.textContent = message;
};

const checkWin = () => {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        updateStatus(`Player ${currentPlayer} Wins! 🎉`);
        gameActive = false;
        return true;
    }

    if (!board.includes('')) {
        updateStatus('Game Draw! 🤝');
        gameActive = false;
        return true;
    }
    
    return false;
};

const handlePlayerChange = () => {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus(`Current Player: ${currentPlayer}`);
};

// --- Core Game Logic ---

const handleCellClick = (clickedCell, clickedCellIndex) => {
    // 1. Check if the cell is already played or if the game is over
    if (board[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // 2. Update the game state (board array)
    board[clickedCellIndex] = currentPlayer;
    
    // 3. Update the UI
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer);
    
    // 4. Check for Win/Draw
    if (checkWin()) {
        return;
    }

    // 5. Change player
    handlePlayerChange();

    // 6. If PvC mode and it's the computer's turn, trigger the AI move
    if (!isPvP && gameActive && currentPlayer === 'O') {
        setTimeout(handleComputerMove, 500); // Small delay for better UX
    }
};

// --- Computer (AI) Logic (Basic Random Move) ---

const handleComputerMove = () => {
    const availableIndices = board
        .map((val, index) => val === '' ? index : null)
        .filter(val => val !== null);

    if (availableIndices.length > 0) {
        // Pick a random index from available moves
        const randomIndex = Math.floor(Math.random() * availableIndices.length);
        const moveIndex = availableIndices[randomIndex];
        
        // Simulate a click on the corresponding cell
        const computerCell = cells[moveIndex];
        handleCellClick(computerCell, moveIndex);
    }
};

// --- Initialization and Event Handlers ---

const resetGame = () => {
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    updateStatus(`Current Player: ${currentPlayer}`);
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('X', 'O');
    });
};

const setMode = (pvp) => {
    isPvP = pvp;
    modePvP.classList.remove('active');
    modePvC.classList.remove('active');
    if (pvp) {
        modePvP.classList.add('active');
    } else {
        modePvC.classList.add('active');
    }
    resetGame();
};

// Attach event listeners
cells.forEach((cell, index) => {
    cell.addEventListener('click', () => handleCellClick(cell, index));
});

resetButton.addEventListener('click', resetGame);
modePvP.addEventListener('click', () => setMode(true));
modePvC.addEventListener('click', () => setMode(false));

// Initial setup
updateStatus(`Current Player: X`);