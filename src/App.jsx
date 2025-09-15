import { useState, useEffect, useRef } from 'react'
import './App.css'

/*
function App() {
  return (
    <>
      <h1>Memory Game</h1>
      <GameBoard />
    </>
  )
}

function GameBoard() {
  const [squares, setSquares] = useState([null]);
  const [rows, setRows] = useState(20);
  const [columns, setColumns] = useState(20);

  const TotalSquares = 

  return (
    <div className="game-board">

    </div>
  )
}
  */

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function App() {
  const [rows, setRows] = useState(12);
  const [columns, setColumns] = useState(12);
  const [squares, setSquares] = useState(Array.from({ length: rows * columns }, (_, index) => index + 1));
  const [testNumber, setTestNumber] = useState(0);
  const [bgColor, setBgColor] = useState(Array((rows * columns) + 1).fill("rgb(150, 80, 0)"));
  const [trueSquare, setTrueSquare] = useState(Array(rows * columns + 1).fill(false));
  const [probe, setProbe] = useState(true);
  const [numeroDePrueba, setNumeroDePrueba] = useState(0);


  function turnBlue(square) {
    setTestNumber(square);
    const newColors = [...bgColor];
    newColors[square] = "rgb(250, 150, 150)";
    /*setBgColor(newColors);*/
    const newTrue = [...trueSquare];
    newTrue[square] = true;
    setTrueSquare(newTrue);
    setNumeroDePrueba(randomNumber(1, 10));
  }

  useEffect(() => {
    const numbers = [];
    const times = randomNumber(7, 10);
    console.log("times of numbers: " + times);
    for (let i = 0; i < 10; i++) {
    }
  }, []);

  const updateGrid = (newRows, newColumns) => {
    const totalSquares = newRows * newColumns;
    setRows(newRows);
    setColumns(newColumns);
    setSquares(Array.from({ length: totalSquares }, (_, index) => index + 1));
  };

  return (
    <div>
      <h1>Grid with {rows} rows and {columns} columns</h1>
      <h2>{testNumber}</h2>
      <div style={{
        width: `${columns * 40}px`,
        display: 'block',
        position: 'relative',
        backgroundColor: 'yellow'
      }}>
        {squares.map((square) => (
          <div className="etherealize"
            style={{
              position: 'relative',
              display: 'inline-block',
              width: '40px',
              height: '40px',
            }}>
            <button
              onClick={() => turnBlue(square)}
              key={square}
              style={{
                display: 'inline-block',
                width: '40px',
                height: '40px',
                boxSizing: 'border-box',
                padding: '5px',
                backgroundColor: bgColor[square],
                border: `5px solid ${trueSquare[square] ? 'red' : 'black'}`
              }}
            >
              {square}
            </button>
            <div className="ethereal"></div>
          </div>
        ))}
      </div>

      <p>{numeroDePrueba}</p>
      {/* Example of how you can change grid size
      <button onClick={() => updateGrid(10, 10)}>10x10 Grid</button> */}
    </div >
  );
}


export default App


