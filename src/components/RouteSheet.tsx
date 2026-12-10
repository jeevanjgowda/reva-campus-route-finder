import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Footprints,
  Repeat,
  X,
} from 'lucide-react';
import { METRO_LINES } from '../data/campusNetwork';
import type { RouteResult, Station } from '../types/campus';

interface RouteSheetProps {
  route: RouteResult | null;
  selectedStation: Station | null;
  onCloseSelectedStation: () => void;
  onSetFrom: (id: string) => void;
  onSetTo: (id: string) => void;
}

export const RouteSheet: React.FC<RouteSheetProps> = ({
  route,
  selectedStation,
  onCloseSelectedStation,
  onSetFrom,
  onSetTo,
}) => {
  const [expanded, setExpanded] = useState(false);

  // If user tapped a station directly on the map, show a quick Google Maps-like place card
  if (selectedStation) {
    return (
      <div className="pointer-events-auto w-full sm:w-[390px] rounded-t-3xl sm:rounded-2xl bg-white/95 p-4 shadow-2xl ring-1 ring-slate-200/90 backdrop-blur-md">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              {selectedStation.lines.map((lineId) => (
                <span
                  key={lineId}
                  className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                  style={{ backgroundColor: METRO_LINES[lineId].color }}
                >
                  {METRO_LINES[lineId].shortName}
                </span>
              ))}
              {selectedStation.lines.length > 1 && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                  Interchange
                </span>
              )}
            </div>
            <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
              {selectedStation.name}
            </h3>
            <p className="text-xs text-slate-500">{selectedStation.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onCloseSelectedStation}
            aria-label="Close spot details"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {selectedStation.highlights && selectedStation.highlights.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {selectedStation.highlights.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onSetFrom(selectedStation.id);
              onCloseSelectedStation();
            }}
            className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 active:scale-[0.98]"
          >
            Start Here (From)
          </button>
          <button
            type="button"
            onClick={() => {
              onSetTo(selectedStation.id);
              onCloseSelectedStation();
            }}
            className="rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-[0.98]"
          >
            Walk Here (To)
          </button>
        </div>
      </div>
    );
  }

  if (!route) return null;

  // Handle Same From & To
  if (route.status === 'same-station') {
    return (
      <div className="pointer-events-auto w-full sm:w-[390px] rounded-t-3xl sm:rounded-2xl bg-white/95 p-4 shadow-2xl ring-1 ring-slate-200/90 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-slate-900">
              You&apos;re already at {route.from.shortName}
            </div>
            <p className="text-xs text-slate-500">
              0 min walk • Pick a different destination to get directions.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Handle No Route Found
  if (route.status === 'no-route') {
    return (
      <div className="pointer-events-auto w-full sm:w-[390px] rounded-t-3xl sm:rounded-2xl bg-white/95 p-4 shadow-2xl ring-1 ring-slate-200/90 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <AlertCircle className="h-5 w-5" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-slate-900">
              No campus route found
            </div>
            <p className="text-xs text-slate-500">
              Could not find a connected walking path between these spots.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const totalStops = route.steps
    .filter((s) => s.type === 'ride')
    .reduce((acc, s) => acc + s.stopsCount, 0);

  return (
    <div className="pointer-events-auto w-full sm:w-[390px] rounded-t-3xl sm:rounded-2xl bg-white/95 shadow-2xl ring-1 ring-slate-200/90 backdrop-blur-md overflow-hidden">
      {/* Mobile drag/expand handle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full flex-col items-center px-4 pt-2.5 pb-3 text-left transition hover:bg-slate-50/70"
      >
        <span className="mb-2 h-1 w-10 rounded-full bg-slate-300 sm:hidden" />

        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-sm">
              <Footprints className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-xl font-extrabold text-slate-900">
                  {route.totalMinutes} min
                </span>
                <span className="text-xs font-medium text-slate-500">
                  ({route.totalDistanceMeters} m)
                </span>
                <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Best path
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                <span>
                  {totalStops} {totalStops === 1 ? 'stop' : 'stops'}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Repeat className="h-3 w-3" />
                  {route.lineChanges === 0
                    ? 'Direct (0 changes)'
                    : `${route.lineChanges} line ${
                        route.lineChanges === 1 ? 'change' : 'changes'
                      }`}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
            <span>{expanded ? 'Hide' : 'Steps'}</span>
            {expanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </div>
        </div>
      </button>

      {/* Expandable Turn-by-Turn Campus Metro Directions */}
      {expanded && (
        <div className="max-h-60 sm:max-h-72 overflow-y-auto border-t border-slate-100 px-4 py-3 space-y-3 thin-scrollbar">
          {route.steps.map((step, idx) => {
            const line = METRO_LINES[step.line];
            if (step.type === 'transfer') {
              return (
                <div
                  key={`step-${idx}`}
                  className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700"
                >
                  <Repeat className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>
                    Change at{' '}
                    <strong className="font-semibold text-slate-900">
                      {step.fromStation.shortName}
                    </strong>{' '}
                    to{' '}
                    <span
                      className="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: line.color }}
                    >
                      {line.name}
                    </span>
                  </span>
                </div>
              );
            }

            return (
              <div key={`step-${idx}`} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span
                    className="h-3.5 w-3.5 rounded-full border-2 border-white shadow-sm ring-2"
                    style={{
                      backgroundColor: line.color,
                      ['--tw-ring-color' as string]: line.color,
                    }}
                  />
                  <span
                    className="my-1 w-1 flex-1 rounded-full"
                    style={{ backgroundColor: line.color }}
                  />
                  <span
                    className="h-3 w-3 rounded-full border-2 border-white ring-2"
                    style={{
                      backgroundColor: '#FFFFFF',
                      ['--tw-ring-color' as string]: line.color,
                    }}
                  />
                </div>

                <div className="flex-1 pb-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">
                      {step.fromStation.shortName}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: line.color }}
                    >
                      {line.name}
                    </span>
                  </div>

                  <div className="my-1 text-xs text-slate-500">
                    Walk {step.minutes} min • {step.distanceMeters} m ({step.stopsCount}{' '}
                    {step.stopsCount === 1 ? 'segment' : 'segments'})
                    {step.stations.length > 2 && (
                      <span className="block text-[11px] text-slate-400">
                        via{' '}
                        {step.stations
                          .slice(1, -1)
                          .map((s) => s.shortName)
                          .join(' → ')}
                      </span>
                    )}
                  </div>

                  <div className="text-sm font-semibold text-slate-900">
                    {step.toStation.shortName}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
