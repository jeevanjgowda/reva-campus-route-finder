import type { Edge, LineId, RouteResult, RouteStep, Station } from '../types/campus';

interface GraphState {
  stationId: string;
  line: LineId;
}

interface Cost {
  minutes: number;
  transfers: number;
}

interface QueueNode {
  key: string;
  state: GraphState;
  cost: Cost;
}

interface PrevRecord {
  prevKey: string | null;
  edgeId: string | null;
  isTransfer: boolean;
}

const EPS = 1e-6;

function stateKey(stationId: string, line: LineId): string {
  return `${stationId}::${line}`;
}

function isBetterCost(a: Cost, b: Cost): boolean {
  if (Math.abs(a.minutes - b.minutes) > EPS) {
    return a.minutes < b.minutes;
  }
  return a.transfers < b.transfers;
}

/**
 * Min-Heap priority queue written from scratch for Dijkstra's algorithm.
 */
class MinHeap {
  private heap: QueueNode[] = [];

  get size(): number {
    return this.heap.length;
  }

  push(node: QueueNode): void {
    this.heap.push(node);
    this.bubbleUp(this.heap.length - 1);
  }

  pop(): QueueNode | undefined {
    if (this.heap.length === 0) return undefined;
    const top = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.sinkDown(0);
    }
    return top;
  }

  private bubbleUp(index: number): void {
    let idx = index;
    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      if (isBetterCost(this.heap[idx].cost, this.heap[parentIdx].cost)) {
        [this.heap[idx], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[idx]];
        idx = parentIdx;
      } else {
        break;
      }
    }
  }

  private sinkDown(index: number): void {
    let idx = index;
    const length = this.heap.length;
    while (true) {
      const left = 2 * idx + 1;
      const right = 2 * idx + 2;
      let smallest = idx;

      if (left < length && isBetterCost(this.heap[left].cost, this.heap[smallest].cost)) {
        smallest = left;
      }
      if (right < length && isBetterCost(this.heap[right].cost, this.heap[smallest].cost)) {
        smallest = right;
      }
      if (smallest !== idx) {
        [this.heap[idx], this.heap[smallest]] = [this.heap[smallest], this.heap[idx]];
        idx = smallest;
      } else {
        break;
      }
    }
  }
}

/**
 * Finds the shortest walking route between two campus stations using Dijkstra's
 * algorithm from scratch over `(station, line)` states.
 *
 * Optimization criteria:
 * 1. Lowest total walking minutes.
 * 2. If tied on minutes, fewer line changes (transfers).
 */
export function findBestCampusRoute(
  fromId: string,
  toId: string,
  stations: Station[],
  edges: Edge[]
): RouteResult {
  const stationMap = new Map<string, Station>(stations.map((s) => [s.id, s]));
  const fromStation = stationMap.get(fromId);
  const toStation = stationMap.get(toId);

  if (!fromStation || !toStation) {
    const fallback = fromStation ?? toStation ?? stations[0];
    return {
      status: 'no-route',
      from: fallback,
      to: toStation ?? fallback,
      totalMinutes: 0,
      totalDistanceMeters: 0,
      lineChanges: 0,
      steps: [],
      activeEdgeIds: [],
      activeStationIds: [],
      transferStationIds: [],
    };
  }

  if (fromId === toId) {
    return {
      status: 'same-station',
      from: fromStation,
      to: toStation,
      totalMinutes: 0,
      totalDistanceMeters: 0,
      lineChanges: 0,
      steps: [],
      activeEdgeIds: [],
      activeStationIds: [fromId],
      transferStationIds: [],
    };
  }

  // Build undirected adjacency list per (station, line)
  const adj = new Map<
    string,
    Array<{ toStationId: string; line: LineId; minutes: number; edgeId: string }>
  >();
  const linesAtStation = new Map<string, Set<LineId>>();

  for (const s of stations) {
    linesAtStation.set(s.id, new Set<LineId>());
  }

  for (const edge of edges) {
    linesAtStation.get(edge.from)?.add(edge.line);
    linesAtStation.get(edge.to)?.add(edge.line);

    const k1 = stateKey(edge.from, edge.line);
    if (!adj.has(k1)) adj.set(k1, []);
    adj.get(k1)!.push({
      toStationId: edge.to,
      line: edge.line,
      minutes: edge.minutes,
      edgeId: edge.id,
    });

    const k2 = stateKey(edge.to, edge.line);
    if (!adj.has(k2)) adj.set(k2, []);
    adj.get(k2)!.push({
      toStationId: edge.from,
      line: edge.line,
      minutes: edge.minutes,
      edgeId: edge.id,
    });
  }

  const dist = new Map<string, Cost>();
  const prev = new Map<string, PrevRecord>();
  const visited = new Set<string>();
  const pq = new MinHeap();

  // Seed Dijkstra with all lines available at the origin station (0 min, 0 transfers)
  const startLines = linesAtStation.get(fromId);
  if (startLines) {
    for (const line of startLines) {
      const k = stateKey(fromId, line);
      const initialCost: Cost = { minutes: 0, transfers: 0 };
      dist.set(k, initialCost);
      prev.set(k, { prevKey: null, edgeId: null, isTransfer: false });
      pq.push({ key: k, state: { stationId: fromId, line }, cost: initialCost });
    }
  }

  let bestEndKey: string | null = null;
  let bestEndCost: Cost | null = null;

  while (pq.size > 0) {
    const current = pq.pop()!;
    if (visited.has(current.key)) continue;
    visited.add(current.key);

    if (current.state.stationId === toId) {
      if (!bestEndCost || isBetterCost(current.cost, bestEndCost)) {
        bestEndCost = current.cost;
        bestEndKey = current.key;
      }
      break;
    }

    // 1. Traverse walking edges along the current line
    const neighbors = adj.get(current.key) ?? [];
    for (const next of neighbors) {
      const nextKey = stateKey(next.toStationId, next.line);
      if (visited.has(nextKey)) continue;

      const candidateCost: Cost = {
        minutes: Math.round((current.cost.minutes + next.minutes) * 10) / 10,
        transfers: current.cost.transfers,
      };
      const existing = dist.get(nextKey);
      if (!existing || isBetterCost(candidateCost, existing)) {
        dist.set(nextKey, candidateCost);
        prev.set(nextKey, {
          prevKey: current.key,
          edgeId: next.edgeId,
          isTransfer: false,
        });
        pq.push({
          key: nextKey,
          state: { stationId: next.toStationId, line: next.line },
          cost: candidateCost,
        });
      }
    }

    // 2. Transfer to another line at the same station (+1 transfer, 0 extra walking min)
    const stationLines = linesAtStation.get(current.state.stationId);
    if (stationLines && stationLines.size > 1) {
      for (const otherLine of stationLines) {
        if (otherLine === current.state.line) continue;
        const nextKey = stateKey(current.state.stationId, otherLine);
        if (visited.has(nextKey)) continue;

        const candidateCost: Cost = {
          minutes: current.cost.minutes,
          transfers: current.cost.transfers + 1,
        };
        const existing = dist.get(nextKey);
        if (!existing || isBetterCost(candidateCost, existing)) {
          dist.set(nextKey, candidateCost);
          prev.set(nextKey, {
            prevKey: current.key,
            edgeId: null,
            isTransfer: true,
          });
          pq.push({
            key: nextKey,
            state: { stationId: current.state.stationId, line: otherLine },
            cost: candidateCost,
          });
        }
      }
    }
  }

  if (!bestEndKey || !bestEndCost) {
    return {
      status: 'no-route',
      from: fromStation,
      to: toStation,
      totalMinutes: 0,
      totalDistanceMeters: 0,
      lineChanges: 0,
      steps: [],
      activeEdgeIds: [],
      activeStationIds: [],
      transferStationIds: [],
    };
  }

  interface Hop {
    stationId: string;
    line: LineId;
    edgeId: string | null;
    isTransfer: boolean;
  }

  const chain: Hop[] = [];
  let cursor: string | null = bestEndKey;
  while (cursor) {
    const [stationId, line] = cursor.split('::') as [string, LineId];
    const rec = prev.get(cursor);
    chain.push({
      stationId,
      line,
      edgeId: rec?.edgeId ?? null,
      isTransfer: rec?.isTransfer ?? false,
    });
    cursor = rec?.prevKey ?? null;
  }
  chain.reverse();

  const edgeMap = new Map<string, Edge>(edges.map((e) => [e.id, e]));
  const activeEdgeIds: string[] = [];
  const activeStationIds: string[] = [];
  const transferStationIds: string[] = [];
  const steps: RouteStep[] = [];
  let totalDistanceMeters = 0;

  for (const hop of chain) {
    if (!activeStationIds.includes(hop.stationId)) {
      activeStationIds.push(hop.stationId);
    }
    if (hop.edgeId) {
      activeEdgeIds.push(hop.edgeId);
      totalDistanceMeters += edgeMap.get(hop.edgeId)?.distanceMeters ?? 0;
    }
  }

  let legStations: Station[] = [stationMap.get(chain[0].stationId)!];
  let legLine: LineId = chain[0].line;
  let legMinutes = 0;
  let legMeters = 0;

  for (let i = 1; i < chain.length; i++) {
    const hop = chain[i];
    if (hop.isTransfer) {
      if (legStations.length > 1) {
        steps.push({
          type: 'ride',
          line: legLine,
          fromStation: legStations[0],
          toStation: legStations[legStations.length - 1],
          minutes: Math.round(legMinutes * 10) / 10,
          distanceMeters: legMeters,
          stopsCount: legStations.length - 1,
          stations: legStations,
        });
      }

      const transferSt = stationMap.get(hop.stationId)!;
      transferStationIds.push(transferSt.id);
      steps.push({
        type: 'transfer',
        line: hop.line,
        fromStation: transferSt,
        toStation: transferSt,
        minutes: 0,
        distanceMeters: 0,
        stopsCount: 0,
        stations: [transferSt],
      });

      legLine = hop.line;
      legStations = [transferSt];
      legMinutes = 0;
      legMeters = 0;
    } else {
      const st = stationMap.get(hop.stationId)!;
      legStations.push(st);
      if (hop.edgeId) {
        const edge = edgeMap.get(hop.edgeId);
        legMinutes += edge?.minutes ?? 0;
        legMeters += edge?.distanceMeters ?? 0;
      }
    }
  }

  if (legStations.length > 1) {
    steps.push({
      type: 'ride',
      line: legLine,
      fromStation: legStations[0],
      toStation: legStations[legStations.length - 1],
      minutes: Math.round(legMinutes * 10) / 10,
      distanceMeters: legMeters,
      stopsCount: legStations.length - 1,
      stations: legStations,
    });
  }

  return {
    status: 'found',
    from: fromStation,
    to: toStation,
    totalMinutes: Math.round(bestEndCost.minutes * 10) / 10,
    totalDistanceMeters,
    lineChanges: bestEndCost.transfers,
    steps,
    activeEdgeIds,
    activeStationIds,
    transferStationIds,
  };
}
