/** @format */

import styles from "@/styles/Home.module.css";
// Removed the property carbon_capture and use only co2_captured_tonnes_per_year
// Refactored the repetition of the Project interface, make it reuable and import the type into files to avoid mistakes.
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article
      className={styles.projectCard}
      aria-labelledby={`project-title-${project.id}`}
    >
      <h2 id={`project-title-${project.id}`}>{project.name}</h2>
      <p>
        <strong>Location:</strong> {project.location}
      </p>
      {/* Removed the repetitive rendering for trees_planted and the extra type assertion as it is always a number */}
      <p>
        <span className={styles.stat}>
          {new Intl.NumberFormat().format(project.trees_planted || 0)}
        </span>{" "}
        trees planted
      </p>
      {/* Fixed Subtle bug: Uses correct property now co2_captured_tonnes_per_year instaed of carbon_capture */}
      <p>
        <span className={styles.stat}> 
          {/* The correct property to use is co2_captured_tonnes_per_year */}
          {new Intl.NumberFormat().format(project.co2_captured_tonnes_per_year || 0)}
        </span>{" "}
        tonnes of CO₂ captured/year
      </p>
    </article>
  );
};

export default ProjectCard;
