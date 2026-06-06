import React from 'react';


const createBoard = () => {
  const board = [];
  for (let row = 0; row < 8; row++) {
    board[row] = [];
    for (let col = 0; col < 8; col++) {
      const isWhite = (row + col) % 2 === 0;
      board[row][col] = { isWhite, row, col };
    }
  }
  return board;
};

const Square = ({ isWhite, row, col }) => {
  let piece = "";

  const squareClass = isWhite ? "square white" : "square black";
  
  return <div className={squareClass}>{piece}</div>;
};


const LetterNotations = () => {
  const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  
  return (
    <div className="letters">
      {letters.map((letter) => (
        <div key={letter} className="letter">{letter}</div>
      ))}
    </div>
  );
};


const NumberNotations = () => {
  const numbers = [8, 7, 6, 5, 4, 3, 2, 1];
  
  return (
    <div className="numbers">
      {numbers.map((number) => (
        <div key={number} className="number">{number}</div>
      ))}
    </div>
  );
};

function Task3() {
  const board = createBoard();
  
  return (
    <div>
      <h1> Шахматная доска </h1>
      <div className="chessboard-container">
        <div className="board-with-numbers">
          <NumberNotations />
          <div className="chessboard">
            {board.map((row, rowIndex) => (
              <div key={rowIndex} className="board-row">
                {row.map((square, colIndex) => (
                  <Square 
                    key={colIndex} 
                    isWhite={square.isWhite} 
                    row={rowIndex}
                    col={colIndex}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <LetterNotations />
      </div>
    </div>
  );
}

export default Task3;