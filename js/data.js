/**
 * Shared application data & state.
 * TEAM_MEMBERS powers both the "Team Profiles" page and the sidebar "Development Team" footer.
 */
const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Maria Caliafournoy",
    studentId: "021202600025",
    contribution: "Led the team by coordinating tasks and managing timelines. Oversaw development workflow. Handled deployment using GitHub and Streamlit Community Cloud. Managed version control and repository structure. Ensured final deployment met project requirements.",
    role: "DevOps Manager / Team Leader",
    photoUrl: null,
  },
  {
    id: 2,
    name: "Bintang Prabu Ashar Setiawan",
    studentId: "021202600001",
    contribution: "Conducted thorough testing of all features to detect bugs, UI inconsistencies, and functionality issues. Reported issues to the developers and verified fixes. Reviewed the entire application for quality and completeness. Finalized all project components including documentation and submission file.",
    role: "Quality Assurance (QA) & Finalize",
    photoUrl: null,
  },
  {
    id: 3,
    name: "Gladys Gricelya Puanglangi",
    studentId: "021202600019",
    contribution: "Developed the server-side logic and built the core functional components. Implemented APIs and ensured proper communication flow between the front-end and back-end. Provided full-stack support by assisting with front-end integration and troubleshooting issues during development.",
    role: "Full-Stack Developer & Back-End Developer",
    photoUrl: null,
  },
];

const APP_STATE = {
  activePage: "dashboard", // "dashboard" | "team-profiles" | "graph-matrix" | "java-route-finder"
  nodes: 6,
  edges: 7,
  graphResult: null,
};
