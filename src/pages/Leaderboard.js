import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";

function Leaderboard() {
  const [leaders, setLeaders] = useState([]);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const q = query(collection(db, "users"), orderBy("score", "desc"), limit(10));
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach(doc => {
        data.push({id: doc.id, ...doc.data()});
      });
      setLeaders(data);
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="game-container">
      <h1>Classement</h1>
      <table style={{width:"100%", borderCollapse:"collapse"}}>
        <thead>
          <tr>
            <th style={{textAlign:"left"}}>#</th>
            <th style={{textAlign:"left"}}>Joueur</th>
            <th style={{textAlign:"left"}}>Score</th>
          </tr>
        </thead>
        <tbody>
          {leaders.map((user, index) => (
            <tr key={user.id} style={{borderBottom:"1px solid #ccc"}}>
              <td>{index + 1}</td>
              <td>{user.email || user.id}</td>
              <td className="score">{user.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;
