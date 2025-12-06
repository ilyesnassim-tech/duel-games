// src/games/MathGame.js
import React, { useState } from "react";

function MathGame() {
  const [a, b] = [Math.floor(Math.random()*10), Math.floor(Math.random()*10)];
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  const handleCheck = () => {
    if (parseInt(input) === a + b) {
      setMessage("Correct !");
    } else {
      setMessage(`Faux ! La réponse était ${a+b}`);
    }
    setInput("");
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h2>Jeu de Math</h2>
      <p>Combien font {a} + {b} ?</p>
      <input type="number" value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleCheck}>Vérifier</button>
      <p>{message}</p>
    </div>
  );
}

export default MathGame;
