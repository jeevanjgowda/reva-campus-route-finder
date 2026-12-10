import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import {
  CAMPUS_BOUNDS,
  CAMPUS_CENTER,
  EDGES,
  METRO_LINES,
  STATIONS,
} from '../data/campusNetwork';
import type { RouteResult, Station } from '../types/campus';

interface MetroMapProps {
  fromId: string;
  toId: string;
  route: RouteResult | null;
  selectedStationId: string | null;
  onSelectStation: (station: Station) => void;
}

export const MetroMap: React.FC<MetroMapProps> = ({
  fromId,
  toId,
  route,
  selectedStationId,
  onSelectStation,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelectStation);
  onSelectRef.current = onSelectStation;

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: CAMPUS_CENTER,
      zoom: 17,
      minZoom: 15,
      maxZoom: 20,
      zoomControl: false,
      attributionControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 20,
    }).addTo(map);

    map.attributionControl.setPosition('topright');

    const layerGroup = L.layerGroup().addTo(map);
    mapRef.current = map;
    layersRef.current = layerGroup;

    // Fit campus bounds cleanly
    map.fitBounds(CAMPUS_BOUNDS, { padding: [48, 48] });

    return () => {
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
    };
  }, []);

  // Re-render walkway polylines and station markers when route or selection changes
  useEffect(() => {
    const layerGroup = layersRef.current;
    if (!layerGroup) return;
    layerGroup.clearLayers();

    const hasActiveRoute = route !== null && route.status === 'found';
    const activeEdgeSet = new Set(route?.activeEdgeIds ?? []);
    const activeStationSet = new Set(route?.activeStationIds ?? []);
    const transferStationSet = new Set(route?.transferStationIds ?? []);

    // 1. Draw inactive / background walkway lines
    for (const edge of EDGES) {
      if (hasActiveRoute && activeEdgeSet.has(edge.id)) continue;
      L.polyline(edge.points, {
        color: METRO_LINES[edge.line].color,
        weight: hasActiveRoute ? 5 : 6,
        opacity: hasActiveRoute ? 0.28 : 0.88,
        lineCap: 'round',
        lineJoin: 'round',
      }).addTo(layerGroup);
    }

    // 2. Draw active route walkway lines with white casing
    if (hasActiveRoute) {
      for (const edge of EDGES) {
        if (!activeEdgeSet.has(edge.id)) continue;
        // White outer casing
        L.polyline(edge.points, {
          color: '#FFFFFF',
          weight: 11,
          opacity: 0.95,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(layerGroup);

        // Coloured active path
        L.polyline(edge.points, {
          color: METRO_LINES[edge.line].color,
          weight: 6.5,
          opacity: 1,
          lineCap: 'round',
          lineJoin: 'round',
        }).addTo(layerGroup);
      }
    }

    // 3. Draw station markers
    for (const station of STATIONS) {
      const isInterchange = station.lines.length > 1;
      const isFrom = station.id === fromId;
      const isTo = station.id === toId;
      const isSelected = station.id === selectedStationId;
      const isOnRoute = activeStationSet.has(station.id);
      const isTransfer = transferStationSet.has(station.id);
      const dimmed = hasActiveRoute && !isOnRoute && !isFrom && !isTo;
      const primaryColor = METRO_LINES[station.lines[0]].color;

      // Halo for From / To / Selected
      if (isFrom || isTo || isSelected) {
        L.circleMarker([station.lat, station.lng], {
          radius: isInterchange ? 15 : 13,
          color: 'transparent',
          fillColor: isTo ? '#EA4335' : isFrom ? '#1A73E8' : '#0F172A',
          fillOpacity: 0.22,
          interactive: false,
        }).addTo(layerGroup);
      }

      const marker = L.circleMarker([station.lat, station.lng], {
        radius: isInterchange ? 8.5 : 6.5,
        color: isTo
          ? '#EA4335'
          : isFrom
            ? '#1A73E8'
            : isInterchange
              ? isTransfer
                ? '#202124'
                : '#3C4043'
              : primaryColor,
        weight: isInterchange ? 3.5 : 3,
        fillColor: '#FFFFFF',
        fillOpacity: dimmed ? 0.5 : 1,
        opacity: dimmed ? 0.4 : 1,
      });

      marker.bindTooltip(station.shortName, {
        permanent: !dimmed && (isFrom || isTo || isInterchange || isOnRoute),
        direction: 'top',
        offset: [0, -8],
        className: 'revaverse-tooltip',
      });

      marker.on('click', () => {
        onSelectRef.current(station);
      });

      marker.addTo(layerGroup);
    }
  }, [fromId, toId, route, selectedStationId]);

  const handleZoomIn = () => {
    mapRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut();
  };

  const handleReset = () => {
    mapRef.current?.fitBounds(CAMPUS_BOUNDS, { padding: [48, 48] });
  };

  return (
    <div className="relative h-full w-full">
      <div ref={mapContainerRef} className="h-full w-full z-0" />

      {/* Google Maps-style Zoom & Reset Controls */}
      <div className="absolute right-3.5 bottom-44 sm:bottom-8 z-[400] flex flex-col gap-2">
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white/95 shadow-lg ring-1 ring-slate-200/80 backdrop-blur-md">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            className="flex h-11 w-11 items-center justify-center text-slate-700 transition hover:bg-slate-100 active:bg-slate-200 border-b border-slate-100"
          >
            <Plus className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            className="flex h-11 w-11 items-center justify-center text-slate-700 transition hover:bg-slate-100 active:bg-slate-200"
          >
            <Minus className="h-5 w-5" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset map view"
          title="Center on REVA University"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-blue-600 shadow-lg ring-1 ring-slate-200/80 backdrop-blur-md transition hover:bg-blue-50 active:bg-blue-100"
        >
          <LocateFixed className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
