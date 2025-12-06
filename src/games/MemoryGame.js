// src/games/MemoryGame.js
import React, { useState } from "react";

function MemoryGame() {
  const cards = ["🍎","🍌","🍒","🍎","🍌","🍒"];
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const handleClick = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    if (newFlipped.length === 2) {
      const [a, b] = newFlipped;
      if (cards[a] === cards[b]) {
        setMatched([...matched, a, b]);
      }
      setTimeout(() => setFlipped([]), 500);
    }
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h2>Jeu de Mémoire</h2>
      <div style={{display:"flex", justifyContent:"center", gap:"10px"}}>
        {cards.map((c,i) => (
          <div
            key={i}
            onClick={() => handleClick(i)}
            style={{width:"50px", height:"50px", lineHeight:"50px", fontSize:"24px", border:"1px solid #000", cursor:"pointer"}}
          >
            {flipped.includes(i) || matched.includes(i) ? c : "❓"}
          </div>
        ))}
      </div>
      <p>Cartes trouvées : {matched.length/2}</p>
    </div>
  );
}

export default MemoryGame;
