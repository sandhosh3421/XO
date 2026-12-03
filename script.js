const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('resetBtn');
const playerText = document.getElementById('player');
const playerXcount = document.getElementById('playerx');
const playerOcount = document.getElementById('playero');

const winningPairs = [ [1,2,3], [4,5,6], [7,8,9], [1,4,7], [2,5,8], [3,6,9], [1,5,9], [3,5,7]];

let playerX = [];
let playerO = [];
let countx = 0;
let counto = 0;
let currentPlayer = 'X';
let isGameActive = true;

function handleClick(e) {
    const cell = e.target;
    const index = Number(cell.getAttribute('data-index'));
    if (playerX.includes(index) || playerO.includes(index) || !isGameActive) return;
    currentPlayer === 'X' ? playerX.push(index) : playerO.push(index);

    console.log('PlayerX',playerX);
    console.log('PlayerO',playerO);

    cell.textContent = currentPlayer;
    cell.classList.add('taken', currentPlayer.toLowerCase());
    checkResults();
}

function checkResults() {
    const activePlayer = currentPlayer === 'X' ? playerX : playerO;
    const winnerPair = winningPairs.find(pair => pair.every(value => activePlayer.includes(value)));
    console.log(winnerPair)
    if(winnerPair){
        playerText.textContent = `${currentPlayer} player Win!`;
        currentPlayer === 'X' ? countx++ : counto++ ;
        playerXcount.textContent = `Player X: ${countx}`
        playerOcount.textContent = `Player O: ${counto}`
        isGameActive = false;
        winnerPair.forEach(index => {console.log(index);cells[index-1].classList.add('win')}) ;
        return;
    }
    if(playerO.length + playerX.length === 9){
        playerText.textContent = `The Game is Draw!`;
        isGameActive = false;
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        return;
    }
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    playerText.textContent = `Player ${currentPlayer} turn`;
}

function reset() {
    playerO = [];
    playerX = [];
    isGameActive = true;
    playerText.textContent = `Player ${currentPlayer} turn`
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o', 'win');
    })
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetBtn.addEventListener('click', reset);