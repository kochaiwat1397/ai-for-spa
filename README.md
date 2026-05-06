# AmIgo Financial Target Demo

Quick-win browser demo for consolidating mock financial data from five sister companies across coal mining, power plant, gas, renewable energy, and integrated energy services.

## What it shows

- Consolidated current-year financial baseline
- Scenario-based next-year EBITDA target setting
- User-driven assumptions for market, operating, and capex variables
- Optimization of portfolio levers with rationale for management communication
- Decision-memory structure aligned to AmIgo governance

## Run

Open [index.html](/Users/kochaiwat/Documents/New%20project%202/index.html) directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Next step

Replace the mock data in [app.js](/Users/kochaiwat/Documents/New%20project%202/app.js) with actual entity-level financials and calibrate the sensitivities and capex levers against finance and strategy assumptions.
