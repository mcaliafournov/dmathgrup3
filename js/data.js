/**
 * Shared application data & state.
 * TEAM_MEMBERS powers both the "Team Profiles" page and the sidebar "Development Team" footer.
 */
const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Maria Caliafournoy",
    studentId: "021202600025",
    contribution: "DevOps & Project Manager / Team Leader\n\n✯ Led the team by coordinating tasks and managing timelines.\n✯ Oversaw the entire development workflow.\n✯ Handled deployment using GitHub and Streamlit Community Cloud.\n✯ Managed version control and repository structure.\n✯ Ensured final deployment met project requirements.",
    role: "DevOps & Project Manager / Team Leader",
    photoUrl: null,
  },
  {
    id: 2,
    name: "Bintang Prabu Ashar Setiawan",
    studentId: "021202600001",
    contribution: "Quality Assurance (QA) & Finalize\n\n✯ Conducted thorough testing of all features to detect bugs, UI inconsistencies, and functionality issues.\n✯ Reported issues to the developers and verified fixes to ensure the system operated smoothly.\n✯ Reviewed the entire web application for quality, completeness, and user experience before final submission.\n✯ Finalized all project components, including documentation, formatting, and the submission file.\n✯ Ensured that the deployed website and project report met academic standards and were error-free.",
    role: "Quality Assurance (QA) & Finalize",
    photoUrl: null,
  },
  {
    id: 3,
    name: "Gladys Gricelya Puanglangi",
    studentId: "021202600019",
    contribution: "Back-End Developer & Full-Stack Developer\n\n✯ Developed the server-side logic and built the core functionalities required for the web application.\n✯ Designed and managed the data flow between the front-end and back-end components.\n✯ Implemented APIs and ensured proper communication between the user interface and the database.\n✯ Provided full-stack support by assisting with front-end integration and troubleshooting issues during development.\n✯ Ensured the overall performance, stability, and functionality of the system.",
    role: "Back-End Developer & Full-Stack Developer",
    photoUrl: null,
  },
];

const APP_STATE = {
  activePage: "dashboard", // "dashboard" | "team-profiles" | "graph-matrix" | "java-route-finder"
  nodes: 6,
  edges: 7,
  graphResult: null,
};
