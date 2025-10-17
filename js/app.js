

/*---------------------------- Variables (state) ----------------------------*/
let board = ["x", "", "o", "", "x", "", "o", "", "x"];
let turn = "x"

let winner = null;

let tie = false;




/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll(".sqr");

console.log(squareEls)

const messageEl = document.getElementById("message");


console.log(messageEl)



const winningCombos = [


  [0, 1, 2], 
  [3, 4, 5], 
  [6, 7, 8], 

  [0, 3, 6], 
  [1, 4, 7], 
  [2, 5, 8], 

  [0, 4, 8], 
  [2, 4, 6]  
];


const resetBtnEl = document.getElementById("reset");
console.log(resetBtnEl) 



/*-------------------------------- Functions --------------------------------*/

function init() {
  

  board = ["x", "", "o", "", "x", "", "o", "", "x"];
   turn = "x";
   winner = false;
   tie = false;
   render();
}
console.log("Initializing game...")


//init();

//resetBtnEl.addEventListener("click", init);



function render() {
  updateBoard();
  updateMessage();
}

function updateBoard() {
  board.forEach((value, index) => {
    const square = squareEls[index]; 
    square.textContent = value;

    if (value === "x") {
      square.style.color = "blue";
    } else if (value === "o") {
      square.style.color = "red";
    } else {
      square.style.color = ""; 
    }
  });
}



function updateMessage() {
  if (!winner && !tie) {
    
    messageEl.textContent = `Player ${turn}'s turn`;
  } else if (!winner && !tie) {
    
    messageEl.textContent = `It's a tie!`;
  } else {
    
    messageEl.textContent = `Congratulations! Player ${turn} has won!`;
  }
}






function handleClick(evt) {
  
  const squareIndex = parseInt(evt.target.id);

  
  if (board[squareIndex] || winner) return;

  
  board[squareIndex] = turn;

  
  checkForWinner(); {
  checkTie();

  
  if (!winner && !tie) 
    turn = turn === "x" ? "o" : "x";
  }

  
  render();
}


squareEls.forEach(square => {
  square.addEventListener("click", handleClick);
});


function placePiece(index) {
  board[index] = turn;  
}       
console.log(board)






function checkForWinner() {
  
  winningCombos.forEach(combo => {
    const [a, b, c] = combo;   

    
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a];            
      
    }
  });
}
console.log("Winner:", winner, "Player:", turn)

function checkForTie() {
  
  if (winner) return;

  
  if (!board.includes("")) {
    tie = true;
  }
}
console.log("Tie:", tie)
  

function switchPlayerTurn() {
  
  if (winner) return;

  
  turn = turn === "x" ? "o" : "x";
}
console.log("Current turn:", turn); 


function handleClick(evt) {
  const squareIndex = parseInt(evt.target.id);

  
  if (board[squareIndex] || winner) return;

  
  placePiece(squareIndex);

  
  checkForWinner();

  
  checkForTie();

  
  switchPlayerTurn();

  
  render();
}


/*----------------------------- Event Listeners -----------------------------*/



squareEls.forEach(sq => sq.addEventListener("click", handleClick));
resetBtnEl.addEventListener("click", init);

init();






