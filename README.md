# FinSight AI — Financial Anomaly Investigation Agent

![FinSight AI Banner](finsight_ai_banner.png)

FinSight AI is a multi-agent system designed to automatically detect unusual stock price and volume movements, investigate their root causes using simulated sentiment and regulatory filings, and present a confidence-rated analytical report.

---

## 📸 Project Demo Screenshot

Here is the live dashboard interface in action:

![FinSight AI Dashboard](finsight_demo_screenshot.png)

---

## 🚀 Key Features

- **Multi-Agent Simulation Pipeline**:
  - **Data Fetcher Agent**: Scans ticker histories to detect spikes/crashes outside normal distribution bounds.
  - **News Miner Agent**: Searches mock SEC filings, news releases, and social sentiment records.
  - **Agent Debate Arena**: Generates real-time conversational debates between a **Bull Agent** and a **Bear Agent** to highlight conflicting market perspectives.
  - **Moderator Evaluator**: Analyzes arguments to deliver a final synthesized confidence rating.
- **Cross-Asset Cascade Risk Visualizer**: Shows risk contagion vectors mapped dynamically as interconnected nodes (e.g. how a Tesla crash impacts battery suppliers and competitors).
- **Interactive Shock Simulator**: Allows manual injection of custom anomalies (mergers, investigations, recalls) to test agent reactions in real-time.
- **Prompt-to-Agent Reinforcement**: Direct the agent's research scope using natural language prompts (e.g., *"Focus on regulatory filings and ignore retail chatter"*).

---

## 🛠️ Technology Stack

- **Frontend Structure**: HTML5 (Semantic elements)
- **Styling**: Custom CSS3 (Modern Glassmorphic layout, Dark Theme, glowing grid cards, and micro-animations)
- **Charting**: [Chart.js](https://www.chartjs.org/) (for interactive financial timelines)
- **Icons**: FontAwesome Icons CDN
- **Visuals**: SVG Overlay paths (for rendering active dependency flow lines in the Cascade Visualizer)

---

## 📊 Agent Architecture Workflow

```mermaid
graph TD
    A[Market Price / Volume Anomaly] --> B[Data Fetcher Agent]
    B --> C[News Miner Agent]
    C --> D[Agent Debate Arena]
    D --> D1[Bull Agent]
    D --> D2[Bear Agent]
    D1 & D2 --> E[Moderator Evaluator]
    E --> F[Confidence & Investigation Report]
    
    %% Human-in-the-loop
    G[Human Analyst / User] -- Inject Focus Prompt --> D
    G -- Confirm / Flag --> F
```

---

## ⚙️ Setup & Running Locally

### Prerequisites
- Python 3.x installed on your machine.

### Installation & Deployment Steps
1. Clone this repository to your local system:
   ```bash
   git clone https://github.com/reshmalik-prog/FinSight-AI.git
   cd "FinSight-AI"
   ```
2. Start the local server to host the application:
   ```bash
   python -m http.server 8000
   ```
3. Open your favorite web browser and navigate to:
   ```
   http://localhost:8000
   ```
