import React, { useEffect, useState } from 'react';
import api from "../api.js";
import AddProjectForm from './AddProjectForm';

const ProjectList = () => {
    const [projects, setProjects] = useState([]);

    const fetchProjects = async () => {
        try {
            const response = await api.get('/projects');
            setProjects(response.data.projects);
        } catch (error) {
            console.error("Error fetching projects", error);
        }
    };

    const addProject = async (projectName) => {
        try {
            await api.post('/projects', { name: projectName });
            fetchProjects();
        } catch (error) {
            console.error("Error adding project", error);
        }
    };


    useEffect(() => {
        fetchProjects();
    }, []);

    return (
        <div>
            <h2>Projects</h2>
            <ul>
                {projects.map((project, index) => {
                    <li key={index}>{project.name}</li>
                })}
            </ul>
            <AddProjectForm addProject={addProject} />
        </div>
    );
};

export default ProjectList;

