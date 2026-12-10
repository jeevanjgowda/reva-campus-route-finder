# Reva Campus Route Finder: Routing Contribution

This repository isolates my individual contribution to the RevaVerse campus
route finder: a Dijkstra-based route search and its automated tests.

The authorship is recorded in the team repository commit
[`5133dff`](https://github.com/jtr-0901/RevaVerse/commit/5133dff8dcc7d347c8eb7e401cfc7857c71f9071),
which added `src/utils/dijkstra.ts` and `src/utils/dijkstra.test.ts`.

## What it does

- Finds the lowest-walking-time route over `(station, line)` states using
  Dijkstra's algorithm and a custom min-heap.
- Breaks equal-time route ties by preferring fewer line changes.
- Returns route steps, active stations and edges, transfer stations, total
  walking time, and distance.
- Handles same-station, disconnected, and invalid-station requests.
- Tests direct routes, same-station results, disconnected routes, transfers,
  and tie-breaking.

## Project layout

Authored contribution:

- `src/utils/dijkstra.ts`
- `src/utils/dijkstra.test.ts`

Required shared-project dependencies, included so the original tests and
algorithm types remain intact:

- `src/types/campus.ts` - shared station, edge, and route types.
- `src/data/campusNetwork.ts` - campus graph used by the route tests.
- `src/utils/distance.ts` - helper used to build the campus graph.

The shared dependency files are included for execution only; they are not
claimed as my individual contribution. The rest of the team application is
intentionally excluded.

## Run the tests

Prerequisites: Node.js 20 or newer and npm.

```bash
npm install
npm test
```
