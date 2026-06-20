// function drawPassFailGraph(passed, failed) {
//   const container = document.getElementById("passFailGraph");

//   const total = passed + failed;

//   if (total === 0) {
//     container.textContent = "No pass/fail data yet.";
//     return;
//   }

//   const width = 400;
//   const height = 220;
//   const maxValue = Math.max(passed, failed);

//   const passedHeight = (passed / maxValue) * 120;
//   const failedHeight = (failed / maxValue) * 120;

//   container.innerHTML = `
//     <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
//       <text x="20" y="25" font-size="18">Pass / Fail Projects</text>

//       <line x1="60" y1="170" x2="340" y2="170" stroke="black" />

//       <rect x="100" y="${170 - passedHeight}" width="70" height="${passedHeight}" />
//       <rect x="230" y="${170 - failedHeight}" width="70" height="${failedHeight}" />

//       <text x="115" y="${160 - passedHeight}" font-size="14">${passed}</text>
//       <text x="245" y="${160 - failedHeight}" font-size="14">${failed}</text>

//       <text x="110" y="195" font-size="14">Pass</text>
//       <text x="240" y="195" font-size="14">Fail</text>
//     </svg>
//   `;
// }

// function drawXPGraph(transactions) {
//   const container = document.getElementById("xpGraph");

//   if (!container) {
//     console.error("xpGraph div not found");
//     return;
//   }

//   if (!transactions || transactions.length === 0) {
//     container.textContent = "No XP data yet.";
//     return;
//   }

//   const sorted = [...transactions].sort((a, b) => {
//     return new Date(a.createdAt) - new Date(b.createdAt);
//   });

//   let cumulativeXP = 0;

//   const pointsData = sorted.map((tx) => {
//     cumulativeXP += tx.amount;

//     return {
//       date: tx.createdAt,
//       xp: cumulativeXP,
//     };
//   });

//   const width = 500;
//   const height = 260;
//   const padding = 50;

//   const maxXP = Math.max(...pointsData.map((p) => p.xp));
//   const maxIndex = pointsData.length - 1;

//   const points = pointsData.map((point, index) => {
//     const x =
//       maxIndex === 0
//         ? padding
//         : padding + (index / maxIndex) * (width - padding * 2);

//     const y =
//       height - padding - (point.xp / maxXP) * (height - padding * 2);

//     return `${x},${y}`;
//   });

//   container.innerHTML = `
//     <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
//       <text x="20" y="25" font-size="18">XP Over Time</text>

//       <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="black" />
//       <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="black" />

//       <polyline
//         points="${points.join(" ")}"
//         fill="none"
//         stroke="black"
//         stroke-width="3"
//       />

//       <text x="${padding}" y="${height - 15}" font-size="12">Start</text>
//       <text x="${width - padding - 25}" y="${height - 15}" font-size="12">Now</text>

//       <text x="10" y="${padding}" font-size="12">${maxXP} XP</text>
//       <text x="10" y="${height - padding}" font-size="12">0</text>
//     </svg>
//   `;
// }
// function drawXPByProjectGraph(transactions) {
//   const container = document.getElementById("xpByProjectGraph");

//   if (!container) {
//     console.error("xpByProjectGraph div not found");
//     return;
//   }

//   if (!transactions || transactions.length === 0) {
//     container.textContent = "No XP project data yet.";
//     return;
//   }

//   const xpByProject = {};

//   transactions.forEach((tx) => {
//     const parts = tx.path.split("/");
//     const projectName = parts[parts.length - 1] || "Unknown";

//     if (!xpByProject[projectName]) {
//       xpByProject[projectName] = 0;
//     }

//     xpByProject[projectName] += tx.amount;
//   });

//   const projects = Object.entries(xpByProject)
//     .sort((a, b) => b[1] - a[1])
//     .slice(0, 8);

//   const width = 600;
//   const barHeight = 28;
//   const gap = 12;
//   const paddingLeft = 130;
//   const height = projects.length * (barHeight + gap) + 60;

//   const maxXP = Math.max(...projects.map((project) => project[1]));

//   const bars = projects
//     .map(([name, xp], index) => {
//       const y = 40 + index * (barHeight + gap);
//       const barWidth = (xp / maxXP) * 380;

//       return `
//         <text x="10" y="${y + 19}" font-size="12">${name}</text>
//         <rect x="${paddingLeft}" y="${y}" width="${barWidth}" height="${barHeight}" />
//         <text x="${paddingLeft + barWidth + 8}" y="${y + 19}" font-size="12">${xp}</text>
//       `;
//     })
//     .join("");

//   container.innerHTML = `
//     <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
//       <text x="20" y="25" font-size="18">Top XP by Project</text>
//       ${bars}
//     </svg>
//   `;
// }

// function drawSkillsRadar(skills) {
//   const container = document.getElementById("skillsRadarGraph");

//   if (!container) {
//     console.error("skillsRadarGraph div not found");
//     return;
//   }

//   if (!skills || skills.length === 0) {
//     container.textContent = "No skills data yet.";
//     return;
//   }

//   const width = 420;
//   const height = 420;
//   const centerX = width / 2;
//   const centerY = height / 2;
//   const radius = 130;

//   const maxValue = Math.max(...skills.map((skill) => skill.value));
//   const angleStep = (Math.PI * 2) / skills.length;

//   const points = skills.map((skill, index) => {
//     const angle = index * angleStep - Math.PI / 2;
//     const valueRadius = (skill.value / maxValue) * radius;

//     const x = centerX + Math.cos(angle) * valueRadius;
//     const y = centerY + Math.sin(angle) * valueRadius;

//     return `${x},${y}`;
//   });

//   const axisLines = skills
//     .map((skill, index) => {
//       const angle = index * angleStep - Math.PI / 2;

//       const x = centerX + Math.cos(angle) * radius;
//       const y = centerY + Math.sin(angle) * radius;

//       const labelX = centerX + Math.cos(angle) * (radius + 35);
//       const labelY = centerY + Math.sin(angle) * (radius + 35);

//       return `
//         <line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}" stroke="black" />
//         <text x="${labelX - 20}" y="${labelY}" font-size="12">${skill.name}</text>
//       `;
//     })
//     .join("");

//   const circles = [0.25, 0.5, 0.75, 1]
//     .map((level) => {
//       return `
//         <circle 
//           cx="${centerX}" 
//           cy="${centerY}" 
//           r="${radius * level}" 
//           fill="none" 
//           stroke="gray" 
//         />
//       `;
//     })
//     .join("");

//   container.innerHTML = `
//     <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
//       <text x="20" y="25" font-size="18">Skills Radar</text>

//       ${circles}
//       ${axisLines}

//       <polygon 
//         points="${points.join(" ")}" 
//         fill="rgba(0, 0, 0, 0.25)" 
//         stroke="black" 
//         stroke-width="2"
//       />
//     </svg>
//   `;
// }

function drawPassFailGraph(passed, failed) {
  const container = document.getElementById("passFailGraph");

  const total = passed + failed;

  if (total === 0) {
    container.textContent = "No pass/fail data yet.";
    return;
  }

  const width = 400;
  const height = 220;
  const maxValue = Math.max(passed, failed);

  const passedHeight = (passed / maxValue) * 120;
  const failedHeight = (failed / maxValue) * 120;

  container.innerHTML = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Pass and fail project counts">
      <defs>
        <linearGradient id="passFailPassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--teal)" />
          <stop offset="100%" stop-color="var(--teal)" stop-opacity="0.4" />
        </linearGradient>
        <linearGradient id="passFailFailGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--rose)" />
          <stop offset="100%" stop-color="var(--rose)" stop-opacity="0.4" />
        </linearGradient>
      </defs>

      <line x1="60" y1="170" x2="340" y2="170" stroke="var(--line-strong)" stroke-width="1" />

      <rect x="100" y="${170 - passedHeight}" width="70" height="${passedHeight}" rx="6" fill="url(#passFailPassGrad)" />
      <rect x="230" y="${170 - failedHeight}" width="70" height="${failedHeight}" rx="6" fill="url(#passFailFailGrad)" />

      <text x="135" y="${158 - passedHeight}" font-size="15" font-weight="600" fill="var(--teal)" font-family="var(--font-mono)" text-anchor="middle">${passed}</text>
      <text x="265" y="${158 - failedHeight}" font-size="15" font-weight="600" fill="var(--rose)" font-family="var(--font-mono)" text-anchor="middle">${failed}</text>

      <text x="135" y="195" font-size="12" fill="var(--text-muted)" font-family="var(--font-mono)" text-anchor="middle">pass</text>
      <text x="265" y="195" font-size="12" fill="var(--text-muted)" font-family="var(--font-mono)" text-anchor="middle">fail</text>
    </svg>
  `;
}

function drawXPGraph(transactions) {
  const container = document.getElementById("xpGraph");

  if (!container) {
    console.error("xpGraph div not found");
    return;
  }

  if (!transactions || transactions.length === 0) {
    container.textContent = "No XP data yet.";
    return;
  }

  const sorted = [...transactions].sort((a, b) => {
    return new Date(a.createdAt) - new Date(b.createdAt);
  });

  let cumulativeXP = 0;

  const pointsData = sorted.map((tx) => {
    cumulativeXP += tx.amount;

    return {
      date: tx.createdAt,
      xp: cumulativeXP,
    };
  });

  const width = 500;
  const height = 260;
  const padding = 50;

  const maxXP = Math.max(...pointsData.map((p) => p.xp));
  const maxIndex = pointsData.length - 1;

  const points = pointsData.map((point, index) => {
    const x =
      maxIndex === 0
        ? padding
        : padding + (index / maxIndex) * (width - padding * 2);

    const y =
      height - padding - (point.xp / maxXP) * (height - padding * 2);

    return `${x},${y}`;
  });

  container.innerHTML = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="XP over time">
      <defs>
        <linearGradient id="xpAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--amber)" stop-opacity="0.35" />
          <stop offset="100%" stop-color="var(--amber)" stop-opacity="0" />
        </linearGradient>
      </defs>

      <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="var(--line)" stroke-dasharray="2 4" />
      <line x1="${padding}" y1="${(height + padding - padding) / 2}" x2="${width - padding}" y2="${(height + padding - padding) / 2}" stroke="var(--line)" stroke-dasharray="2 4" />
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="var(--line-strong)" />
      <line x1="${padding}" y1="${padding}" x2="${padding}" y2="${height - padding}" stroke="var(--line-strong)" />

      <polygon
        points="${padding},${height - padding} ${points.join(" ")} ${width - padding},${height - padding}"
        fill="url(#xpAreaGrad)"
      />

      <polyline
        points="${points.join(" ")}"
        fill="none"
        stroke="var(--amber)"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <circle cx="${points[points.length - 1].split(",")[0]}" cy="${points[points.length - 1].split(",")[1]}" r="4" fill="var(--amber)" />

      <text x="${padding}" y="${height - padding + 18}" font-size="11" fill="var(--text-faint)" font-family="var(--font-mono)">start</text>
      <text x="${width - padding - 22}" y="${height - padding + 18}" font-size="11" fill="var(--text-faint)" font-family="var(--font-mono)">now</text>

      <text x="${padding}" y="${padding - 10}" font-size="11" fill="var(--text-faint)" font-family="var(--font-mono)">${maxXP} xp</text>
    </svg>
  `;
}
function drawXPByProjectGraph(transactions) {
  const container = document.getElementById("xpByProjectGraph");

  if (!container) {
    console.error("xpByProjectGraph div not found");
    return;
  }

  if (!transactions || transactions.length === 0) {
    container.textContent = "No XP project data yet.";
    return;
  }

  const xpByProject = {};

  transactions.forEach((tx) => {
    const parts = tx.path.split("/");
    const projectName = parts[parts.length - 1] || "Unknown";

    if (!xpByProject[projectName]) {
      xpByProject[projectName] = 0;
    }

    xpByProject[projectName] += tx.amount;
  });

  const projects = Object.entries(xpByProject)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const width = 600;
  const barHeight = 28;
  const gap = 12;
  const paddingLeft = 130;
  const height = projects.length * (barHeight + gap) + 60;

  const maxXP = Math.max(...projects.map((project) => project[1]));

  const bars = projects
    .map(([name, xp], index) => {
      const y = 40 + index * (barHeight + gap);
      const barWidth = (xp / maxXP) * 380;
      const rowFill = index % 2 === 0 ? "var(--ink-800)" : "transparent";

      return `
        <rect x="0" y="${y - 6}" width="${width}" height="${barHeight + gap}" fill="${rowFill}" opacity="0.5" />
        <text x="16" y="${y + 19}" font-size="12" fill="var(--text-muted)" font-family="var(--font-mono)">${name}</text>
        <rect x="${paddingLeft}" y="${y}" width="${barWidth}" height="${barHeight}" rx="4" fill="url(#xpProjectGrad)">
          <title>${name}: ${xp} xp</title>
        </rect>
        <text x="${paddingLeft + barWidth + 10}" y="${y + 19}" font-size="12" fill="var(--amber)" font-family="var(--font-mono)" font-weight="600">${xp}</text>
      `;
    })
    .join("");

  container.innerHTML = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="XP by project">
      <defs>
        <linearGradient id="xpProjectGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--amber)" stop-opacity="0.5" />
          <stop offset="100%" stop-color="var(--amber)" />
        </linearGradient>
      </defs>
      ${bars}
    </svg>
  `;
}

function drawSkillsRadar(skills) {
  const container = document.getElementById("skillsRadarGraph");

  if (!container) {
    console.error("skillsRadarGraph div not found");
    return;
  }

  if (!skills || skills.length === 0) {
    container.textContent = "No skills data yet.";
    return;
  }

  const width = 420;
  const height = 420;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = 130;

  const maxValue = Math.max(...skills.map((skill) => skill.value));
  const angleStep = (Math.PI * 2) / skills.length;

  const points = skills.map((skill, index) => {
    const angle = index * angleStep - Math.PI / 2;
    const valueRadius = (skill.value / maxValue) * radius;

    const x = centerX + Math.cos(angle) * valueRadius;
    const y = centerY + Math.sin(angle) * valueRadius;

    return `${x},${y}`;
  });

  const axisLines = skills
    .map((skill, index) => {
      const angle = index * angleStep - Math.PI / 2;

      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      const labelX = centerX + Math.cos(angle) * (radius + 35);
      const labelY = centerY + Math.sin(angle) * (radius + 35);

      return `
        <line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}" stroke="var(--line)" />
        <text x="${labelX - 20}" y="${labelY}" font-size="11" fill="var(--text-muted)" font-family="var(--font-mono)">${skill.name}</text>
      `;
    })
    .join("");

  const circles = [0.25, 0.5, 0.75, 1]
    .map((level) => {
      return `
        <circle 
          cx="${centerX}" 
          cy="${centerY}" 
          r="${radius * level}" 
          fill="none" 
          stroke="var(--line)"
          stroke-dasharray="${level === 1 ? "0" : "2 4"}"
        />
      `;
    })
    .join("");

  const vertexDots = skills
    .map((skill, index) => {
      const angle = index * angleStep - Math.PI / 2;
      const valueRadius = (skill.value / maxValue) * radius;

      const x = centerX + Math.cos(angle) * valueRadius;
      const y = centerY + Math.sin(angle) * valueRadius;

      return `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--teal)" />`;
    })
    .join("");

  container.innerHTML = `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Skills radar">
      <defs>
        <radialGradient id="skillsGrad" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="var(--teal)" stop-opacity="0.45" />
          <stop offset="100%" stop-color="var(--teal)" stop-opacity="0.08" />
        </radialGradient>
      </defs>

      ${circles}
      ${axisLines}

      <polygon 
        points="${points.join(" ")}" 
        fill="url(#skillsGrad)" 
        stroke="var(--teal)" 
        stroke-width="2"
        stroke-linejoin="round"
      />

      ${vertexDots}
    </svg>
  `;
}