import React from "react";
import reactLogo from "../assets/react.svg";

export function About() {
    return (
        <section className="about-section">
            <img className="avatar" src={reactLogo} height="85" width="85" alt="react"></img>
            <div>
                <h2>Projet de formation CDA - README</h2>
                <p><span># Portfolio React</span> – Projet de formation CDA
                Mini portfolio développé en React dans le cadre de la formation Concepteur Développeur d'Applications.</p>
                <p><span>## Technologies </span>
                    - React
                    - React Router
                    - Context API
                    - JavaScript ES6
                    - API REST
                </p>
                <p>
                    <span>## Fonctionnalités </span>

                    - Authentification utilisateur
                    - Gestion globale de l'utilisateur avec Context API
                    - Affichage des projets
                    - Ajout de projet
                    - Suppression de projet
                    - Navigation avec React Router
                </p>
                <p>
                    <span>## Structure </span>

                    - src/
                    components
                    pages
                    context
                    services
                </p>
                <p>
                    <span>## Lancer le projet </span>

                    - npm install

                    npm run dev
                </p>
                <p>
                    <span>## Auteur </span>

                    - Mathilde</p>
            </div>
        </section>
    )
}

