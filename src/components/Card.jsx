import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { deleteProject } from "../services/api";

export default function Card({ project, setProjects }) {

    const { token } = useContext(AuthContext);

    const handleDelete = async () => {

        try {
            const confirmDelete = window.confirm(
                "Supprimer ce projet ?"
            );
            if (!confirmDelete) return;

            await deleteProject(project.id, token);

            setProjects(prev =>
                prev.filter(p => p.id !== project.id)
            );
        } catch (error) {
            console.error(error);
        }


    };

    return (

            <li className={"card"}>

                <img src={project.image} alt={project.description} />

                <p>{project.description}</p>

                {token && (
                    <button onClick={handleDelete}>
                        Delete
                    </button>
                )}

            </li>

    );
}