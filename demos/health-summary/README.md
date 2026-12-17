# A week of sleep readings

An interactive, fictional health-data sample. Toggle Thursday’s missing wearable reading to see how the weekly average and coverage change while the self-reported check-in remains visible.

With all seven readings, the displayed average is 7 h 32 min. With six readings, it is 7 h 43 min. The calculation uses recorded minutes and rounds only for display. A week with no device readings has no average.

From the repository root, start a local server and open [the walkthrough](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory demos/health-summary
```

Run the calculation tests with Node.js 20 or newer.

```sh
node --test demos/health-summary/summary.test.mjs
```
