/**
 * Pure Canvas & SVG visualization renderers (Warm Parchment & Antique Gold theme).
 */

function getOrCreateTooltip() {
  let tooltip = document.getElementById("viz-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "viz-tooltip";
    tooltip.className = "viz-tooltip hidden";
    document.body.appendChild(tooltip);
  }
  return tooltip;
}

function showTooltip(event, html) {
  const tooltip = getOrCreateTooltip();
  tooltip.innerHTML = html;
  tooltip.classList.remove("hidden");
  const offset = 12;
  const x = Math.min(event.clientX + offset, window.innerWidth - tooltip.offsetWidth - 8);
  const y = Math.max(event.clientY - tooltip.offsetHeight - offset, 8);
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

function hideTooltip() {
  const tooltip = document.getElementById("viz-tooltip");
  if (tooltip) {
    tooltip.classList.add("hidden");
  }
}

/**
 * Renders an interactive undirected graph on an HTML5 Canvas with draggable nodes.
 * @param {HTMLCanvasElement} canvas
 * @param {number} n
 * @param {Array<{u: number, v: number, weight: number}>} edgeList
 */
function renderGraphCanvas(canvas, n, edgeList) {
  const container = canvas.parentElement;
  const width = container.clientWidth || 500;
  const height = 340;
  const dpr = window.devicePixelRatio || 1;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext("2d");
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.35;
  const nodeRadius = n > 11 ? 16 : 21;

  const nodePalette = ["#C89F59", "#9B743A", "#7C5A28"];

  // Initial circular layout
  const positions = Array.from({ length: n }, (_, i) => {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  });

  let draggedIndex = -1;
  let hoveredIndex = -1;

  function draw() {
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // Draw edges
    for (const { u, v, weight } of edgeList) {
      const p1 = positions[u];
      const p2 = positions[v];
      const isHighlighted = hoveredIndex === u || hoveredIndex === v;

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = isHighlighted ? "#7C5A28" : "#A68B6B";
      ctx.lineWidth = isHighlighted ? 2.4 : 1.5;
      ctx.stroke();

      // Edge weight badge at midpoint
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      ctx.fillStyle = isHighlighted ? "#F3E9D8" : "#FCF9F2";
      ctx.beginPath();
      ctx.arc(mx, my, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isHighlighted ? "#9B743A" : "#D5BE9A";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = "#3B2718";
      ctx.font = '600 10px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(weight), mx, my);
    }

    // Draw nodes
    for (let i = 0; i < n; i++) {
      const { x, y } = positions[i];
      const isActive = i === draggedIndex || i === hoveredIndex;
      const fill = isActive ? "#5E3F19" : nodePalette[i % nodePalette.length];

      ctx.beginPath();
      ctx.arc(x, y, nodeRadius, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = isActive ? 3 : 2;
      ctx.strokeStyle = isActive ? "#E5D5BC" : "#FCF9F2";
      ctx.stroke();

      ctx.fillStyle = "#FFFFFF";
      ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`N${i + 1}`, x, y);
    }

    ctx.restore();
  }

  function getPointerPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }

  function findNodeAt(pos) {
    for (let i = n - 1; i >= 0; i--) {
      const dx = pos.x - positions[i].x;
      const dy = pos.y - positions[i].y;
      if (Math.hypot(dx, dy) <= nodeRadius + 4) {
        return i;
      }
    }
    return -1;
  }

  canvas.onpointerdown = (e) => {
    const pos = getPointerPos(e);
    const hit = findNodeAt(pos);
    if (hit !== -1) {
      draggedIndex = hit;
      canvas.classList.add("dragging");
      canvas.setPointerCapture(e.pointerId);
      draw();
    }
  };

  canvas.onpointermove = (e) => {
    const pos = getPointerPos(e);
    if (draggedIndex !== -1) {
      positions[draggedIndex].x = Math.max(nodeRadius + 4, Math.min(width - nodeRadius - 4, pos.x));
      positions[draggedIndex].y = Math.max(nodeRadius + 4, Math.min(height - nodeRadius - 4, pos.y));
      draw();
    } else {
      const hit = findNodeAt(pos);
      if (hit !== hoveredIndex) {
        hoveredIndex = hit;
        draw();
      }
    }
  };

  canvas.onpointerup = (e) => {
    if (draggedIndex !== -1) {
      draggedIndex = -1;
      canvas.classList.remove("dragging");
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      draw();
    }
  };

  canvas.onpointerleave = () => {
    if (draggedIndex === -1 && hoveredIndex !== -1) {
      hoveredIndex = -1;
      draw();
    }
  };

  draw();
}

/**
 * Renders the Node Degrees Bar Chart using pure SVG.
 * X-axis: Nodes (1..n), Y-axis: Degree.
 * @param {HTMLElement} container
 * @param {number[]} degrees
 */
function renderDegreeBarChart(container, degrees) {
  const n = degrees.length;
  const maxDegree = Math.max(...degrees, 1);
  const svgWidth = Math.max(container.clientWidth || 460, 320);
  const svgHeight = 280;
  const margin = { top: 24, right: 20, bottom: 44, left: 44 };
  const plotW = svgWidth - margin.left - margin.right;
  const plotH = svgHeight - margin.top - margin.bottom;

  const yTicks = Math.min(maxDegree, 5);
  const yMax = maxDegree;

  let gridLines = "";
  for (let i = 0; i <= yTicks; i++) {
    const val = Math.round((yMax * i) / yTicks);
    const y = margin.top + plotH - (val / yMax) * plotH;
    gridLines += `
      <line x1="${margin.left}" y1="${y}" x2="${margin.left + plotW}" y2="${y}" stroke="#E5D5BC" stroke-dasharray="3,3" />
      <text x="${margin.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6E5643">${val}</text>
    `;
  }

  const slotW = plotW / n;
  const barW = Math.min(36, Math.max(12, slotW * 0.62));
  let bars = "";

  degrees.forEach((deg, idx) => {
    const barH = (deg / yMax) * plotH;
    const x = margin.left + idx * slotW + (slotW - barW) / 2;
    const y = margin.top + plotH - barH;
    const nodeNum = idx + 1;

    bars += `
      <g class="bar-group" data-node="${nodeNum}" data-deg="${deg}">
        <rect
          x="${x}"
          y="${y}"
          width="${barW}"
          height="${Math.max(barH, 0)}"
          rx="4"
          fill="url(#goldBarGrad)"
          class="transition-opacity hover:opacity-80 cursor-pointer"
        />
        <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="#3B2718">${deg}</text>
        <text x="${x + barW / 2}" y="${margin.top + plotH + 18}" text-anchor="middle" font-size="11" fill="#4A3423">${nodeNum}</text>
      </g>
    `;
  });

  container.innerHTML = `
    <svg viewBox="0 0 ${svgWidth} ${svgHeight}" class="w-full h-auto select-none">
      <defs>
        <linearGradient id="goldBarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CFA968" />
          <stop offset="100%" stop-color="#9B743A" />
        </linearGradient>
      </defs>
      ${gridLines}
      <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${margin.top + plotH}" stroke="#C9B393" stroke-width="1.5" />
      <line x1="${margin.left}" y1="${margin.top + plotH}" x2="${margin.left + plotW}" y2="${margin.top + plotH}" stroke="#C9B393" stroke-width="1.5" />
      ${bars}
      <text x="${margin.left + plotW / 2}" y="${svgHeight - 6}" text-anchor="middle" font-size="11" font-weight="600" fill="#6E5643">Nodes</text>
      <text x="14" y="${margin.top + plotH / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="#6E5643" transform="rotate(-90 14 ${margin.top + plotH / 2})">Degree</text>
    </svg>
  `;

  container.querySelectorAll(".bar-group").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const node = el.getAttribute("data-node");
      const deg = el.getAttribute("data-deg");
      const label = Number(deg) === 1 ? "Connection" : "Connections";
      showTooltip(e, `<strong>Node ${node}</strong>: ${deg} ${label}`);
    });
    el.addEventListener("mouseleave", hideTooltip);
  });
}

/**
 * Renders the Matrix Heatmap using pure SVG.
 * Per PRD: X-axis goes from smallest to largest (1..n), Y-axis goes from largest to smallest (n..1).
 * @param {HTMLElement} container
 * @param {number[][]} matrix
 */
function renderMatrixHeatmap(container, matrix) {
  const n = matrix.length;
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (matrix[i][j] > maxVal) maxVal = matrix[i][j];
    }
  }

  const cellSize = n <= 8 ? 38 : n <= 12 ? 30 : 24;
  const margin = { top: 16, right: 20, bottom: 42, left: 42 };
  const gridSize = n * cellSize;
  const svgWidth = margin.left + gridSize + margin.right;
  const svgHeight = margin.top + gridSize + margin.bottom;

  function getCellColor(val) {
    if (val === 0 || maxVal === 0) return "#F3E9D8"; // warm parchment
    const ratio = val / maxVal;
    // Interpolate from light gold (#DFC38E) to deep bronze (#7C5A28)
    const r = Math.round(223 + (124 - 223) * ratio);
    const g = Math.round(195 + (90 - 195) * ratio);
    const b = Math.round(142 + (40 - 142) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  }

  let cells = "";
  let xLabels = "";
  let yLabels = "";

  // Y-axis: largest (n) at top down to smallest (1) at bottom
  for (let rowIdx = 0; rowIdx < n; rowIdx++) {
    const nodeY = n - rowIdx; // n down to 1
    const matrixRow = nodeY - 1;
    const y = margin.top + rowIdx * cellSize;

    yLabels += `<text x="${margin.left - 8}" y="${y + cellSize / 2 + 4}" text-anchor="end" font-size="11" font-weight="600" fill="#4A3423">${nodeY}</text>`;

    for (let colIdx = 0; colIdx < n; colIdx++) {
      const nodeX = colIdx + 1; // 1 up to n
      const matrixCol = colIdx;
      const x = margin.left + colIdx * cellSize;
      const val = matrix[matrixRow][matrixCol];
      const fill = getCellColor(val);
      const textColor = val > maxVal * 0.55 && val !== 0 ? "#FCF9F2" : "#3B2718";

      cells += `
        <g class="heatmap-cell cursor-pointer" data-r="${nodeY}" data-c="${nodeX}" data-v="${val}">
          <rect x="${x}" y="${y}" width="${cellSize - 1.5}" height="${cellSize - 1.5}" rx="3" fill="${fill}" />
          ${n <= 10 ? `<text x="${x + (cellSize - 1.5) / 2}" y="${y + (cellSize - 1.5) / 2 + 4}" text-anchor="middle" font-size="10" font-weight="600" fill="${textColor}">${val}</text>` : ""}
        </g>
      `;
    }
  }

  for (let colIdx = 0; colIdx < n; colIdx++) {
    const nodeX = colIdx + 1;
    const x = margin.left + colIdx * cellSize + (cellSize - 1.5) / 2;
    xLabels += `<text x="${x}" y="${margin.top + gridSize + 16}" text-anchor="middle" font-size="11" font-weight="600" fill="#4A3423">${nodeX}</text>`;
  }

  container.innerHTML = `
    <div class="flex flex-col items-center">
      <div class="overflow-x-auto max-w-full">
        <svg width="${svgWidth}" height="${svgHeight}" class="select-none">
          ${cells}
          ${yLabels}
          ${xLabels}
          <text x="${margin.left + gridSize / 2}" y="${svgHeight - 4}" text-anchor="middle" font-size="11" font-weight="600" fill="#6E5643">Node (X)</text>
          <text x="12" y="${margin.top + gridSize / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="#6E5643" transform="rotate(-90 12 ${margin.top + gridSize / 2})">Node (Y)</text>
        </svg>
      </div>
      <div class="mt-3 flex items-center gap-2 text-xs text-espresso-700">
        <span>0</span>
        <div class="w-32 h-2.5 rounded-full border border-parchment-300" style="background: linear-gradient(to right, #F3E9D8, #DFC38E, #7C5A28);"></div>
        <span>${maxVal}</span>
      </div>
    </div>
  `;

  container.querySelectorAll(".heatmap-cell").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getAttribute("data-r");
      const c = el.getAttribute("data-c");
      const v = el.getAttribute("data-v");
      showTooltip(e, `<strong>(${r}, ${c})</strong>: Weight ${v}`);
    });
    el.addEventListener("mouseleave", hideTooltip);
  });
}
