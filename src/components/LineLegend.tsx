import React from 'react';
import { Layers, X } from 'lucide-react';
import { LINE_ORDER, METRO_LINES } from '../data/campusNetwork';

interface LineLegendProps {
  open: boolean;
  onToggle: () => void;
}

export const LineLegend: React.FC<LineLegendProps> = ({ open, onToggle }) => {
  return (
    <div className="pointer-events-auto">
      {!open ? (
        <button
          type="button"
          onClick={onToggle}
          className="flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-md ring-1 ring-slate-200/80 backdrop-blur-md transition hover:bg-slate-50 active:scale-95"
        >
          <Layers className="h-3.5 w-3.5 text-blue-600" />
          <span>Lines</span>
          <span className="flex items-center gap-1">
            {LINE_ORDER.map((id) => (
              <span
                key={id}
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: METRO_LINES[id].color }}
              />
            ))}
          </span>
        </button>
      ) : (
        <div className="w-64 sm:w-72 rounded-2xl bg-white/95 p-3.5 shadow-xl ring-1 ring-slate-200/90 backdrop-blur-md">
          <div className="mb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-blue-600" />
              <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-700">
                Campus Metro Lines
              </span>
            </div>
            <button
              type="button"
              onClick={onToggle}
              aria-label="Close legend"
              className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2">
            {LINE_ORDER.map((id) => {
              const line = METRO_LINES[id];
              return (
                <div key={id} className="flex items-start gap-2.5">
                  <span
                    className="mt-1 h-2.5 w-6 shrink-0 rounded-full"
                    style={{ backgroundColor: line.color }}
                  />
                  <div className="min-w-0 leading-tight">
                    <div className="text-xs font-semibold text-slate-800">
                      {line.name}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {line.corridor}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-blue-600 bg-white" />
              Station
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-3.5 w-3.5 rounded-full border-[2.5px] border-slate-700 bg-white" />
              Interchange
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
