/**
 * Main application controller: routing, sidebar, and page rendering.
 */

(function () {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const closeSidebarBtn = document.getElementById("close-sidebar-btn");
  const mainContent = document.getElementById("main-content");
  const sidebarTeamList = document.getElementById("sidebar-team-list");
  const navLinks = document.querySelectorAll(".nav-link");

  // Active tab inside Graph Matrix App ("visualization" | "degrees" | "matrix")
  let activeGraphTab = "visualization";

  // State for Java Route Finder
  const routeState = {
    startId: "jakarta",
    endId: "surabaya",
    useOSRM: true,
    showAlternatives: true,
    routes: [],
    selectedIndex: 0,
    usedFallback: false,
    mapInstance: null,
    mapLayers: null,
  };

  function openSidebar() {
    sidebar.classList.remove("-translate-x-full");
    backdrop.classList.remove("hidden");
  }

  function closeSidebar() {
    sidebar.classList.add("-translate-x-full");
    backdrop.classList.add("hidden");
  }

  mobileMenuBtn.addEventListener("click", openSidebar);
  closeSidebarBtn.addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);

  function renderSidebarTeam() {
    sidebarTeamList.innerHTML = TEAM_MEMBERS.map(
      (member) => `
        <li class="truncate" title="${member.name} (${member.studentId})">
          ${member.name} (${member.studentId})
        </li>
      `
    ).join("");
  }

  function updateActiveNav() {
    navLinks.forEach((btn) => {
      const page = btn.getAttribute("data-page");
      if (page === APP_STATE.activePage) {
        btn.classList.add("nav-pill-active");
        btn.classList.remove("text-espresso-900", "hover:bg-parchment-300/60");
      } else {
        btn.classList.remove("nav-pill-active");
        btn.classList.add("text-espresso-900", "hover:bg-parchment-300/60");
      }
    });
  }

  function navigateTo(page) {
    APP_STATE.activePage = page;
    updateActiveNav();
    closeSidebar();
    renderCurrentPage();
  }

  navLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateTo(btn.getAttribute("data-page"));
    });
  });

  /* ==================== PAGE RENDERERS ==================== */

  function renderDashboardPage() {
    const quickCards = [
      {
        title: "Team Profiles",
        page: "team-profiles",
        description: "Meet the three group members, their student IDs, roles, and contributions to this project.",
        icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />`,
      },
      {
        title: "Graph Matrix App",
        page: "graph-matrix",
        description: "Generate undirected weighted graphs, inspect node degrees, and analyze adjacency matrix properties.",
        icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />`,
      },
      {
        title: "Java Route Finder",
        page: "java-route-finder",
        description: "Plan driving routes across Java Island using OSRM routing and Dijkstra's shortest-path algorithm.",
        icon: `<path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />`,
      },
    ];

    const learningPoints = [
      "How to represent a graph as an adjacency matrix",
      "How matrix powers show number of paths",
      "How to find the shortest path between two nodes",
    ];

    mainContent.innerHTML = `
      <section class="page-fade-in space-y-6">
        <!-- Page Title -->
        <div>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold tracking-wide uppercase text-espresso-900">
            Dashboard
          </h2>
          <div class="gold-divider my-3"></div>
        </div>

        <!-- Welcome Banner -->
        <div class="parchment-card rounded-2xl p-6 sm:p-8">
          <h3 class="font-serif text-2xl sm:text-3xl font-bold text-espresso-900 leading-snug">
            Welcome to Our Final Project Graph Theory &amp; Matrix Application
          </h3>
          <p class="text-sm sm:text-base text-espresso-700 mt-3 max-w-3xl leading-relaxed">
            Explore how graphs and matrices work together to model connections, calculate paths, and find the shortest route.
          </p>
        </div>

        <!-- 3 Navigation Cards Side-by-Side -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${quickCards
            .map(
              (card) => `
                <article class="parchment-card rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <div>
                    <div class="w-11 h-11 rounded-xl bg-parchment-200 border border-gold-400/40 text-gold-700 flex items-center justify-center mb-4">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                        ${card.icon}
                      </svg>
                    </div>
                    <h4 class="font-serif text-xl font-bold text-espresso-900">${card.title}</h4>
                    <p class="text-sm text-espresso-700 mt-2 leading-relaxed">
                      ${card.description}
                    </p>
                  </div>

                  <div class="mt-5 pt-4 border-t border-parchment-200">
                    <button
                      type="button"
                      data-nav-target="${card.page}"
                      class="dashboard-view-btn btn-gold w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
                    >
                      <span>View</span>
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>

        <!-- What will you learn here? -->
        <div class="parchment-card rounded-2xl p-6 sm:p-8">
          <h3 class="font-serif text-2xl font-bold text-espresso-900 mb-4">
            What will you learn here?
          </h3>
          <ul class="space-y-3">
            ${learningPoints
              .map(
                (point) => `
                  <li class="flex items-start gap-3 text-sm sm:text-base text-espresso-800">
                    <span class="mt-0.5 w-5 h-5 rounded-full bg-parchment-200 border border-gold-400/60 text-gold-700 flex items-center justify-center shrink-0">
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span>${point}</span>
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>
      </section>
    `;

    document.querySelectorAll(".dashboard-view-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo(btn.getAttribute("data-nav-target"));
      });
    });
  }

  function renderTeamProfilesPage() {
    const cardsHtml = TEAM_MEMBERS.map(
      (member) => `
        <article class="profile-card-frame rounded-2xl p-7 flex flex-col items-center text-center hover:shadow-lg transition-shadow">
          <div class="w-28 h-28 rounded-full bg-parchment-200 border-2 border-gold-400/60 flex items-center justify-center mb-5 overflow-hidden shadow-inner">
            ${
              member.photoUrl
                ? `<img src="${member.photoUrl}" alt="${member.name}" class="w-full h-full object-cover" />`
                : `<svg class="w-14 h-14 text-gold-600" fill="none" stroke="currentColor" stroke-width="1.4" viewBox="0 0 24 24">
                     <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                   </svg>`
            }
          </div>

          <h3 class="font-serif text-2xl font-bold text-espresso-900">${member.name}</h3>
          <p class="text-xs text-espresso-700 mt-1">
            ID: ${member.studentId}
          </p>

          <div class="w-full border-t border-parchment-300 mt-5 pt-4 space-y-2 text-sm text-left">
            <div class="flex justify-between gap-2">
              <span class="text-espresso-700">As</span>
              <span class="font-semibold text-espresso-900">${member.role}</span>
            </div>
            <div class="flex justify-between gap-2">
              <span class="text-espresso-700">Contribution</span>
              <span class="font-semibold text-espresso-900">${member.contribution}</span>
            </div>
          </div>

          <span class="mt-5 inline-block px-5 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-parchment-200 to-parchment-300 border border-gold-400/50 text-espresso-900">
            Active
          </span>
        </article>
      `
    ).join("");

    mainContent.innerHTML = `
      <section class="page-fade-in">
        <div class="mb-7">
          <h2 class="font-serif text-3xl sm:text-4xl font-bold tracking-wide uppercase text-espresso-900">
            Team Profiles
          </h2>
          <div class="gold-divider my-3"></div>
          <p class="text-sm text-espresso-700">Meet the members behind Discrete Mathematics Group 3</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${cardsHtml}
        </div>
      </section>
    `;
  }

  function renderGraphMatrixPage() {
    if (!APP_STATE.graphResult) {
      const initialGraph = generateUndirectedGraph(APP_STATE.nodes, APP_STATE.edges);
      APP_STATE.graphResult = analyzeGraph(initialGraph);
    }

    const maxEdges = getMaxEdges(APP_STATE.nodes);

    mainContent.innerHTML = `
      <section class="page-fade-in space-y-6">
        <!-- Page Title -->
        <div>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold tracking-wide uppercase text-espresso-900">
            Graph Matrix Application
          </h2>
          <div class="gold-divider my-3"></div>
          <p class="text-sm text-espresso-700">
            Interactive tool for analyzing graph structures — configure graph parameters, compute node degrees, and visualize the adjacency matrix.
          </p>
        </div>

        <!-- Section Tab Pills -->
        <div class="flex flex-wrap gap-3">
          <button
            type="button"
            data-tab="visualization"
            class="graph-tab-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18" />
            </svg>
            Graph Visualization
          </button>

          <button
            type="button"
            data-tab="degrees"
            class="graph-tab-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Node Degrees
          </button>

          <button
            type="button"
            data-tab="matrix"
            class="graph-tab-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Adjacency Matrix
          </button>
        </div>

        <!-- Main Workspace Grid: Left = Graph Configuration, Right = Active Section -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- a. Graph Configuration -->
          <div class="lg:col-span-5 parchment-card rounded-2xl p-6">
            <div class="flex items-center gap-2.5 mb-5">
              <svg class="w-5 h-5 text-gold-700" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              <h3 class="font-serif text-xl font-bold text-espresso-900">Graph Configuration</h3>
            </div>

            <form id="graph-input-form" class="space-y-5">
              <!-- Nodes Slider + Number -->
              <div>
                <div class="flex items-center justify-between mb-2">
                  <label for="input-nodes" class="text-sm font-medium text-espresso-800">
                    Number of Nodes: <span id="nodes-value-label" class="font-bold text-espresso-900">${APP_STATE.nodes}</span>
                  </label>
                  <span class="text-xs text-espresso-700">(2 – 15)</span>
                </div>
                <div class="flex items-center gap-3">
                  <input
                    id="slider-nodes"
                    type="range"
                    min="2"
                    max="15"
                    value="${APP_STATE.nodes}"
                    class="gold-slider flex-1"
                  />
                  <input
                    id="input-nodes"
                    type="number"
                    min="2"
                    max="15"
                    value="${APP_STATE.nodes}"
                    required
                    class="w-16 rounded-lg border border-parchment-300 bg-white px-2 py-1 text-center text-sm font-semibold text-espresso-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
              </div>

              <!-- Edges Slider + Number -->
              <div>
                <div class="flex items-center justify-between mb-2">
                  <label for="input-edges" class="text-sm font-medium text-espresso-800">
                    Number of Edges: <span id="edges-value-label" class="font-bold text-espresso-900">${APP_STATE.edges}</span>
                  </label>
                  <span id="edges-range-hint" class="text-xs text-espresso-700">(0 – ${maxEdges})</span>
                </div>
                <div class="flex items-center gap-3">
                  <input
                    id="slider-edges"
                    type="range"
                    min="0"
                    max="${maxEdges}"
                    value="${APP_STATE.edges}"
                    class="gold-slider flex-1"
                  />
                  <input
                    id="input-edges"
                    type="number"
                    min="0"
                    max="${maxEdges}"
                    value="${APP_STATE.edges}"
                    required
                    class="w-16 rounded-lg border border-parchment-300 bg-white px-2 py-1 text-center text-sm font-semibold text-espresso-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                class="btn-gold w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                Generate Random Graph
              </button>

              <p class="text-xs text-espresso-700 text-center">
                Generates an undirected weighted graph with random edge weights (1–10).
              </p>
              <p id="input-error-msg" class="text-xs text-rose-700 font-medium hidden text-center"></p>
            </form>
          </div>

          <!-- Right Panel: Active Tab Content -->
          <div class="lg:col-span-7 space-y-6">
            <!-- b. Graph Visualization -->
            <div id="tab-panel-visualization" class="parchment-card rounded-2xl p-6 ${activeGraphTab === "visualization" ? "" : "hidden"}">
              <div class="flex items-center justify-between mb-3">
                <div class="flex items-center gap-2.5">
                  <svg class="w-5 h-5 text-gold-700" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4" />
                  </svg>
                  <h3 class="font-serif text-xl font-bold text-espresso-900">Graph Visualization</h3>
                </div>
                <span class="text-xs text-espresso-700">Undirected • Drag nodes</span>
              </div>

              <div class="bg-parchment-100/70 rounded-xl border border-parchment-300 p-2 overflow-hidden">
                <canvas id="graph-canvas" class="w-full block"></canvas>
              </div>

              <!-- Graph Information Pills -->
              <div id="graph-info-list" class="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs"></div>
            </div>

            <!-- c. Node Degrees -->
            <div id="tab-panel-degrees" class="parchment-card rounded-2xl p-6 space-y-6 ${activeGraphTab === "degrees" ? "" : "hidden"}">
              <div>
                <h3 class="font-serif text-xl font-bold text-espresso-900 mb-3">Node Degrees Calculation</h3>
                <div id="degree-bar-chart" class="bg-parchment-100/70 rounded-xl border border-parchment-300 p-3"></div>
              </div>

              <div>
                <h4 class="font-serif text-lg font-bold text-espresso-900 mb-2">Degree Statistics</h4>
                <div class="overflow-x-auto rounded-xl border border-parchment-300 max-h-72 overflow-y-auto">
                  <table class="w-full text-sm text-left">
                    <thead class="bg-parchment-200 text-espresso-800 text-xs uppercase sticky top-0">
                      <tr>
                        <th class="px-4 py-2.5 font-semibold">Node</th>
                        <th class="px-4 py-2.5 font-semibold">Degree</th>
                      </tr>
                    </thead>
                    <tbody id="degree-stats-tbody" class="divide-y divide-parchment-200 bg-white/70"></tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- d. Adjacency Matrix -->
            <div id="tab-panel-matrix" class="parchment-card rounded-2xl p-6 space-y-6 ${activeGraphTab === "matrix" ? "" : "hidden"}">
              <div>
                <h3 class="font-serif text-xl font-bold text-espresso-900 mb-3">Adjacency Matrix</h3>
                <div id="adjacency-matrix-container" class="overflow-x-auto rounded-xl border border-parchment-300"></div>
              </div>

              <div>
                <h4 class="font-serif text-lg font-bold text-espresso-900 mb-3">Matrix Properties</h4>
                <dl id="matrix-properties-list" class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs"></dl>
              </div>

              <div>
                <h4 class="font-serif text-lg font-bold text-espresso-900 mb-2">Matrix Heatmap</h4>
                <div id="matrix-heatmap-container" class="bg-parchment-100/70 rounded-xl border border-parchment-300 p-4"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    attachGraphMatrixHandlers();
    updateGraphTabStyles();
    renderGraphMatrixResults();
  }

  function updateGraphTabStyles() {
    document.querySelectorAll(".graph-tab-btn").forEach((btn) => {
      const tab = btn.getAttribute("data-tab");
      if (tab === activeGraphTab) {
        btn.classList.add("nav-pill-active");
        btn.classList.remove("bg-parchment-50", "border", "border-parchment-300", "text-espresso-800", "hover:bg-parchment-200");
      } else {
        btn.classList.remove("nav-pill-active");
        btn.classList.add("bg-parchment-50", "border", "border-parchment-300", "text-espresso-800", "hover:bg-parchment-200");
      }
    });

    ["visualization", "degrees", "matrix"].forEach((tab) => {
      const panel = document.getElementById(`tab-panel-${tab}`);
      if (panel) {
        panel.classList.toggle("hidden", tab !== activeGraphTab);
      }
    });
  }

  function attachGraphMatrixHandlers() {
    const nodesSlider = document.getElementById("slider-nodes");
    const nodesInput = document.getElementById("input-nodes");
    const nodesLabel = document.getElementById("nodes-value-label");

    const edgesSlider = document.getElementById("slider-edges");
    const edgesInput = document.getElementById("input-edges");
    const edgesLabel = document.getElementById("edges-value-label");
    const rangeHint = document.getElementById("edges-range-hint");

    const errorMsg = document.getElementById("input-error-msg");
    const form = document.getElementById("graph-input-form");

    function syncNodes(val) {
      const n = parseInt(val, 10);
      if (Number.isNaN(n)) return;
      const clampedN = Math.max(2, Math.min(15, n));
      nodesSlider.value = clampedN;
      nodesInput.value = clampedN;
      nodesLabel.textContent = clampedN;

      const maxE = getMaxEdges(clampedN);
      edgesSlider.max = maxE;
      edgesInput.max = maxE;
      rangeHint.textContent = `(0 – ${maxE})`;

      const currE = parseInt(edgesInput.value, 10) || 0;
      if (currE > maxE) {
        syncEdges(maxE);
      }
    }

    function syncEdges(val) {
      const m = parseInt(val, 10);
      if (Number.isNaN(m)) return;
      const maxE = parseInt(edgesInput.max, 10);
      const clampedM = Math.max(0, Math.min(maxE, m));
      edgesSlider.value = clampedM;
      edgesInput.value = clampedM;
      edgesLabel.textContent = clampedM;
    }

    nodesSlider.addEventListener("input", () => syncNodes(nodesSlider.value));
    nodesInput.addEventListener("input", () => {
      const n = parseInt(nodesInput.value, 10);
      if (!Number.isNaN(n) && n >= 2 && n <= 15) {
        syncNodes(n);
      }
    });

    edgesSlider.addEventListener("input", () => syncEdges(edgesSlider.value));
    edgesInput.addEventListener("input", () => {
      const m = parseInt(edgesInput.value, 10);
      const maxE = parseInt(edgesInput.max, 10);
      if (!Number.isNaN(m) && m >= 0 && m <= maxE) {
        syncEdges(m);
      }
    });

    document.querySelectorAll(".graph-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGraphTab = btn.getAttribute("data-tab");
        updateGraphTabStyles();
        renderGraphMatrixResults();
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errorMsg.classList.add("hidden");

      const n = parseInt(nodesInput.value, 10);
      const m = parseInt(edgesInput.value, 10);

      if (Number.isNaN(n) || n < 2 || n > 15) {
        errorMsg.textContent = "Please enter a valid number of Nodes between 2 and 15.";
        errorMsg.classList.remove("hidden");
        return;
      }

      const maxE = getMaxEdges(n);
      if (Number.isNaN(m) || m < 0 || m > maxE) {
        errorMsg.textContent = `Please enter a valid number of Edges between 0 and ${maxE} for ${n} nodes.`;
        errorMsg.classList.remove("hidden");
        return;
      }

      APP_STATE.nodes = n;
      APP_STATE.edges = m;
      const graph = generateUndirectedGraph(n, m);
      APP_STATE.graphResult = analyzeGraph(graph);
      renderGraphMatrixResults();
    });
  }

  function renderGraphMatrixResults() {
    const res = APP_STATE.graphResult;
    if (!res) return;

    const maxEdges = getMaxEdges(res.nodes);

    // 1. Graph Canvas (only draw when visible so clientWidth is accurate)
    if (activeGraphTab === "visualization") {
      const canvas = document.getElementById("graph-canvas");
      if (canvas) {
        renderGraphCanvas(canvas, res.nodes, res.edgeList);
      }
    }

    // 2. Graph Information Pills
    const graphInfoList = document.getElementById("graph-info-list");
    if (graphInfoList) {
      const isConnected = res.graphInfo.connected === "Yes";
      graphInfoList.innerHTML = `
        <span class="px-3 py-1.5 rounded-full bg-parchment-200 border border-parchment-300 text-espresso-900 font-medium">
          Nodes: <strong>${res.graphInfo.nodes}</strong>
        </span>
        <span class="px-3 py-1.5 rounded-full bg-parchment-200 border border-parchment-300 text-espresso-900 font-medium">
          Edges: <strong>${res.graphInfo.edges}/${maxEdges}</strong> max
        </span>
        <span class="px-3 py-1.5 rounded-full bg-parchment-200 border border-parchment-300 text-espresso-900 font-medium">
          Density: <strong>${res.graphInfo.density}</strong>
        </span>
        <span class="px-3 py-1.5 rounded-full border font-semibold ${
          isConnected
            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
            : "bg-rose-50 border-rose-200 text-rose-800"
        }">
          Connected: ${res.graphInfo.connected}
        </span>
      `;
    }

    // 3. Node Degrees Bar Chart & Table
    if (activeGraphTab === "degrees") {
      const barChartContainer = document.getElementById("degree-bar-chart");
      if (barChartContainer) {
        renderDegreeBarChart(barChartContainer, res.degrees);
      }
    }

    const degreeTbody = document.getElementById("degree-stats-tbody");
    if (degreeTbody) {
      degreeTbody.innerHTML = res.degrees
        .map((deg, idx) => {
          const label = deg === 1 ? "Connection" : "Connection(s)";
          return `
            <tr class="hover:bg-parchment-100/60">
              <td class="px-4 py-2 font-semibold text-espresso-900">Node ${idx + 1}</td>
              <td class="px-4 py-2 text-espresso-700">${deg} ${label}</td>
            </tr>
          `;
        })
        .join("");
    }

    // 4. Adjacency Matrix Table
    const matrixContainer = document.getElementById("adjacency-matrix-container");
    if (matrixContainer) {
      const n = res.nodes;
      const headerCols = Array.from({ length: n }, (_, i) => `<th class="px-3 py-2 text-center font-semibold text-espresso-800 bg-parchment-200">${i + 1}</th>`).join("");
      const rowsHtml = res.matrix
        .map((row, rIdx) => {
          const cells = row
            .map((val) => {
              const highlight = val !== 0 ? "font-bold text-gold-700 bg-parchment-200/60" : "text-espresso-700/50";
              return `<td class="px-3 py-2 text-center border-t border-parchment-200 ${highlight}">${val}</td>`;
            })
            .join("");
          return `
            <tr>
              <th class="px-3 py-2 text-center font-semibold text-espresso-800 bg-parchment-200 border-t border-parchment-300">${rIdx + 1}</th>
              ${cells}
            </tr>
          `;
        })
        .join("");

      matrixContainer.innerHTML = `
        <table class="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr>
              <th class="px-3 py-2 bg-parchment-300/70 text-espresso-800 font-semibold"></th>
              ${headerCols}
            </tr>
          </thead>
          <tbody class="bg-white/70">
            ${rowsHtml}
          </tbody>
        </table>
      `;
    }

    // 5. Matrix Properties
    const propsList = document.getElementById("matrix-properties-list");
    if (propsList) {
      const mp = res.matrixProperties;
      const items = [
        { label: "Shape", value: mp.shape },
        { label: "Total Elements", value: mp.totalElements },
        { label: "Non-Zero Elements", value: mp.nonZeroElements },
        { label: "Matrix Density", value: mp.matrixDensity },
        { label: "Symmetric", value: mp.symmetric },
        { label: "Trace", value: mp.trace },
      ];
      propsList.innerHTML = items
        .map(
          (item) => `
            <div class="rounded-xl bg-parchment-100 border border-parchment-300 px-3.5 py-2.5">
              <dt class="text-espresso-700 mb-0.5">${item.label}</dt>
              <dd class="text-sm font-bold text-espresso-900">${item.value}</dd>
            </div>
          `
        )
        .join("");
    }

    // 6. Matrix Heatmap
    const heatmapContainer = document.getElementById("matrix-heatmap-container");
    if (heatmapContainer) {
      renderMatrixHeatmap(heatmapContainer, res.matrix);
    }
  }

  /* ==================== JAVA ROUTE FINDER ==================== */

  function renderJavaRouteFinderPage() {
    const cityOptions = (selectedId) =>
      JAVA_CITIES.map(
        (c) => `<option value="${c.id}" ${c.id === selectedId ? "selected" : ""}>${c.name} (${c.province})</option>`
      ).join("");

    mainContent.innerHTML = `
      <section class="page-fade-in space-y-6">
        <!-- Page Title -->
        <div>
          <h2 class="font-serif text-3xl sm:text-4xl font-bold tracking-wide uppercase text-espresso-900">
            Java Island Route Planner
          </h2>
          <div class="gold-divider my-3"></div>
          <p class="text-sm text-espresso-700">
            Find optimal driving routes across Java Island using OSRM routing or Dijkstra's Algorithm.
          </p>
        </div>

        <!-- Top Grid: Left = Select Route & Options, Right = Interactive Java Maps -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- a. Select Your Route & b. Routing Options -->
          <div class="lg:col-span-5 parchment-card rounded-2xl p-6 space-y-5">
            <div class="flex items-center gap-2.5">
              <svg class="w-5 h-5 text-gold-700" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h3 class="font-serif text-xl font-bold text-espresso-900">Select Your Route</h3>
            </div>

            <form id="route-finder-form" class="space-y-4">
              <div>
                <label for="select-start-city" class="block text-sm font-medium text-espresso-800 mb-1.5">
                  Start City
                </label>
                <select
                  id="select-start-city"
                  class="w-full rounded-xl border border-parchment-300 bg-white px-3.5 py-2.5 text-sm text-espresso-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                >
                  ${cityOptions(routeState.startId)}
                </select>
              </div>

              <div>
                <label for="select-end-city" class="block text-sm font-medium text-espresso-800 mb-1.5">
                  Destination City
                </label>
                <select
                  id="select-end-city"
                  class="w-full rounded-xl border border-parchment-300 bg-white px-3.5 py-2.5 text-sm text-espresso-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
                >
                  ${cityOptions(routeState.endId)}
                </select>
              </div>

              <!-- b. Routing Options -->
              <div class="pt-2 border-t border-parchment-200 space-y-2.5">
                <p class="text-sm font-semibold text-espresso-900">Routing Options</p>

                <label class="flex items-start gap-2.5 text-sm text-espresso-800 cursor-pointer">
                  <input
                    id="opt-use-osrm"
                    type="checkbox"
                    ${routeState.useOSRM ? "checked" : ""}
                    class="mt-0.5 h-4 w-4 rounded border-parchment-300 text-gold-600 focus:ring-gold-500"
                  />
                  <span>Use OSRM for accurate routing (recommended)</span>
                </label>

                <label class="flex items-start gap-2.5 text-sm text-espresso-800 cursor-pointer">
                  <input
                    id="opt-show-alt"
                    type="checkbox"
                    ${routeState.showAlternatives ? "checked" : ""}
                    class="mt-0.5 h-4 w-4 rounded border-parchment-300 text-gold-600 focus:ring-gold-500"
                  />
                  <span>Show alternative routes</span>
                </label>
              </div>

              <button
                id="find-routes-btn"
                type="submit"
                class="btn-gold w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Find Routes</span>
              </button>

              <p id="route-error-msg" class="text-xs text-rose-700 font-medium hidden text-center"></p>
              <p id="route-status-msg" class="text-xs text-espresso-700 text-center">
                Optimized using Discrete Mathematics • Graph Theory & OSRM / Dijkstra's Algorithm
              </p>
            </form>
          </div>

          <!-- c. Interactive Java Maps -->
          <div class="lg:col-span-7 parchment-card rounded-2xl p-6 space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <svg class="w-5 h-5 text-gold-700" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <h3 class="font-serif text-xl font-bold text-espresso-900">Interactive Java Maps</h3>
              </div>
              <span id="map-source-badge" class="text-xs px-2.5 py-1 rounded-full bg-parchment-200 border border-parchment-300 text-espresso-800 font-medium hidden"></span>
            </div>

            <div class="rounded-xl border border-parchment-300 overflow-hidden bg-parchment-100">
              <div id="java-map"></div>
            </div>

            <!-- Maps Legend -->
            <div class="rounded-xl bg-parchment-100/80 border border-parchment-300 p-3.5 text-xs space-y-2">
              <p class="font-semibold text-espresso-900 uppercase tracking-wider text-[11px]">Maps Legend</p>
              <div class="flex flex-wrap gap-x-5 gap-y-2 text-espresso-800">
                <span class="inline-flex items-center gap-1.5">
                  <span class="w-3 h-3 rounded-full bg-emerald-600 inline-block border border-white shadow-sm"></span>
                  Start City
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <span class="w-3 h-3 rounded-full bg-rose-600 inline-block border border-white shadow-sm"></span>
                  Destination
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <span class="w-3 h-3 rounded-full bg-blue-600 inline-block border border-white shadow-sm"></span>
                  Route Stops
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <span class="w-3 h-3 rounded-full bg-slate-900 inline-block border border-white shadow-sm"></span>
                  Other Cities
                </span>
                <span class="inline-flex items-center gap-1.5">
                  <span class="w-5 h-1 rounded-full bg-orange-600 inline-block"></span>
                  Selected Route
                </span>
              </div>
              <p class="text-[11px] text-espresso-700 pt-1 border-t border-parchment-200">
                Click on markers for city info • Click on route line for route details
              </p>
            </div>
          </div>
        </div>

        <!-- Bottom Grid: d. Available Routes & e. Route Details -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <!-- d. Available Routes -->
          <div class="lg:col-span-6 parchment-card rounded-2xl p-6">
            <h3 class="font-serif text-xl font-bold text-espresso-900 mb-3">Available Routes</h3>
            <div id="available-routes-list" class="space-y-3"></div>
          </div>

          <!-- e. Route Details -->
          <div class="lg:col-span-6 parchment-card rounded-2xl p-6">
            <h3 class="font-serif text-xl font-bold text-espresso-900 mb-3">Route Details</h3>
            <div id="route-details-panel"></div>
          </div>
        </div>
      </section>
    `;

    initJavaMap();
    attachRouteFinderHandlers();
    executeRouteSearch();
  }

  function initJavaMap() {
    if (typeof L === "undefined") return;
    const map = L.map("java-map").setView([-7.25, 110.2], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    routeState.mapInstance = map;
    routeState.mapLayers = L.layerGroup().addTo(map);
  }

  function renderJavaMapOverlays() {
    const map = routeState.mapInstance;
    const layers = routeState.mapLayers;
    if (!map || !layers) return;

    layers.clearLayers();

    const selectedRoute = routeState.routes[routeState.selectedIndex] || null;
    const stopSet = new Set(selectedRoute ? selectedRoute.stopsIds : []);

    // Draw unselected alternative routes first (muted dashed)
    routeState.routes.forEach((route, idx) => {
      if (idx === routeState.selectedIndex) return;
      const line = L.polyline(route.coordinates, {
        color: "#8c6d46",
        weight: 4,
        opacity: 0.6,
        dashArray: "6, 8",
      }).addTo(layers);

      line.bindPopup(`
        <div class="text-xs space-y-1">
          <p class="font-bold text-espresso-900">${route.label}</p>
          <p>Distance: <strong>${route.distanceKm} km</strong></p>
          <p>Duration: <strong>${formatDuration(route.durationMinutes)}</strong></p>
          <p class="text-[11px] text-espresso-700">Click to select this route</p>
        </div>
      `);

      line.on("click", () => {
        routeState.selectedIndex = idx;
        renderRouteResults();
      });
    });

    // Draw selected route in orange
    if (selectedRoute) {
      const activeLine = L.polyline(selectedRoute.coordinates, {
        color: "#ea580c",
        weight: 5.5,
        opacity: 0.92,
      }).addTo(layers);

      const startCity = getCityById(routeState.startId);
      const endCity = getCityById(routeState.endId);
      activeLine.bindPopup(`
        <div class="text-xs space-y-1">
          <p class="font-bold text-espresso-900">${selectedRoute.label}</p>
          <p>${startCity.name} &rarr; ${endCity.name}</p>
          <p>Distance: <strong>${selectedRoute.distanceKm} km</strong></p>
          <p>Est. Duration: <strong>${formatDuration(selectedRoute.durationMinutes)}</strong></p>
          <p>Stops: <strong>${selectedRoute.stopsIds.length}</strong></p>
        </div>
      `);

      map.fitBounds(activeLine.getBounds(), { padding: [36, 36] });
    }

    // Draw city markers with PRD-specified colors
    JAVA_CITIES.forEach((city) => {
      let color = "#0f172a"; // black = other cities
      let roleLabel = "Other City";
      let radius = 6;

      if (city.id === routeState.startId) {
        color = "#16a34a"; // green = start city
        roleLabel = "Start City";
        radius = 9;
      } else if (city.id === routeState.endId) {
        color = "#dc2626"; // red = destination
        roleLabel = "Destination City";
        radius = 9;
      } else if (stopSet.has(city.id)) {
        color = "#2563eb"; // blue = route stops
        roleLabel = "Route Stop";
        radius = 7.5;
      }

      const marker = L.circleMarker([city.lat, city.lng], {
        radius,
        color: "#ffffff",
        weight: 2,
        fillColor: color,
        fillOpacity: 0.95,
      }).addTo(layers);

      marker.bindPopup(`
        <div class="text-xs space-y-1">
          <p class="font-bold text-espresso-900 text-sm">${city.name}</p>
          <p class="text-espresso-700">${city.province}</p>
          <p><span class="font-semibold">Role:</span> ${roleLabel}</p>
          <p class="text-[11px] text-espresso-700">${city.lat.toFixed(4)}, ${city.lng.toFixed(4)}</p>
        </div>
      `);
    });
  }

  function renderRouteResults() {
    const availableEl = document.getElementById("available-routes-list");
    const detailsEl = document.getElementById("route-details-panel");
    const sourceBadge = document.getElementById("map-source-badge");

    if (!availableEl || !detailsEl) return;

    if (routeState.routes.length === 0) {
      availableEl.innerHTML = `<p class="text-sm text-espresso-700">No routes found between the selected cities.</p>`;
      detailsEl.innerHTML = `<p class="text-sm text-espresso-700">Select two distinct cities and click Find Routes.</p>`;
      return;
    }

    const selectedRoute = routeState.routes[routeState.selectedIndex];
    const startCity = getCityById(routeState.startId);
    const endCity = getCityById(routeState.endId);

    if (sourceBadge) {
      sourceBadge.textContent = routeState.usedFallback
        ? "Dijkstra Fallback (Offline)"
        : selectedRoute.source;
      sourceBadge.classList.remove("hidden");
    }

    availableEl.innerHTML = routeState.routes
      .map((route, idx) => {
        const isSelected = idx === routeState.selectedIndex;
        return `
          <button
            type="button"
            data-route-idx="${idx}"
            class="select-route-card w-full text-left rounded-xl p-4 border transition-all ${
              isSelected
                ? "bg-parchment-200/80 border-gold-500 shadow-sm"
                : "bg-parchment-100/70 border-parchment-300 hover:bg-parchment-200/50"
            }"
          >
            <div class="flex items-center justify-between gap-2 mb-1.5">
              <span class="font-semibold text-sm text-espresso-900">${route.label}</span>
              ${
                isSelected
                  ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-100 text-orange-800 border border-orange-300">Selected</span>`
                  : `<span class="text-[11px] text-espresso-700">Click to select</span>`
              }
            </div>
            <div class="flex flex-wrap gap-4 text-xs text-espresso-800">
              <span>Distance: <strong>${route.distanceKm} km</strong></span>
              <span>Duration: <strong>${formatDuration(route.durationMinutes)}</strong></span>
              <span>Stops: <strong>${route.stopsIds.length}</strong></span>
            </div>
          </button>
        `;
      })
      .join("");

    availableEl.querySelectorAll(".select-route-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        routeState.selectedIndex = parseInt(btn.getAttribute("data-route-idx"), 10);
        renderRouteResults();
      });
    });

    const stopNames = selectedRoute.stopsIds.map((id) => getCityById(id)?.name || id);
    detailsEl.innerHTML = `
      <dl class="space-y-3 text-sm">
        <div class="flex justify-between items-center py-2 border-b border-parchment-200">
          <dt class="text-espresso-700">Start</dt>
          <dd class="font-bold text-espresso-900">${startCity.name}</dd>
        </div>
        <div class="flex justify-between items-center py-2 border-b border-parchment-200">
          <dt class="text-espresso-700">Destination</dt>
          <dd class="font-bold text-espresso-900">${endCity.name}</dd>
        </div>
        <div class="flex justify-between items-center py-2 border-b border-parchment-200">
          <dt class="text-espresso-700">Total Distance</dt>
          <dd class="font-bold text-espresso-900">${selectedRoute.distanceKm} km</dd>
        </div>
        <div class="flex justify-between items-center py-2 border-b border-parchment-200">
          <dt class="text-espresso-700">Estimated Duration</dt>
          <dd class="font-bold text-espresso-900">${formatDuration(selectedRoute.durationMinutes)}</dd>
        </div>
        <div class="flex justify-between items-center py-2 border-b border-parchment-200">
          <dt class="text-espresso-700">Number of Stops</dt>
          <dd class="font-bold text-espresso-900">${selectedRoute.stopsIds.length}</dd>
        </div>
        ${
          stopNames.length > 0
            ? `<div class="pt-1">
                 <dt class="text-xs font-semibold text-espresso-700 mb-2">Route Stops</dt>
                 <dd class="flex flex-wrap gap-1.5">
                   ${stopNames
                     .map(
                       (name) =>
                         `<span class="px-2.5 py-1 rounded-full text-xs bg-blue-50 text-blue-800 border border-blue-200 font-medium">${name}</span>`
                     )
                     .join("")}
                 </dd>
               </div>`
            : ""
        }
      </dl>
    `;

    renderJavaMapOverlays();
  }

  async function executeRouteSearch() {
    const errorMsg = document.getElementById("route-error-msg");
    const findBtn = document.getElementById("find-routes-btn");
    if (errorMsg) errorMsg.classList.add("hidden");

    if (routeState.startId === routeState.endId) {
      if (errorMsg) {
        errorMsg.textContent = "Start City and Destination City must be different.";
        errorMsg.classList.remove("hidden");
      }
      routeState.routes = [];
      renderRouteResults();
      return;
    }

    if (findBtn) {
      findBtn.disabled = true;
      findBtn.querySelector("span").textContent = "Finding Routes...";
    }

    const result = await findJavaRoutes(routeState.startId, routeState.endId, {
      useOSRM: routeState.useOSRM,
      showAlternatives: routeState.showAlternatives,
    });

    routeState.routes = result.routes;
    routeState.usedFallback = result.usedFallback;
    routeState.selectedIndex = 0;

    if (findBtn) {
      findBtn.disabled = false;
      findBtn.querySelector("span").textContent = "Find Routes";
    }

    renderRouteResults();
  }

  function attachRouteFinderHandlers() {
    const form = document.getElementById("route-finder-form");
    const startSelect = document.getElementById("select-start-city");
    const endSelect = document.getElementById("select-end-city");
    const osrmCheck = document.getElementById("opt-use-osrm");
    const altCheck = document.getElementById("opt-show-alt");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      routeState.startId = startSelect.value;
      routeState.endId = endSelect.value;
      routeState.useOSRM = osrmCheck.checked;
      routeState.showAlternatives = altCheck.checked;
      executeRouteSearch();
    });
  }

  function renderCurrentPage() {
    if (routeState.mapInstance) {
      routeState.mapInstance.remove();
      routeState.mapInstance = null;
      routeState.mapLayers = null;
    }

    if (APP_STATE.activePage === "dashboard") {
      renderDashboardPage();
    } else if (APP_STATE.activePage === "team-profiles") {
      renderTeamProfilesPage();
    } else if (APP_STATE.activePage === "java-route-finder") {
      renderJavaRouteFinderPage();
    } else {
      renderGraphMatrixPage();
    }
  }

  // Re-render responsive canvas/charts on resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (APP_STATE.activePage === "graph-matrix" && APP_STATE.graphResult) {
        if (activeGraphTab === "visualization") {
          const canvas = document.getElementById("graph-canvas");
          if (canvas) renderGraphCanvas(canvas, APP_STATE.graphResult.nodes, APP_STATE.graphResult.edgeList);
        } else if (activeGraphTab === "degrees") {
          const barChart = document.getElementById("degree-bar-chart");
          if (barChart) renderDegreeBarChart(barChart, APP_STATE.graphResult.degrees);
        }
      }
    }, 150);
  });

  // Boot
  renderSidebarTeam();
  updateActiveNav();
  renderCurrentPage();
})();
