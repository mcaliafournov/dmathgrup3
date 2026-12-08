/**
 * Java Island Cities dataset, Dijkstra's Algorithm road-network solver, and OSRM client.
 */

const JAVA_CITIES = [
  { id: "jakarta", name: "Jakarta", province: "DKI Jakarta", lat: -6.2088, lng: 106.8456 },
  { id: "bogor", name: "Bogor", province: "West Java", lat: -6.5971, lng: 106.806 },
  { id: "bandung", name: "Bandung", province: "West Java", lat: -6.9175, lng: 107.6191 },
  { id: "cirebon", name: "Cirebon", province: "West Java", lat: -6.732, lng: 108.5523 },
  { id: "tegal", name: "Tegal", province: "Central Java", lat: -6.8797, lng: 109.1256 },
  { id: "purwokerto", name: "Purwokerto", province: "Central Java", lat: -7.4243, lng: 109.2396 },
  { id: "pekalongan", name: "Pekalongan", province: "Central Java", lat: -6.8898, lng: 109.6746 },
  { id: "semarang", name: "Semarang", province: "Central Java", lat: -6.9667, lng: 110.4167 },
  { id: "magelang", name: "Magelang", province: "Central Java", lat: -7.4797, lng: 110.2177 },
  { id: "yogyakarta", name: "Yogyakarta", province: "DI Yogyakarta", lat: -7.7956, lng: 110.3695 },
  { id: "solo", name: "Solo (Surakarta)", province: "Central Java", lat: -7.5755, lng: 110.8243 },
  { id: "madiun", name: "Madiun", province: "East Java", lat: -7.6298, lng: 111.5239 },
  { id: "kediri", name: "Kediri", province: "East Java", lat: -7.848, lng: 112.0178 },
  { id: "malang", name: "Malang", province: "East Java", lat: -7.9666, lng: 112.6326 },
  { id: "surabaya", name: "Surabaya", province: "East Java", lat: -7.2575, lng: 112.7521 },
  { id: "probolinggo", name: "Probolinggo", province: "East Java", lat: -7.7543, lng: 113.2159 },
  { id: "jember", name: "Jember", province: "East Java", lat: -8.1845, lng: 113.6681 },
  { id: "banyuwangi", name: "Banyuwangi", province: "East Java", lat: -8.2192, lng: 114.3691 },
];

// Undirected road network edges: [cityA, cityB, distanceKm, durationMinutes]
const JAVA_ROAD_EDGES = [
  ["jakarta", "bogor", 58, 70],
  ["jakarta", "bandung", 152, 165],
  ["jakarta", "cirebon", 215, 200],
  ["bogor", "bandung", 122, 160],
  ["bandung", "cirebon", 130, 145],
  ["bandung", "purwokerto", 245, 310],
  ["cirebon", "tegal", 72, 85],
  ["cirebon", "purwokerto", 140, 185],
  ["tegal", "pekalongan", 65, 75],
  ["tegal", "purwokerto", 105, 145],
  ["pekalongan", "semarang", 98, 105],
  ["purwokerto", "magelang", 145, 195],
  ["purwokerto", "yogyakarta", 170, 225],
  ["semarang", "magelang", 75, 95],
  ["semarang", "solo", 102, 100],
  ["semarang", "surabaya", 348, 300],
  ["magelang", "yogyakarta", 43, 60],
  ["yogyakarta", "solo", 65, 80],
  ["solo", "madiun", 112, 105],
  ["madiun", "kediri", 75, 95],
  ["madiun", "surabaya", 168, 135],
  ["kediri", "malang", 96, 125],
  ["kediri", "surabaya", 125, 130],
  ["malang", "surabaya", 92, 95],
  ["malang", "probolinggo", 98, 120],
  ["surabaya", "probolinggo", 102, 110],
  ["probolinggo", "jember", 97, 130],
  ["jember", "banyuwangi", 105, 140],
  ["probolinggo", "banyuwangi", 185, 220],
];

function getCityById(id) {
  return JAVA_CITIES.find((c) => c.id === id) || null;
}

function formatDuration(totalMinutes) {
  const mins = Math.round(totalMinutes);
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  if (hours === 0) return `${rem} minute${rem === 1 ? "" : "s"}`;
  if (rem === 0) return `${hours} hour${hours === 1 ? "" : "s"}`;
  return `${hours} hour${hours === 1 ? "" : "s"} ${rem} minute${rem === 1 ? "" : "s"}`;
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function buildRoadAdjacency() {
  const adj = {};
  JAVA_CITIES.forEach((c) => {
    adj[c.id] = [];
  });
  for (const [u, v, dist, dur] of JAVA_ROAD_EDGES) {
    adj[u].push({ to: v, dist, dur });
    adj[v].push({ to: u, dist, dur });
  }
  return adj;
}

const ROAD_ADJ = buildRoadAdjacency();

/**
 * Computes shortest path between startId and endId using Dijkstra's Algorithm.
 */
function findDijkstraPath(startId, endId, penalizedEdgeKeys = new Set()) {
  const dist = {};
  const dur = {};
  const prev = {};
  const visited = new Set();

  JAVA_CITIES.forEach((c) => {
    dist[c.id] = Infinity;
    dur[c.id] = Infinity;
    prev[c.id] = null;
  });

  dist[startId] = 0;
  dur[startId] = 0;

  while (true) {
    let curr = null;
    let best = Infinity;
    for (const c of JAVA_CITIES) {
      if (!visited.has(c.id) && dist[c.id] < best) {
        best = dist[c.id];
        curr = c.id;
      }
    }

    if (curr === null || curr === endId) break;
    visited.add(curr);

    for (const edge of ROAD_ADJ[curr] || []) {
      const key1 = `${curr}|${edge.to}`;
      const key2 = `${edge.to}|${curr}`;
      const penalty = penalizedEdgeKeys.has(key1) || penalizedEdgeKeys.has(key2) ? 2.2 : 1;
      const candidateDist = dist[curr] + edge.dist * penalty;

      if (candidateDist < dist[edge.to]) {
        dist[edge.to] = candidateDist;
        dur[edge.to] = dur[curr] + edge.dur;
        prev[edge.to] = curr;
      }
    }
  }

  if (prev[endId] === null && startId !== endId) return null;

  const pathIds = [];
  let node = endId;
  while (node) {
    pathIds.unshift(node);
    node = prev[node];
  }

  // Recompute true (unpenalized) total distance & duration
  let trueDist = 0;
  let trueDur = 0;
  for (let i = 0; i < pathIds.length - 1; i++) {
    const u = pathIds[i];
    const v = pathIds[i + 1];
    const edge = (ROAD_ADJ[u] || []).find((e) => e.to === v);
    if (edge) {
      trueDist += edge.dist;
      trueDur += edge.dur;
    }
  }

  const coordinates = pathIds.map((id) => {
    const city = getCityById(id);
    return [city.lat, city.lng];
  });

  return {
    pathIds,
    stopsIds: pathIds.slice(1, -1),
    distanceKm: Math.round(trueDist),
    durationMinutes: Math.round(trueDur),
    coordinates,
  };
}

/**
 * Computes routes offline using Dijkstra's Algorithm.
 */
function findOfflineRoutes(startId, endId, includeAlternatives) {
  const primary = findDijkstraPath(startId, endId);
  if (!primary) return [];

  const routes = [
    {
      id: "route-1",
      label: "Primary Route (Dijkstra)",
      source: "Dijkstra's Algorithm",
      ...primary,
    },
  ];

  if (includeAlternatives && primary.pathIds.length >= 2) {
    const penalized = new Set();
    for (let i = 0; i < primary.pathIds.length - 1; i++) {
      penalized.add(`${primary.pathIds[i]}|${primary.pathIds[i + 1]}`);
    }
    const alt = findDijkstraPath(startId, endId, penalized);
    if (alt && alt.pathIds.join(",") !== primary.pathIds.join(",")) {
      routes.push({
        id: "route-2",
        label: "Alternative Route (Dijkstra)",
        source: "Dijkstra's Algorithm",
        ...alt,
      });
    }
  }

  return routes;
}

/**
 * Finds intermediate Java cities lying close to an OSRM polyline, ordered along the route.
 */
function detectStopsAlongPolyline(startId, endId, latLngs) {
  if (!latLngs || latLngs.length === 0) return [];
  const step = Math.max(1, Math.floor(latLngs.length / 80));
  const sampled = [];
  for (let i = 0; i < latLngs.length; i += step) {
    sampled.push({ idx: i, pt: latLngs[i] });
  }

  const matched = [];
  for (const city of JAVA_CITIES) {
    if (city.id === startId || city.id === endId) continue;
    let bestDist = Infinity;
    let bestIdx = 0;
    for (const s of sampled) {
      const d = haversineKm(city.lat, city.lng, s.pt[0], s.pt[1]);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = s.idx;
      }
    }
    if (bestDist <= 28) {
      matched.push({ id: city.id, order: bestIdx });
    }
  }

  matched.sort((a, b) => a.order - b.order);
  return matched.map((m) => m.id);
}

/**
 * Fetches accurate driving routes from OSRM, with automatic fallback to Dijkstra's Algorithm.
 */
async function findJavaRoutes(startId, endId, { useOSRM, showAlternatives }) {
  if (!useOSRM) {
    return {
      usedFallback: false,
      routes: findOfflineRoutes(startId, endId, showAlternatives),
    };
  }

  const startCity = getCityById(startId);
  const endCity = getCityById(endId);
  if (!startCity || !endCity) return { usedFallback: false, routes: [] };

  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${startCity.lng},${startCity.lat};${endCity.lng},${endCity.lat}` +
    `?overview=full&geometries=geojson&alternatives=${showAlternatives ? "true" : "false"}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!resp.ok) throw new Error(`OSRM HTTP ${resp.status}`);
    const data = await resp.json();
    if (!data.routes || data.routes.length === 0) throw new Error("No OSRM routes");

    const routes = data.routes.map((r, idx) => {
      const coords = r.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
      const stopsIds = detectStopsAlongPolyline(startId, endId, coords);
      return {
        id: `osrm-${idx + 1}`,
        label: idx === 0 ? "Primary Route (OSRM)" : `Alternative Route ${idx} (OSRM)`,
        source: "OSRM Routing",
        distanceKm: Math.round(r.distance / 1000),
        durationMinutes: Math.round(r.duration / 60),
        coordinates: coords,
        stopsIds,
      };
    });

    return { usedFallback: false, routes };
  } catch (err) {
    return {
      usedFallback: true,
      routes: findOfflineRoutes(startId, endId, showAlternatives),
    };
  }
}
