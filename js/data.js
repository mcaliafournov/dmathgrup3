/**
 * Shared application data & state.
 * TEAM_MEMBERS powers both the "Team Profiles" page and the sidebar "Development Team" footer.
 */
const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Maria Caliafournov",
    studentId: "021202600025",
    contribution: "Developing",
    role: "Creator",
    photoUrl: null,
  },
  {
    id: 2,
    name: "Bintang Prabu Ashar Setiawan",
    studentId: "021202600001",
    contribution: "Developing",
    role: "Creator",
    photoUrl: null,
  },
  {
    id: 3,
    name: "Gladys Gricelya Puanglangi",
    studentId: "021202600019",
    contribution: "Developing",
    role: "Creator",
    photoUrl: null,
  },
];

const APP_STATE = {
  activePage: "dashboard", // "dashboard" | "team-profiles" | "graph-matrix" | "java-route-finder"
  nodes: 6,
  edges: 7,
  graphResult: null,
};
