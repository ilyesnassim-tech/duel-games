import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="game-container">
      <h1>Bienvenue sur Duel Games</h1>
      <p>Participe à des mini-jeux, gagne des points et débloque des badges !</p>
      <Link to="/duel"><button>Commencer un Duel</button></Link>
      <Link to="/leaderboard"><button>Voir le Classement</button></Link>
    </div>
  );
}

export default Home;
