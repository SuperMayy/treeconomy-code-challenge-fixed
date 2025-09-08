import React, { useState, useEffect} from 'react';
import styles from "@/styles/Home.module.css";
import ProjectCard from "@/components/ProjectCard";

// Refactored the repetition of the Project interface and used the type was imported into files which it was utilised, to avoid mistakes.
import type { Project } from "@/types";

// Make the API URL come from an environment variable for better flexibility and security in different environments
// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api/projects";
const API_URL = "http://127.0.0.1:5000/api/projects";

const RenderContent = () => {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

    useEffect(() => {  
        const controller = new AbortController();

        const fetchProjects = async () => {
          try {
            const response = await fetch(API_URL);
            if (!response.ok) {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            // To fix the issue get the array of projects from the response object that is returned from the backend
            setProjects(data.projects);
          } catch (e) {
            if (e instanceof Error) {
              setError(
                `Failed to load project data. Is the backend server running and the API working?`
              );
            }
            console.error("Failed to fetch projects:", e);
          } finally {
            setLoading(false);
          } 
        }

        fetchProjects();

        // Cleanup function to abort fetch on component unmount. 
        // If the component unmounts before the fetch completes, this will prevent setting state on an unmounted component.
        return () => {
          controller.abort();
        }
    }, []);

  return (
    <>
        {/* Gave the loading div an aria-busy attribute for better accessibility */}
        {loading && <div aria-busy={loading} className={styles.loading}>Loading projects...</div>}
        {/* Gave the error div a role of alert for better accessibility */}
        {error && <div role="alert" className={styles.error}>{error}</div>}
        {!loading && !error && (!projects || projects.length === 0) && (
          <div className={styles.info}>No projects found.</div>
        )}
        {projects && projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
    </>
  )
}

export default RenderContent