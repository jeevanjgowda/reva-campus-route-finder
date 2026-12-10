import { useMemo, useState } from 'react';
import { LineLegend } from './components/LineLegend';
import { MetroMap } from './components/MetroMap';
import { RoutePlannerBar } from './components/RoutePlannerBar';
import { RouteSheet } from './components/RouteSheet';
import { EDGES, STATIONS } from './data/campusNetwork';
import type { Station } from './types/campus';
import { findBestCampusRoute } from './utils/dijkstra';

export function App() {
  const [fromId, setFromId] = useState<string>('main-gate');
  const [toId, setToId] = useState<string>('sv-block');
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [legendOpen, setLegendOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : false
  );

  const route = useMemo(
    () => findBestCampusRoute(fromId, toId, STATIONS, EDGES),
    [fromId, toId]
  );

  const handleSwap = () => {
    setFromId(toId);
    setToId(fromId);
    setSelectedStation(null);
  };

  const handleSelectStation = (station: Station) => {
    setSelectedStation((prev) => (prev?.id === station.id ? null : station));
  };

  return (
    <div className="relative h-dvh w-screen overflow-hidden bg-[#F4F6F9]">
      {/* Fullscreen Interactive Campus Metro Map */}
      <MetroMap
        fromId={fromId}
        toId={toId}
        route={route}
        selectedStationId={selectedStation?.id ?? null}
        onSelectStation={handleSelectStation}
      />

      {/* Top Overlay: Floating Google-Maps-style Route Bar & Line Legend */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[500] flex flex-col gap-2 p-3 sm:flex-row sm:items-start sm:justify-between sm:p-4">
        <RoutePlannerBar
          fromId={fromId}
          toId={toId}
          onChangeFrom={(id) => {
            setFromId(id);
            setSelectedStation(null);
          }}
          onChangeTo={(id) => {
            setToId(id);
            setSelectedStation(null);
          }}
          onSwap={handleSwap}
        />

        <div className="flex justify-end sm:mt-7">
          <LineLegend
            open={legendOpen}
            onToggle={() => setLegendOpen((v) => !v)}
          />
        </div>
      </div>

      {/* Bottom Overlay: Route Summary Sheet / Station Quick Card */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[500] flex justify-center sm:justify-start sm:p-4">
        <RouteSheet
          route={route}
          selectedStation={selectedStation}
          onCloseSelectedStation={() => setSelectedStation(null)}
          onSetFrom={(id) => setFromId(id)}
          onSetTo={(id) => setToId(id)}
        />
      </div>
    </div>
  );
}

export default App;
