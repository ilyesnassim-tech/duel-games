// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <div>Duel Games</div>
      <ul>
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/duel">Duel</Link></li>
        <li><Link to="/leaderboard">Classement</Link></li>
        <li><Link to="/profile">Profil</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
