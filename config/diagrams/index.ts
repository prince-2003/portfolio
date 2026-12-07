import type { ProjectDiagram } from "@/types";
import { brqDiagram } from "./brq";
import { cuHomesDiagram } from "./cu-homes";
import { echocareDiagram } from "./echocare";
import { hybridRagDiagram } from "./hybrid-rag";
import { socratesDiagram } from "./socrates";
import { splitrDiagram } from "./splitr";

/**
 * Architecture diagrams, keyed by project id (see `projects` in
 * config/userData.ts). Each diagram lives in its own file in this folder.
 */
export const projectDiagrams: Record<string, ProjectDiagram> = {
  splitr: splitrDiagram,
  echocare: echocareDiagram,
  "hybrid-rag": hybridRagDiagram,
  socrates: socratesDiagram,
  "cu-homes": cuHomesDiagram,
  brq: brqDiagram,
};
