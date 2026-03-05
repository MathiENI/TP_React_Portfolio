import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function Logout({ setToken }) {

    const navigate = useNavigate();

    useEffect(() => {
        setToken("");
        navigate("/");
    }, [navigate, setToken]);

    return null;
}