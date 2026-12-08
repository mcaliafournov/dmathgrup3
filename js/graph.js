/**
 * Pure graph and adjacency matrix math utilities.
 */

/**
 * Returns the maximum number of edges in a simple undirected graph with n nodes: n(n - 1) / 2.
 * @param {number} n
 * @returns {number}
 */
function getMaxEdges(n) {
  return Math.floor((n * (n - 1)) / 2);
}

/**
 * Generates a random simple undirected weighted graph with n nodes and m edges.
 * Edge weights are random integers in [1, 10].
 * @param {number} n - Number of nodes (2..15)
 * @param {number} m - Number of edges (0..getMaxEdges(n))
 * @returns {{ nodes: number, edges: number, edgeList: Array<{u: number, v: number, weight: number}>, matrix: number[][] }}
 */
function generateUndirectedGraph(n, m) {
  const allPairs = [];
  for (let u = 0; u < n; u++) {
    for (let v = u + 1; v < n; v++) {
      allPairs.push([u, v]);
    }
  }

  // Fisher-Yates shuffle
  for (let i = allPairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = allPairs[i];
    allPairs[i] = allPairs[j];
    allPairs[j] = temp;
  }

  const chosenPairs = allPairs.slice(0, m);
  const matrix = Array.from({ length: n }, () => Array(n).fill(0));
  const edgeList = [];

  for (const [u, v] of chosenPairs) {
    const weight = Math.floor(Math.random() * 10) + 1; // 1..10
    matrix[u][v] = weight;
    matrix[v][u] = weight;
    edgeList.push({ u, v, weight });
  }

  return { nodes: n, edges: m, edgeList, matrix };
}

/**
 * Checks whether an undirected graph is connected using BFS from node 0.
 * @param {number} n
 * @param {number[][]} matrix
 * @returns {boolean}
 */
function isGraphConnected(n, matrix) {
  if (n <= 1) return true;
  const visited = new Set([0]);
  const queue = [0];

  while (queue.length > 0) {
    const current = queue.shift();
    for (let neighbor = 0; neighbor < n; neighbor++) {
      if (matrix[current][neighbor] !== 0 && !visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return visited.size === n;
}

/**
 * Computes all graph & matrix properties required by the PRD.
 * @param {{ nodes: number, edges: number, edgeList: Array, matrix: number[][] }} graph
 */
function analyzeGraph(graph) {
  const { nodes: n, edges: m, edgeList, matrix } = graph;
  const maxEdges = getMaxEdges(n);

  // Graph Information
  const graphDensity = maxEdges > 0 ? m / maxEdges : 0;
  const connected = isGraphConnected(n, matrix) ? "Yes" : "No";

  // Node Degrees
  const degrees = matrix.map((row) => row.filter((val) => val !== 0).length);

  // Matrix Properties
  const totalElements = n * n;
  let nonZeroElements = 0;
  let trace = 0;
  let symmetric = true;

  for (let i = 0; i < n; i++) {
    trace += matrix[i][i];
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] !== 0) {
        nonZeroElements++;
      }
      if (matrix[i][j] !== matrix[j][i]) {
        symmetric = false;
      }
    }
  }

  const matrixDensity = totalElements > 0 ? nonZeroElements / totalElements : 0;

  return {
    nodes: n,
    edges: m,
    edgeList,
    matrix,
    graphInfo: {
      nodes: n,
      edges: m,
      density: graphDensity.toFixed(4),
      connected,
    },
    degrees,
    matrixProperties: {
      shape: `(${n}, ${n})`,
      totalElements,
      nonZeroElements,
      matrixDensity: matrixDensity.toFixed(4),
      symmetric: symmetric ? "Yes" : "No",
      trace,
    },
  };
}
