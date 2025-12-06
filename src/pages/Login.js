// src/pages/Login.js
import React, { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Bienvenue ${username}!`);
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Ton pseudo"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}

export default Login;
