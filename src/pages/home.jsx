import { useEffect, useState } from "react";
import { getProjects } from "../services/api";

import {Projects} from "../components/Projects";
import {About} from "../components/About.jsx";

export function Home() {

    const [projects, setProjects] = useState([]);

    useEffect(() => {

        async function fetchProjects() {

            const data = await getProjects();
            setProjects(data);

            if (!projects.length) {
                return <p>Chargement des projets...</p>
            }

        }

        fetchProjects();

    }, []);

    return (
        <main>
            <About/>
            <Projects
                projects={projects}
                setProjects={setProjects}
            />

        </main>
    );
}