// src/games/LogicGame.js
import React, { useState } from "react";

function LogicGame() {
  const [number, setNumber] = useState(Math.floor(Math.random() * 10));
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  const handleGuess = () => {
    if (parseInt(input) === number) {
      setMessage("Bravo !");
      setNumber(Math.floor(Math.random() * 10));
    } else {
      setMessage("Essaie encore !");
    }
    setInput("");
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h2>Jeu de Logique</h2>
      <p>Devine le nombre entre 0 et 9</p>
      <input type="number" value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleGuess}>Valider</button>
      <p>{message}</p>
    </div>
  );
}

export default LogicGame;
