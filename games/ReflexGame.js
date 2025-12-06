import React, { useState, useEffect } from "react";

function ReflexGame({ onComplete }) {
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => onComplete(clicks), 5000);
    return () => clearTimeout(timer);
  }, [clicks, onComplete]);

  return (
    <div className="game-container">
      <h2>Clique le plus vite possible !</h2>
      <button onClick={() => setClicks(clicks + 1)}>Clique-moi</button>
      <p className="score">Score actuel: {clicks}</p>
    </div>
  );
}

export default ReflexGame;
