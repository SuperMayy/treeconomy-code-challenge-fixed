// This vanilla JS file uses modern browser features to mimic a 
// component-based structure without a framework.
import type { Project } from './types';

// Make the API URL come from an environment variable for better flexibility and security in different environments
// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:5000/api/projects";
const API_URL = 'http://127.0.0.1:5000/api/projects';

/**
 * Main application component to initialize the UI.
 * Fixed the rendering BUG. The root container will now be properly populated.
 */
const App = () => {
    // There is an element with id 'root' in the HTML file.
    // However, if this script is loaded before the DOM is fully parsed, document.getElementById('root') will return null.
    // To fix this ensure the script is loaded at the end of the body or wrap this code in a DOMContentLoaded event listener.
    function initializeUI() {
        const container = document.getElementById('root');
        if (!container){
            console.error("Root container not found");
            return;
        }
    
        container.innerHTML = ` 
            <header>
                <h1>Treeconomy</h1>
                <p>Monitoring Global Reforestation Efforts</p>
            </header>
            <main>
                <div id="projects-container" class="projects-container" aria-live="polite">
                    <div class="loading">Loading projects...</div>
                </div>
            </main>
        `;
    }
    document.addEventListener('DOMContentLoaded', () => { 
        initializeUI();
     });

    fetchProjects();
};

/**
 * Fetches project data from the backend API.
 */
const fetchProjects = async () => {
    const container = document.getElementById('projects-container');
    if (!container) return;

    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const projects = await response.json();
        renderProjects(projects);
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        container.innerHTML = `<div class="error">Failed to load project data. Is the backend server running and the API working?</div>`;
    }
};

// Using the imported Project type to ensure type safety
const renderProjects = (projects: Project[]) => {
    const container = document.getElementById('projects-container');
    if (!container) return;

    if (!projects || projects.length === 0) {
        container.innerHTML = `<div class="info">No projects found.</div>`;
        return;
    }
    
    const projectCards = projects.map(project => `
        <article class="project-card" aria-labelledby="project-title-${project.id}">
            <h2 id="project-title-${project.id}">${project.name}</h2>
            <p><strong>Location:</strong> ${project.location}</p>
            <p><span class="stat">${new Intl.NumberFormat().format(project.trees_planted || 0)}</span> trees planted</p>
            
            <!-- The correct object key was used. -->
            <p><span class="stat">${new Intl.NumberFormat().format(project.co2_captured_tonnes_per_year || 0)}</span> tonnes of CO₂ captured/year</p>
        </article>
    `).join('');

    container.innerHTML = projectCards;
};

// Initialize the app
App();