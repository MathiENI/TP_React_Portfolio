import Card from "./Card";

export function Projects({ projects, setProjects }) {

    return (
        <section>

            <h2>Mes projets</h2>

            <ul className="projects-list">

                {projects.map(project => (

                    <Card
                        key={project.id}
                        project={project}
                        setProjects={setProjects}
                    />

                ))}

            </ul>

        </section>
    );
}