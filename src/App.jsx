import './index.css'
import './App.css'
import {useEffect, useState} from 'react'
function App() {

const [squares, setSquares] = useState(Array(9).fill(""))
const [currentPlayer, setCurrentPlayer] = useState("X")
const [boolwinner, setBoolwinner] = useState(false)
const [isDraw, setIsDraw] = useState(false);


useEffect(() => {
  const winner = calculateWinner(squares);
  if (winner) {
    setBoolwinner(true);
  }
  else if(!squares.includes("") && !boolwinner) {
    setIsDraw(true);
  }
}, [squares]);

function handleClick(index){
  if (squares[index] || boolwinner || isDraw) return;
  squares[index] = currentPlayer;
  setSquares([...squares]);
  setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

function gameRestart(){
    setSquares(Array(9).fill(""));
    setCurrentPlayer("X");
    setBoolwinner(false);
    setIsDraw(false);
  }
  return (
    <div>
      <h1 >Tic Tac Toe</h1>
      {isDraw ? (
        <h2 className='text-2xl text-yellow-600'>It's a Draw!</h2>
      ) : !boolwinner && (
        <h2 className='text-2xl'>{currentPlayer}'s Turn</h2>
      )}

      {boolwinner && <h2 className='text-2xl'>Winner: {calculateWinner(squares)}</h2>}
      <div className="board ">
        <div id="1stRow" className='flex'>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(0)}>{squares[0]}</div>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(1)}>{squares[1]}</div>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(2)}>{squares[2]}</div>
        </div>
        <div id="2ndRow" className='flex'>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(3)}>{squares[3]}</div>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(4)}>{squares[4]}</div>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(5)}>{squares[5]}</div>
        </div>
        <div id="3rdRow" className='flex'>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(6)}>{squares[6]}</div>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(7)}>{squares[7]}</div>
            <div className="square text-6xl flex justify-center items-center border-2 w-32 h-32" onClick={() => handleClick(8)}>{squares[8]}</div>
      </div>
    </div>
    <button className='border-2 border-black p-2 mt-4 bg-red-500' onClick={gameRestart}>Restart Game</button>
  </div>
  )
}

export default App
