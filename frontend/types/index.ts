// speperated the Project interface into its own file to avoid repetition and potential mistakes.
interface Project {
  id: number;
  name: string;
  location: string;
  trees_planted: number;
  co2_captured_tonnes_per_year: number;
}

export type { Project };