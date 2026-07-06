# FinSight AI — Financial Anomaly Investigation Agent

![FinSight AI Banner](finsight_ai_banner.png)

FinSight AI is a multi-agent system designed to automatically detect unusual stock price and volume movements, investigate their root causes using simulated sentiment and regulatory filings, and present a confidence-rated analytical report.

---

## 🚀 Key Features

1. **Multi-Agent Simulation Pipeline**:
   - **Data Fetcher Agent**: Scans ticker histories to detect spikes/crashes outside normal distribution bounds.
   - **News Miner Agent**: Searches mock SEC filings, news releases, and social sentiment records.
   - **Agent Debate Arena**: Generates real-time conversational debates between a **Bull Agent** and a **Bear Agent** to highlight conflicting market perspectives.
   - **Moderator Evaluator**: Analyzes arguments to deliver a final synthesized confidence rating.
2. **Cross-Asset Cascade Risk Visualizer**: Shows risk contagion vectors mapped dynamically as interconnected nodes.
3. **Interactive Shock Simulator**: Allows manual injection of custom anomalies (mergers, investigations, recalls) to test agent reactions.
4. **Prompt-to-Agent Reinforcement**: Direct the agent's research scope using natural language prompts (e.g., *"Focus on regulatory filings and ignore retail chatter"*).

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

## 🛠️ Local Quickstart

### Prerequisites
- Python 3.x (to run a lightweight local web server)

### Steps
1. Clone this repository:
   ```bash
   git clone https://github.com/reshmalik-prog/FinSight-AI.git
   cd "FinSight-AI"
   ```
2. Start the local server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```
