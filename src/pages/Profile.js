import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

function Profile() {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      if(auth.currentUser){
        const userRef = doc(db, "users", auth.currentUser.uid);
        const docSnap = await getDoc(userRef);
        if(docSnap.exists()){
          setUserData(docSnap.data());
        }
      }
    };
    fetchUser();
  }, []);

  if(!userData) return <div className="game-container"><h2>Chargement...</h2></div>;

  const badges = [];
  if(userData.score >= 5) badges.push("Novice");
  if(userData.score >= 10) badges.push("Pro");
  if(userData.score >= 20) badges.push("Champion");

  return (
    <div className="game-container">
      <h1>Profil de {auth.currentUser?.email}</h1>
      <p className="score">Score total: {userData.score}</p>
      <h3>Badges :</h3>
      <div style={{display:"flex", gap:"10px", justifyContent:"center"}}>
        {badges.map((b,i) => <span key={i} style={{
          padding:"8px 12px",
          borderRadius:"8px",
          background: "linear-gradient(90deg, #ff6a00, #ee0979)",
          color:"#fff",
          fontWeight:"bold"
        }}>{b}</span>)}
      </div>
    </div>
  );
}

export default Profile;
