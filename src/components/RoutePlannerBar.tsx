import React, { useMemo, useState } from 'react';
import { ArrowUpDown, ChevronDown, MapPin, Search, X } from 'lucide-react';
import { METRO_LINES, POPULAR_SPOTS, STATIONS } from '../data/campusNetwork';
import type { Station } from '../types/campus';

interface RoutePlannerBarProps {
  fromId: string;
  toId: string;
  onChangeFrom: (id: string) => void;
  onChangeTo: (id: string) => void;
  onSwap: () => void;
}

export const RoutePlannerBar: React.FC<RoutePlannerBarProps> = ({
  fromId,
  toId,
  onChangeFrom,
  onChangeTo,
  onSwap,
}) => {
  const [pickingFor, setPickingFor] = useState<'from' | 'to' | null>(null);
  const [query, setQuery] = useState('');

  const stationMap = useMemo(
    () => new Map<string, Station>(STATIONS.map((s) => [s.id, s])),
    []
  );

  const fromStation = stationMap.get(fromId);
  const toStation = stationMap.get(toId);

  const filteredStations = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIONS;
    return STATIONS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.highlights?.some((h) => h.toLowerCase().includes(q))
    );
  }, [query]);

  const handlePickStation = (id: string) => {
    if (pickingFor === 'from') {
      onChangeFrom(id);
    } else if (pickingFor === 'to') {
      onChangeTo(id);
    }
    setPickingFor(null);
    setQuery('');
  };

  return (
    <div className="pointer-events-auto relative w-full sm:w-[390px]">
      {/* Main Google-Maps-style Floating Search & Route Card */}
      <div className="rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-slate-200/90 backdrop-blur-md">
        <div className="mb-2 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <img
              src="/logo.jpg"
              alt="RevaVerse Logo"
              className="h-7 w-7 rounded-lg object-cover shadow-sm ring-1 ring-slate-200"
            />
            <span className="font-display text-sm font-bold tracking-tight text-slate-900">
              RevaVerse
            </span>
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
              REVA Campus
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-400">
            On-Campus Only
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Route connector dots */}
          <div className="flex flex-col items-center justify-center gap-1 pl-1">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-white" />
            <span className="h-5 w-0.5 rounded-full bg-slate-300" />
            <MapPin className="h-3.5 w-3.5 text-red-500" />
          </div>

          {/* From & To Buttons */}
          <div className="flex flex-1 flex-col gap-1.5 min-w-0">
            <button
              type="button"
              onClick={() => {
                setPickingFor(pickingFor === 'from' ? null : 'from');
                setQuery('');
              }}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition ${
                pickingFor === 'from'
                  ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-100'
                  : 'border-slate-200 bg-slate-50/80 hover:bg-slate-100/80'
              }`}
            >
              <span className="truncate font-medium text-slate-800">
                <span className="mr-1.5 text-xs font-normal text-slate-400">From</span>
                {fromStation?.shortName ?? 'Select start'}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => {
                setPickingFor(pickingFor === 'to' ? null : 'to');
                setQuery('');
              }}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition ${
                pickingFor === 'to'
                  ? 'border-blue-500 bg-blue-50/60 ring-2 ring-blue-100'
                  : 'border-slate-200 bg-slate-50/80 hover:bg-slate-100/80'
              }`}
            >
              <span className="truncate font-medium text-slate-800">
                <span className="mr-1.5 text-xs font-normal text-slate-400">To</span>
                {toStation?.shortName ?? 'Select destination'}
              </span>
              <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          </div>

          {/* Swap Button */}
          <button
            type="button"
            onClick={onSwap}
            aria-label="Swap start and destination"
            title="Swap From and To"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 active:scale-95"
          >
            <ArrowUpDown className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Destination Chips (Google Maps style) */}
        <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 thin-scrollbar">
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-slate-400 pr-0.5">
            Spots:
          </span>
          {POPULAR_SPOTS.map((spot) => {
            const active = toId === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => {
                  onChangeTo(spot.id);
                  setPickingFor(null);
                }}
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {spot.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Searchable Dropdown Picker */}
      {pickingFor && (
        <div className="mt-2 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2.5">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                pickingFor === 'from'
                  ? 'Search starting block or gate...'
                  : 'Search destination (e.g. Rangasthala, Library)...'
              }
              className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setPickingFor(null)}
              aria-label="Close station picker"
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 thin-scrollbar">
            {filteredStations.length === 0 ? (
              <div className="px-4 py-6 text-center text-xs text-slate-500">
                No campus spot matches &ldquo;{query}&rdquo;
              </div>
            ) : (
              filteredStations.map((st) => {
                const isSelected =
                  (pickingFor === 'from' && st.id === fromId) ||
                  (pickingFor === 'to' && st.id === toId);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handlePickStation(st.id)}
                    className={`flex w-full items-center justify-between px-3.5 py-2.5 text-left transition hover:bg-blue-50/60 ${
                      isSelected ? 'bg-blue-50/80' : ''
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="truncate text-sm font-semibold text-slate-800">
                        {st.name}
                      </div>
                      <div className="truncate text-xs text-slate-500">
                        {st.subtitle}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {st.lines.map((lineId) => (
                        <span
                          key={lineId}
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: METRO_LINES[lineId].color }}
                          title={METRO_LINES[lineId].name}
                        />
                      ))}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
