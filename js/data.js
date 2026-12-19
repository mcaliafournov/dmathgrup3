/**
 * Shared application data & state.
 * TEAM_MEMBERS powers both the "Team Profiles" page and the sidebar "Development Team" footer.
 */
const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Maria Caliafournoy",
    studentId: "021202600025",
    contribution: "<br><br>✯ Led the team by coordinating tasks and managing timelines.<br>✯ Oversaw the entire development workflow.<br>✯ Handled deployment using GitHub and Streamlit Community Cloud.<br>✯ Managed version control and repository structure.<br>✯ Ensured final deployment met project requirements.",
    role: "DevOps & Project Manager / Team Leader",
    photoUrl: "maria.jpeg",
  },
  {
    id: 2,
    name: "Bintang Prabu Ashar Setiawan",
    studentId: "021202600001",
    contribution: "<br><br>✯ Conducted thorough testing of all features to detect bugs, UI inconsistencies, and functionality issues.<br>✯ Reported issues to the developers and verified fixes to ensure the system operated smoothly.<br>✯ Reviewed the entire web application for quality, completeness, and user experience before final submission.<br>✯ Finalized all project components, including documentation, formatting, and the submission file.<br>✯ Ensured that the deployed website and project report met academic standards and were error-free.",
    role: "Quality Assurance (QA) & Finalize",
    photoUrl: "bintang.jpeg",
  },
  {
    id: 3,
    name: "Gladys Gricelya Puanglangi",
    studentId: "021202600019",
    contribution: "<br><br>✯ Developed the server-side logic and built the core functionalities required for the web application.<br>✯ Designed and managed the data flow between the front-end and back-end components.<br>✯ Implemented APIs and ensured proper communication between the user interface and the database.<br>✯ Provided full-stack support by assisting with front-end integration and troubleshooting issues during development.<br>✯ Ensured the overall performance, stability, and functionality of the system.",
    role: "Back-End Developer & Full-Stack Developer",
    photoUrl: "gladys.jpeg",
  },
];

const APP_STATE = {
  activePage: "dashboard", // "dashboard" | "team-profiles" | "graph-matrix" | "java-route-finder"
  nodes: 6,
  edges: 7,
  graphResult: null,
};
