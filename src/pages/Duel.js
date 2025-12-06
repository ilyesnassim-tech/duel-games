import React, { useState } from "react";
import QuizGame from "../games/QuizGame";
import ReflexGame from "../games/ReflexGame";
import LogicGame from "../games/LogicGame";
import MemoryGame from "../games/MemoryGame";
import MathGame from "../games/MathGame";
import { db } from "../firebase";
import { doc, setDoc, getDoc } from "firebase/firestore";

const miniGames = [QuizGame, ReflexGame, LogicGame, MemoryGame, MathGame];

function Duel({ userId }) {
  const [current, setCurrent] = useState(0);
  const [scoreTotal, setScoreTotal] = useState(0);
  const shuffledGames = [...miniGames].sort(() => Math.random() - 0.5);

  const handleComplete = async (score) => {
    const total = scoreTotal + score;
    setScoreTotal(total);
    if(current + 1 < shuffledGames.length) setCurrent(current + 1);
    else {
      alert("Duel terminé ! Score total: " + total);
      // Sauvegarde score dans Firestore
      if(userId) {
        const userRef = doc(db, "users", userId);
        const docSnap = await getDoc(userRef);
        if(docSnap.exists()) {
          await setDoc(userRef, {score: total}, {merge:true});
        } else {
          await setDoc(userRef, {score: total});
        }
      }
    }
  };

  const GameComponent = shuffledGames[current];

  return (
    <div className="game-container">
      <h1>Duel</h1>
      <GameComponent onComplete={handleComplete} />
      <p className="score">Score actuel: {scoreTotal}</p>
    </div>
  );
}

export default Duel;
