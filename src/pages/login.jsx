import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../assets/login.css"

export function Login() {

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorEmail, setErrorEmail] = useState("");
    const [errorPwd, setErrorPwd] = useState("");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSubmit = async (e) => {

        e.preventDefault();

        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            setErrorEmail("Ce champ ne peut pas être vide.");
            return;
        }
        if (!emailPattern.test(trimmedEmail)) {
            setErrorEmail("Email invalide.");
            return;
        }

        if (!password) {
            setErrorPwd("Ce champ ne peut pas être vide.");
            return;
        }
        if (password !== "test") {
            setErrorPwd("Erreur de mot de passe.");
            return;
        }

        const response = await fetch("http://127.0.0.1:3000/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        login(data.token);

        navigate("/");
    };

    return (
        <form onSubmit={handleSubmit} className="login-form" noValidate>

            <h2>Se connecter</h2>

            <div className="login-inputs">
                <input
                    name="email"
                    id="email"
                    type="email"
                    placeholder="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                        border: errorEmail ? "1px solid red" : "1px solid #ccc"
                    }}
                />
                {errorEmail && <p style={{ color: "red", fontSize: "0.9em", marginTop: "-15px" }}>{errorEmail}</p>}

                <input
                    name="password"
                    id="password"
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                        border: errorPwd ? "1px solid red" : "1px solid #ccc"
                    }}
                />
                {errorPwd && <p style={{ color: "red", fontSize: "0.9em", marginTop: "-15px" }}>{errorPwd}</p>}

                <button type="submit">
                    <p>Login</p>
                </button>
            </div>

        </form>
    );
}