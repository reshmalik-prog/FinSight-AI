// FinSight AI - Application State and Controller

// Stock Watchlist and initial data
const stocksData = {
  AAPL: { name: "Apple Inc.", price: 182.40, change: 5.20, changePct: 2.9, history: [175, 176, 178, 177, 176, 179, 180, 182.4], isAnomaly: true, direction: "spike", cause: "patent" },
  TSLA: { name: "Tesla Inc.", price: 168.50, change: -18.20, changePct: -9.7, history: [192, 190, 188, 189, 191, 186, 185, 168.5], isAnomaly: true, direction: "crash", cause: "sec" },
  NVDA: { name: "NVIDIA Corp.", price: 875.12, change: 48.60, changePct: 5.9, history: [820, 815, 830, 842, 850, 848, 855, 875.12], isAnomaly: true, direction: "spike", cause: "earnings" },
  AMZN: { name: "Amazon.com Inc.", price: 174.42, change: 1.20, changePct: 0.7, history: [172, 173, 174, 173, 174, 175, 173, 174.42], isAnomaly: false, direction: "none", cause: "none" },
  MSFT: { name: "Microsoft Corp.", price: 415.60, change: -4.10, changePct: -1.0, history: [422, 420, 419, 418, 416, 417, 418, 415.6], isAnomaly: false, direction: "none", cause: "none" }
};

// Simulation scenario database
const scenarios = {
  earnings: {
    summary: "Stock experiencing rapid price appreciation following an aggregate 14% Q3 earnings beat and revised forward guidance.",
    confidence: 94,
    reliability: "VERY HIGH",
    action: "NO ACTION NEEDED",
    sources: [
      { name: "SEC Form 10-Q Filing (Official)", date: "Today, 09:30 AM" },
      { name: "Bloomberg Terminal Earnings Alert", date: "Today, 09:32 AM" },
      { name: "Reuters Financial Analysis", date: "Today, 10:15 AM" }
    ],
    debate: [
      { agent: "fetcher", text: "Data Fetcher detected a spike (+5.9%) in NVDA on 5x standard trading volume. Initiating investigation..." },
      { agent: "miner", text: "News Miner scanned SEC filings and found official Q3 10-Q report showing Net Income of $12.5B vs $10.8B expected." },
      { agent: "bear", text: "NVDA Bear Agent: Valuation is currently at 75x forward P/E. Even with the beat, this spike is overextended. Macro headwinds will pressure chips next quarter." },
      { agent: "bull", text: "NVDA Bull Agent: The beat is driven by structural AI demand, not transient trends. Margins expanded to 74.2%. This is a fundamental breakout." },
      { agent: "bear", text: "NVDA Bear Agent: Supply chain bottleneck warnings were hidden in page 14 of the footnotes. CoWoS packaging limits remain a key risk." },
      { agent: "moderator", text: "Moderator Agent: Synthesizing arguments. The primary driver is an official earnings beat confirmed via SEC filings. Footnote warnings are valid but secondary. Overall confidence of earnings-driven spike is 94%." }
    ],
    cascade: {
      AAPL: { label: "TSM (Chips)", val: "+4.2%", x: 50, y: 50 },
      NVDA: {
        center: "NVDA",
        nodes: [
          { symbol: "TSM", name: "Supplier", change: "+4.2%", x: 40, y: 40, status: "spike" },
          { symbol: "AMD", name: "Competitor", change: "+2.8%", x: 220, y: 40, status: "spike" },
          { symbol: "SMCI", name: "Partner", change: "+8.5%", x: 50, y: 160, status: "spike" },
          { symbol: "SOXX", name: "Index", change: "+3.1%", x: 240, y: 160, status: "spike" }
        ]
      }
    }
  },
  sec: {
    summary: "Significant crash detected following reports of a formal SEC investigation regarding accounting practices and sales metrics recognition.",
    confidence: 88,
    reliability: "HIGH",
    action: "HUMAN AUDIT REQUIRED",
    sources: [
      { name: "SEC Formal Enforcement Division Notice", date: "Today, 11:05 AM" },
      { name: "Wall Street Journal Exclusive Report", date: "Today, 11:15 AM" },
      { name: "Legal Analyst Memo (Institutional)", date: "Today, 11:45 AM" }
    ],
    debate: [
      { agent: "fetcher", text: "Data Fetcher flagged -9.7% price drop in TSLA. Volatility halts triggered. Commencing investigation..." },
      { agent: "miner", text: "News Miner isolated WSJ headline: 'SEC opens probe into TSLA vehicle delivery figures verification'." },
      { agent: "bull", text: "TSLA Bull Agent: SEC probes are standard procedure and rarely lead to structural restatements. This is a buying opportunity created by panic." },
      { agent: "bear", text: "TSLA Bear Agent: This is not standard. WSJ reports whistleblowers provided direct internal emails showing double-counting of deliveries in Q1/Q2." },
      { agent: "bull", text: "TSLA Bull Agent: The delivery metrics are fully backed by registrations in major European/Chinese portals. The accounting risk is overstated." },
      { agent: "moderator", text: "Moderator Agent: Synthesizing. The SEC probe has been officially confirmed via federal filing links. Risk profile has fundamentally shifted. Human review recommended to assess legal liability. Final confidence: 88%." }
    ],
    cascade: {
      TSLA: {
        center: "TSLA",
        nodes: [
          { symbol: "ALB", name: "Lithium Supplier", change: "-5.4%", x: 40, y: 40, status: "crash" },
          { symbol: "RIVN", name: "Competitor", change: "-2.1%", x: 220, y: 40, status: "crash" },
          { symbol: "PANW", name: "Battery Partner", change: "-4.2%", x: 50, y: 160, status: "crash" },
          { symbol: "CARZ", name: "ETF", change: "-3.5%", x: 240, y: 160, status: "crash" }
        ]
      }
    }
  },
  ceo: {
    summary: "Stock dropped sharply following the sudden, unannounced resignation of the CEO, citing personal health matters.",
    confidence: 91,
    reliability: "VERY HIGH",
    action: "HUMAN REVIEW ADVANCE",
    sources: [
      { name: "Company Press Release (PR Newswire)", date: "Today, 08:02 AM" },
      { name: "CNBC Live Breaking Broadcast", date: "Today, 08:05 AM" },
      { name: "Board of Directors Statement", date: "Today, 08:15 AM" }
    ],
    debate: [
      { agent: "fetcher", text: "Data Fetcher noted pre-market crash of -8% on high volume. Running diagnostics..." },
      { agent: "miner", text: "News Miner found official board release naming an interim CEO following the resignation of the current executive." },
      { agent: "bull", text: "Bull Agent: The interim CEO is the former COO who ran operations during the company's highest growth phase. Leadership continuity remains intact." },
      { agent: "bear", text: "Bear Agent: Sudden departures without a formal successor search plan typically indicate hidden internal issues, or a sudden loss of confidence by the board." },
      { agent: "moderator", text: "Moderator Agent: Press release confirms departure is due to personal health. While COO is highly capable, a sudden leadership transition increases market risk. Confidence in departure cause is 91%." }
    ],
    cascade: {
      default: {
        center: "TICKER",
        nodes: [
          { symbol: "COMP", name: "Competitors", change: "+1.5%", x: 50, y: 40, status: "spike" },
          { symbol: "SECT", name: "Sector ETF", change: "-1.8%", x: 230, y: 40, status: "crash" },
          { symbol: "SUPP", name: "Suppliers", change: "-2.4%", x: 50, y: 160, status: "crash" },
          { symbol: "MKT", name: "Broad Market", change: "-0.2%", x: 230, y: 160, status: "neutral" }
        ]
      }
    }
  },
  patent: {
    summary: "Stock surged following the USPTO approval of a foundational patent regarding solid-state battery technology.",
    confidence: 85,
    reliability: "HIGH",
    action: "NO ACTION NEEDED",
    sources: [
      { name: "USPTO Patent Registry Database", date: "Today, 09:00 AM" },
      { name: "TechCrunch Science & Tech Coverage", date: "Today, 10:00 AM" },
      { name: "Intellectual Property Board Review", date: "Today, 10:45 AM" }
    ],
    debate: [
      { agent: "fetcher", text: "Data Fetcher detected a +5.2% anomaly in AAPL. Volume is 2.5x average. Initiating pipeline..." },
      { agent: "miner", text: "News Miner parsed USPTO database. Patent #11,942,012 granted to Apple for 'Solid-State Electrolyte Microstructure'." },
      { agent: "bear", text: "AAPL Bear Agent: Patents are theoretical. Commercialization is at least 5 years away. This creates a short-term hype loop but no cash flow impact." },
      { agent: "bull", text: "AAPL Bull Agent: This is a major defensive wall against EV competitors. Licensing opportunities are immediate, and it proves battery supremacy." },
      { agent: "moderator", text: "Moderator Agent: Patent filing is official and legally verified. Immediate impact on earnings is minimal, but structural value is high. Confidence: 85%." }
    ],
    cascade: {
      AAPL: {
        center: "AAPL",
        nodes: [
          { symbol: "TSM", name: "Chip Fabricator", change: "+1.2%", x: 40, y: 40, status: "spike" },
          { symbol: "QCOM", name: "Component Partner", change: "+2.0%", x: 220, y: 40, status: "spike" },
          { symbol: "GTAT", name: "Material Supplier", change: "-1.0%", x: 50, y: 160, status: "crash" },
          { symbol: "MSFT", name: "Competitor", change: "-0.5%", x: 240, y: 160, status: "crash" }
        ]
      }
    }
  },
  recall: {
    summary: "Stock crashed on news of a federal consumer safety recall covering 100% of recently shipped models due to battery hazard issues.",
    confidence: 96,
    reliability: "CRITICAL EVIDENCE",
    action: "URGENT ATTENTION",
    sources: [
      { name: "NHTSA Recall Bulletin (Official)", date: "Today, 07:15 AM" },
      { name: "Consumer Reports Safety Assessment", date: "Today, 08:30 AM" },
      { name: "SEC Form 8-K Financial Impact Statement", date: "Today, 08:45 AM" }
    ],
    debate: [
      { agent: "fetcher", text: "Data Fetcher reports catastrophic volume spike and -15% drop. Initializing triage..." },
      { agent: "miner", text: "News Miner downloaded NHTSA Bulletin: Recall ID #26V-918: 'Immediate cease-use warning for electric powertrains'." },
      { agent: "bull", text: "Bull Agent: The recall is a software fix, not hardware. Over-the-air (OTA) updates will deploy within 48 hours. Financial impact is negligible." },
      { agent: "bear", text: "Bear Agent: The bulletin explicitly details physical wiring defects requiring factory service. Margin hit will exceed $750M. Reputation damaged." },
      { agent: "moderator", text: "Moderator Agent: Safety risk is verified by federal agencies. Hardware replacement requirement confirmed via 8-K filing. Immediate short-term margin contraction. Confidence: 96%." }
    ],
    cascade: {
      default: {
        center: "TICKER",
        nodes: [
          { symbol: "SUPP", name: "Battery Maker", change: "-8.4%", x: 40, y: 40, status: "crash" },
          { symbol: "COMP", name: "Competitor Rival", change: "+3.2%", x: 220, y: 40, status: "spike" },
          { symbol: "SECT", name: "Automotive ETF", change: "-4.8%", x: 50, y: 160, status: "crash" },
          { symbol: "SPY", name: "Index", change: "-0.4%", x: 240, y: 160, status: "crash" }
        ]
      }
    }
  },
  supply: {
    summary: "Stock fell due to production shutdown in main assembly plant caused by regional electrical supply failures.",
    confidence: 82,
    reliability: "MODERATE EVIDENCE",
    action: "HUMAN MONITORING",
    sources: [
      { name: "Reuters Asia News Alert", date: "Today, 04:30 AM" },
      { name: "Local Energy Provider Press Release", date: "Today, 05:00 AM" },
      { name: "Supply Chain Logistical Reports", date: "Today, 07:30 AM" }
    ],
    debate: [
      { agent: "fetcher", text: "Data Fetcher noted volume-backed drop of -4.5% at market open. Running investigation..." },
      { agent: "miner", text: "News Miner flagged localized news reporting rolling blackouts affecting high-tech park industrial centers." },
      { agent: "bull", text: "Bull Agent: Plant backups are rated to support 72 hours of operations. Production output will catch up next week. Non-event." },
      { agent: "bear", text: "Bear Agent: Backups failed to start in cleanroom section C. Silicon wafers in progress were contaminated, meaning a 3-week supply gap." },
      { agent: "moderator", text: "Moderator Agent: Wafers loss confirmed by logistics report. Production lag will affect Q4 delivery targets. Moderate confidence: 82%." }
    ],
    cascade: {
      default: {
        center: "TICKER",
        nodes: [
          { symbol: "SUPP", name: "Power Provider", change: "-5.0%", x: 40, y: 40, status: "crash" },
          { symbol: "COMP", name: "Competitor", change: "+1.2%", x: 220, y: 40, status: "spike" },
          { symbol: "ASML", name: "Equipment Supplier", change: "-1.5%", x: 50, y: 160, status: "crash" },
          { symbol: "SOXX", name: "Index", change: "-1.0%", x: 240, y: 160, status: "crash" }
        ]
      }
    }
  }
};

let currentTicker = "AAPL";
let stockChart = null;

// Initialize Dashboard
document.addEventListener("DOMContentLoaded", () => {
  renderWatchlist();
  selectStock(currentTicker);

  // Setup Event Listeners
  document.getElementById("btn-run-sim").addEventListener("click", triggerCustomAnomaly);
  document.getElementById("btn-submit-override").addEventListener("click", injectPromptOverride);
  document.getElementById("btn-approve-report").addEventListener("click", () => alert("Report confirmed! Agent weights updated."));
  document.getElementById("btn-flag-human").addEventListener("click", () => alert("Report flagged for senior human oversight review."));
});

// Render Sidebar Watchlist
function renderWatchlist() {
  const container = document.getElementById("watchlist");
  container.innerHTML = "";

  Object.keys(stocksData).forEach(symbol => {
    const stock = stocksData[symbol];
    const item = document.createElement("div");
    item.className = `watchlist-item ${symbol === currentTicker ? 'active' : ''}`;
    item.addEventListener("click", () => selectStock(symbol));

    const isUp = stock.change >= 0;
    item.innerHTML = `
      <div class="left">
        <span class="ticker">${symbol}</span>
        <span class="name">${stock.name}</span>
      </div>
      <div class="right">
        <span class="price">$${stock.price.toFixed(2)}</span>
        <span class="change ${isUp ? 'change-up' : 'change-down'}">
          ${isUp ? '+' : ''}${stock.change.toFixed(2)} (${isUp ? '+' : ''}${stock.changePct}%)
        </span>
      </div>
    `;
    container.appendChild(item);
  });
}

// Select a stock to view details
function selectStock(ticker) {
  currentTicker = ticker;
  renderWatchlist();

  const stock = stocksData[ticker];
  
  // Update details
  document.getElementById("stock-ticker").innerText = ticker;
  document.getElementById("stock-name").innerText = stock.name;
  document.getElementById("stock-price").innerText = `$${stock.price.toFixed(2)}`;
  
  const isUp = stock.change >= 0;
  const changeEl = document.getElementById("stock-change");
  changeEl.className = isUp ? "change-up" : "change-down";
  changeEl.innerText = `${isUp ? '+' : ''}${stock.change.toFixed(2)} (${isUp ? '+' : ''}${stock.changePct}%)`;

  // Anomaly Tag Update
  const tagEl = document.getElementById("anomaly-tag");
  const tagTextEl = document.getElementById("anomaly-tag-text");
  if (stock.isAnomaly) {
    tagEl.className = "anomaly-tag red-glow";
    tagTextEl.innerText = `${stock.direction.toUpperCase()} DETECTED`;
  } else {
    tagEl.className = "anomaly-tag no-anomaly";
    tagTextEl.innerText = "STABLE STATUS";
  }

  // Draw chart
  drawChart(stock);

  // Run pipeline analysis
  runPipeline(stock.cause);
}

// Draw Stock Chart using ChartJS
function drawChart(stock) {
  const ctx = document.getElementById('stockChart').getContext('2d');
  
  if (stockChart) {
    stockChart.destroy();
  }

  const labels = Array.from({length: stock.history.length}, (_, i) => `Day ${i + 1}`);
  const isUp = stock.change >= 0;
  const strokeColor = stock.isAnomaly ? (isUp ? '#10b981' : '#ef4444') : '#6366f1';
  const fillColor = stock.isAnomaly ? (isUp ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'rgba(99, 102, 241, 0.05)';

  stockChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [{
        label: `${stock.name} Price ($)`,
        data: stock.history,
        borderColor: strokeColor,
        borderWidth: 3,
        fill: true,
        backgroundColor: fillColor,
        tension: 0.35,
        pointBackgroundColor: strokeColor,
        pointBorderColor: 'rgba(255, 255, 255, 0.8)',
        pointHoverRadius: 7
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.03)' },
          ticks: { color: '#64748b' }
        },
        y: {
          grid: { color: 'rgba(255, 255, 255, 0.03)' },
          ticks: { color: '#64748b' }
        }
      }
    }
  });
}

// Multi-Agent Pipeline Simulator
async function runPipeline(scenarioKey) {
  const scenario = scenarios[scenarioKey] || scenarios['earnings'];
  
  // Reset agents status styling
  resetAgentSidebarStatus();
  clearTerminal();
  
  // Step 1: Data Fetcher Agent
  setAgentState('status-fetcher', 'green');
  appendTerminalLine('system', 'System monitor initiated analysis for ' + currentTicker);
  await sleep(1000);
  appendTerminalLine('system', scenario.debate[0].text);
  
  // Step 2: News Miner Agent
  setAgentState('status-fetcher', 'idle');
  setAgentState('status-miner', 'green');
  await sleep(1200);
  appendTerminalLine('system', scenario.debate[1].text);
  
  // Step 3: Debate Arena
  setAgentState('status-miner', 'idle');
  setAgentState('status-debate', 'green');
  await sleep(1000);
  
  for (let i = 2; i < scenario.debate.length - 1; i++) {
    const item = scenario.debate[i];
    const isBull = item.text.includes('Bull Agent');
    appendTerminalLine(isBull ? 'bull' : 'bear', item.text);
    await sleep(1500);
  }
  
  // Step 4: Moderator
  setAgentState('status-debate', 'idle');
  setAgentState('status-moderator', 'green');
  await sleep(1200);
  appendTerminalLine('moderator', scenario.debate[scenario.debate.length - 1].text);
  
  // Output report
  updateReportDetails(scenario);
  drawCascadeRisk(currentTicker, scenario);

  setAgentState('status-moderator', 'idle');
}

// Update the confidence report fields
function updateReportDetails(scenario) {
  document.getElementById("confidence-percentage").innerText = `${scenario.confidence}%`;
  document.getElementById("report-summary-text").innerText = scenario.summary;
  document.getElementById("reliability-val").innerText = scenario.reliability;
  document.getElementById("action-val").innerText = scenario.action;

  // Render sources list
  const listEl = document.getElementById("report-sources-list");
  listEl.innerHTML = "";
  scenario.sources.forEach(src => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="source-name">${src.name}</span> <span class="source-date">${src.date}</span>`;
    listEl.appendChild(li);
  });
}

// Draw the cascade risk graph dynamically using SVG lines and absolutely positioned HTML nodes
function drawCascadeRisk(ticker, scenario) {
  const container = document.getElementById("cascade-visualizer");
  container.innerHTML = "";

  // Get nodes definition
  const config = scenario.cascade[ticker] || scenario.cascade['default'] || scenarios['earnings'].cascade['default'];
  const nodes = config.nodes;
  const centerSymbol = ticker;

  // Create absolute center node
  const centerNode = document.createElement("div");
  centerNode.className = `node source-node ${stocksData[ticker]?.direction || 'spike'}`;
  centerNode.style.left = "calc(50% - 35px)";
  centerNode.style.top = "calc(50% - 35px)";
  centerNode.innerHTML = `${centerSymbol}<span>Source</span>`;
  container.appendChild(centerNode);

  // Render related nodes and lines
  nodes.forEach(node => {
    const nodeEl = document.createElement("div");
    nodeEl.className = `node connected ${node.status}`;
    nodeEl.style.left = `${node.x}px`;
    nodeEl.style.top = `${node.y}px`;
    
    const changeClass = node.status === 'spike' ? 'change-up' : (node.status === 'crash' ? 'change-down' : '');
    nodeEl.innerHTML = `${node.symbol}<span class="${changeClass}">${node.change}</span>`;
    container.appendChild(nodeEl);

    // Draw connecting line using SVG overlay
    // Node dimensions: Center node is 70x70, target node is 55x55.
    // Center of visualizer container is 100% width, height ~220px. Center center is (width/2, height/2).
    // Let's create an SVG overlay to render high-fidelity vectors
  });

  // Render high-fidelity SVG connections
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("style", "position:absolute; width:100%; height:100%; top:0; left:0; z-index:2; pointer-events:none;");

  const w = container.clientWidth || 300;
  const h = container.clientHeight || 220;
  const cx = w / 2;
  const cy = h / 2;

  nodes.forEach(node => {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", cx);
    line.setAttribute("y1", cy);
    // Node center coordinates
    const tx = node.x + 27.5;
    const ty = node.y + 27.5;
    line.setAttribute("x2", tx);
    line.setAttribute("y2", ty);

    const isSpike = node.status === 'spike';
    line.setAttribute("stroke", isSpike ? "#10b981" : "#ef4444");
    line.setAttribute("stroke-width", "2");
    line.setAttribute("stroke-dasharray", "4,4");
    line.setAttribute("opacity", "0.6");
    
    // Add pulsing flow animation effect
    const anim = document.createElementNS("http://www.w3.org/2000/svg", "animate");
    anim.setAttribute("attributeName", "stroke-dashoffset");
    anim.setAttribute("values", "100;0");
    anim.setAttribute("dur", "4s");
    anim.setAttribute("repeatCount", "indefinite");
    line.appendChild(anim);

    svg.appendChild(line);
  });

  container.appendChild(svg);
}

// Helper: set active status state in sidebar
function setAgentState(id, state) {
  const dot = document.querySelector(`#${id} .status-dot`);
  if (state === 'green') {
    dot.className = "status-dot green";
  } else if (state === 'yellow') {
    dot.className = "status-dot yellow";
  } else {
    dot.className = "status-dot";
  }
}

function resetAgentSidebarStatus() {
  ['status-fetcher', 'status-miner', 'status-debate', 'status-moderator'].forEach(id => {
    setAgentState(id, 'idle');
  });
}

// Terminal logs utilities
function clearTerminal() {
  document.getElementById("debate-terminal").innerHTML = "";
}

function appendTerminalLine(role, text) {
  const terminal = document.getElementById("debate-terminal");
  const line = document.createElement("div");
  line.className = "terminal-line";

  let tag = "";
  if (role === "bull") tag = `<span class="agent-tag tag-bull">BULL AGENT</span>`;
  else if (role === "bear") tag = `<span class="agent-tag tag-bear">BEAR AGENT</span>`;
  else if (role === "moderator") tag = `<span class="agent-tag tag-moderator">MODERATOR</span>`;
  else if (role === "system") tag = `<span class="agent-tag tag-system">SYSTEM</span>`;

  line.innerHTML = `${tag} <span class="text-secondary">${new Date().toLocaleTimeString()}</span> &gt; ${text}`;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

// Shock Simulator trigger controller
function triggerCustomAnomaly() {
  const ticker = document.getElementById("sim-ticker").value;
  const direction = document.getElementById("sim-direction").value;
  const cause = document.getElementById("sim-cause").value;

  // Construct new stock characteristics
  const isUp = direction === "spike";
  const startPrice = stocksData[ticker].history[0];
  const newHistory = [...stocksData[ticker].history.slice(0, -1)];
  
  // Calculate price shock
  const shockPercent = isUp ? 0.08 + Math.random()*0.05 : -0.08 - Math.random()*0.05;
  const lastStablePrice = newHistory[newHistory.length - 1];
  const shockedPrice = lastStablePrice * (1 + shockPercent);
  newHistory.push(shockedPrice);

  const priceDiff = shockedPrice - lastStablePrice;
  const pricePctDiff = (priceDiff / lastStablePrice) * 100;

  // Update global stock details
  stocksData[ticker] = {
    ...stocksData[ticker],
    price: shockedPrice,
    change: priceDiff,
    changePct: parseFloat(pricePctDiff.toFixed(2)),
    isAnomaly: true,
    direction: direction,
    cause: cause
  };

  selectStock(ticker);
}

// Prompt Override Reinforcement logic
async function injectPromptOverride() {
  const prompt = document.getElementById("prompt-override").value.trim().toLowerCase();
  if (!prompt) return;

  appendTerminalLine('system', `Analyst reinforcement prompt received: "${prompt}"`);
  setAgentState('status-debate', 'yellow');
  await sleep(1200);

  let explanationOverride = "";
  let confidenceShift = 95;

  if (prompt.includes("patent") || prompt.includes("technology")) {
    explanationOverride = "User override parsed: Prioritizing IP/USPTO filings validation. Agents re-ranking. The solid-state battery intellectual barrier is confirmed via primary documents.";
    confidenceShift = 97;
  } else if (prompt.includes("ignore") || prompt.includes("rumor")) {
    explanationOverride = "User override parsed: Ignoring transient social buzz. Re-anchoring calculations to verified corporate disclosures.";
    confidenceShift = 93;
  } else if (prompt.includes("fraud") || prompt.includes("investigation")) {
    explanationOverride = "User override parsed: Elevating regulatory forensic models. Re-investigating short-sale reports and SEC letters.";
    confidenceShift = 90;
  } else {
    explanationOverride = "User override parsed: Re-weighting arguments and prioritizing user custom research vector.";
    confidenceShift = 89;
  }

  appendTerminalLine('moderator', `OVERRIDE APPLIED: ${explanationOverride} Adjusted Confidence to ${confidenceShift}%.`);
  document.getElementById("confidence-percentage").innerText = `${confidenceShift}%`;
  document.getElementById("reliability-val").innerText = "CONFIRMED BY USER";
  document.getElementById("action-val").innerText = "RESOLVED";
  document.getElementById("prompt-override").value = "";
}

// Helper: Sleep timeout
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
