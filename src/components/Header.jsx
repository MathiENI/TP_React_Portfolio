import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function Header() {

    const { token, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <header className="header">

            <h1>Portfolio React {token && (<span>- Admin</span>)}</h1>

            {!token ? (
                <div>
                    <button onClick={() => navigate("/lol")}>
                        <p>Try 404</p>
                    </button>

                    <button onClick={() => navigate("/login")}>
                        <p>Login</p>
                    </button>
                </div>

            ) : (

                <div>
                    <button onClick={() => navigate("/lol")}>
                        <p>Try 404</p>
                    </button>

                    <button onClick={() => navigate("/addProject")}>
                        <p>Ajouter un projet</p>
                    </button>

                    <button onClick={() => {
                        logout();
                        navigate("/");
                    }}>
                        <p>Logout</p>
                    </button>
                </div>

            )}

        </header>
    );
}