import React from "react";
import user from "./user.jsx";
import Mycard2 from "./Mycard2";
import "./App.css";


function Mycard() {

    const handleValider = () => {
        alert("Carte validée avec succès !");
    };

    return (
        <div className="carte">

            <div className="profil">

                <img src={user.photo} alt="Aya" />

                <h2>{user.nom}</h2>

                <p>{user.filiere}</p>

                <Mycard2 />

            </div>

            <div className="bottom">
                <button onClick={handleValider}>
                    Valider
                </button>
            </div>

        </div>
    );
}

export default Mycard;
