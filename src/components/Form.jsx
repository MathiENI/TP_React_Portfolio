import { useState } from "react";

export default function Form({ setToken, closeModal }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorEmail, setErrorEmail] = useState("");
    const [errorPassword, setErrorPassword] = useState("");

    const validateEmail = (value) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateEmail(email)) {
            setErrorEmail("Email invalide");
            return;
        }

        if (!password) {
            setErrorPassword("Mot de passe requis");
            return;
        }

        try {
            const response = await fetch("http://127.0.0.1:3000/api/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Erreur de connexion");
                return;
            }

            setToken(data.token);
            closeModal();

        } catch (err) {
            alert("Erreur serveur");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                value={email}
                onChange={(e) => {
                    setEmail(e.target.value);
                    setErrorEmail("");
                }}
                placeholder="Email"
            />
            {errorEmail && <p style={{ color: "red" }}>{errorEmail}</p>}

            <input
                type="password"
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value);
                    setErrorPassword("");
                }}
                placeholder="Password"
            />
            {errorPassword && <p style={{ color: "red" }}>{errorPassword}</p>}

            <button type="submit">Connexion</button>
        </form>
    );
}