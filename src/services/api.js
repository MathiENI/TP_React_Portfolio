const API_URL = "http://127.0.0.1:3000/";

export async function getProjects() {

    const response = await fetch(`${API_URL}api/projects`);

    return response.json();
}

export async function deleteProject(id, token) {

    const response = await fetch(`${API_URL}api/projects/${id}`, {

        method: "DELETE",

        headers: {
            Authorization: `Bearer ${token}`
        }

    });
    if (!response.ok) {
        throw new Error("Delete failed");
    }
}