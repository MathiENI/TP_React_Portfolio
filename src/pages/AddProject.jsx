import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../assets/addProject.css"

export function AddProject() {

    const { token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [link, setLink] = useState("");

    const generateImage = () => {

        const randomImage = `https://picsum.photos/400/300?random=${Math.random()}`;

        setImage(randomImage);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        await fetch("http://127.0.0.1:3000/api/projects", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },

            body: JSON.stringify({
                description : title,
                image,
                link
            })

        });

        navigate("/", {replace: true});
    };

    return (
        <form onSubmit={handleSubmit} className="project-form">

            <h2>Ajouter un projet</h2>

            <input
                type="text"
                placeholder="Titre"
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                placeholder="Description"
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="button" onClick={generateImage}>
                🎲 Générer une image aléatoire
            </button>

            {image && (

                <img
                    src={image}
                    alt="preview"
                    style={{ width: "300px", marginTop: "10px" }}
                />

            )}

            <button type="submit">
                <p>Ajouter</p>
            </button>

        </form>
    );
}