# Forest Fire Simulation Platform

A browser UI prototype for forest fire risk mapping and spread simulation, built with React and TypeScript.

**All data is simulated.** There is no trained model, no terrain dataset and no connection to any weather or satellite service. The "U-NET" and "LSTM" options are two hand-written weighted formulas. Accuracy figures, charts and data source statuses are sample values. Do not use it for real fire decisions.

## What works

- Risk heat map computed from temperature, humidity, wind, precipitation, region and synthetic terrain.
- Cellular automaton fire spread over 1 to 12 simulated hours, starting at the highest-risk cell.
- Spread rate, wind effect and terrain influence sliders.
- Wind direction as a compass bearing the wind blows toward (0 = north, 90 = east).
- Zoom, legend, layer switch and map regeneration.

## Placeholders

- Terrain layer draws no elevation data.
- Resolution and prediction type selectors do not change the computation.
- Header icon buttons and the bottom panel tabs do nothing.

## Run

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

`npm test` runs the spread model tests. `npm run build` type-checks and builds to `dist/`.

## Author

Mayank Nishad ([@Mayanknishad9](https://github.com/Mayanknishad9)) | Software Engineering Expert @ xAI
