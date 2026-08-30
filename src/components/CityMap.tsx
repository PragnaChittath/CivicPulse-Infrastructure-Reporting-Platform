import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Report, ReportCategory, HotspotCluster, IndiaSettlement, SettlementType } from '../types';
import {
  INDIA_BOUNDS,
  INDIA_DEFAULT_METRO_CENTER,
  INDIA_SETTLEMENTS,
  getAllStates,
  getSettlementsByState,
  isWithinIndia,
  clampToIndia,
} from '../utils/indiaGeo';

interface CityMapProps {
  reports: Report[];
  selectedReport?: Report | null;
  onSelectReport?: (report: Report) => void;
  interactivePinMode?: boolean;
  pinLocation?: { lat: number; lng: number } | null;
  onPinChange?: (loc: { lat: number; lng: number }) => void;
  showHeatmapCircles?: boolean;
  hotspots?: HotspotCluster[];
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
  showCitySelector?: boolean;
  nearbyReports?: Report[];
  highlightCategory?: ReportCategory;
  showProximityCircle?: boolean;
  proximityRadiusMeters?: number;
  onUpvoteReport?: (reportId: string) => void;
}

// Category color mappings
const CATEGORY_COLORS: Record<string, { bg: string; border: string; text: string; hex: string }> = {
  pothole: { bg: 'bg-amber-500', border: 'border-amber-400', text: 'text-amber-300', hex: '#f59e0b' },
  water_leak: { bg: 'bg-cyan-500', border: 'border-cyan-400', text: 'text-cyan-300', hex: '#06b6d4' },
  broken_light: { bg: 'bg-yellow-400', border: 'border-yellow-300', text: 'text-yellow-300', hex: '#eab308' },
  damaged_sidewalk: { bg: 'bg-purple-500', border: 'border-purple-400', text: 'text-purple-300', hex: '#a855f7' },
  overflowing_waste: { bg: 'bg-orange-500', border: 'border-orange-400', text: 'text-orange-300', hex: '#f97316' },
  traffic_signal: { bg: 'bg-rose-500', border: 'border-rose-400', text: 'text-rose-300', hex: '#f43f5e' },
  storm_drain: { bg: 'bg-teal-500', border: 'border-teal-400', text: 'text-teal-300', hex: '#14b8a6' },
  tree_hazard: { bg: 'bg-emerald-500', border: 'border-emerald-400', text: 'text-emerald-300', hex: '#10b981' },
  graffiti: { bg: 'bg-indigo-500', border: 'border-indigo-400', text: 'text-indigo-300', hex: '#6366f1' },
  other: { bg: 'bg-blue-500', border: 'border-blue-400', text: 'text-blue-300', hex: '#3b82f6' },
};

export const CityMap: React.FC<CityMapProps> = ({
  reports,
  selectedReport,
  onSelectReport,
  interactivePinMode = false,
  pinLocation,
  onPinChange,
  showHeatmapCircles = false,
  hotspots = [],
  center = INDIA_DEFAULT_METRO_CENTER,
  zoom = 13,
  heightClass = 'h-[480px]',
  showCitySelector = true,
  nearbyReports = [],
  highlightCategory,
  showProximityCircle = false,
  proximityRadiusMeters = 300,
  onUpvoteReport,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const pinMarkerRef = useRef<L.Marker | null>(null);
  const proximityCircleRef = useRef<L.Circle | null>(null);
  const heatLayerRef = useRef<L.LayerGroup | null>(null);
  const [selectedStateFilter, setSelectedStateFilter] = useState<string>('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<SettlementType | 'All'>('All');
  const [selectedSettlementId, setSelectedSettlementId] = useState<string>('ka-bengaluru');

  // Initialize Map with Strict India Bounds & Centering
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return;

    const initialLat = center[0] >= 6.5 && center[0] <= 37.6 ? center[0] : INDIA_DEFAULT_METRO_CENTER[0];
    const initialLng = center[1] >= 68.0 && center[1] <= 97.5 ? center[1] : INDIA_DEFAULT_METRO_CENTER[1];

    const mapCenter: L.LatLngTuple = [initialLat, initialLng];
    const map = L.map(mapContainerRef.current, {
      center: mapCenter,
      zoom: zoom,
      minZoom: 4.5,
      maxZoom: 18,
      maxBounds: INDIA_BOUNDS,
      maxBoundsViscosity: 1.0, // Hard bound preventing panning outside India
      zoomControl: false,
      attributionControl: false,
    });

    // Add CartoDB Tile Layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Zoom control at bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Layer groups
    markersLayerRef.current = L.layerGroup().addTo(map);
    heatLayerRef.current = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;

    // Handle pin placement click if in pin mode
    map.on('click', (e: L.LeafletMouseEvent) => {
      if (onPinChange) {
        const clamped = clampToIndia(e.latlng.lat, e.latlng.lng);
        onPinChange({ lat: clamped.lat, lng: clamped.lng });
      }
    });

    // Cleanup
    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update center when center prop changes
  useEffect(() => {
    if (mapInstanceRef.current && center) {
      const validLat = center[0] >= 6.5 && center[0] <= 37.6 ? center[0] : INDIA_DEFAULT_METRO_CENTER[0];
      const validLng = center[1] >= 68.0 && center[1] <= 97.5 ? center[1] : INDIA_DEFAULT_METRO_CENTER[1];
      const viewCenter: L.LatLngTuple = [validLat, validLng];
      mapInstanceRef.current.setView(viewCenter, zoom);
    }
  }, [center?.[0], center?.[1], zoom]);

  // Update Pin Marker & Proximity Circle (in report submission wizard)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (pinLocation) {
      const clamped = clampToIndia(pinLocation.lat, pinLocation.lng);

      // 1. Proximity Radius Circle
      if (showProximityCircle) {
        const radius = proximityRadiusMeters || 300;
        if (!proximityCircleRef.current) {
          proximityCircleRef.current = L.circle([clamped.lat, clamped.lng], {
            radius,
            color: '#2563eb',
            weight: 1.5,
            dashArray: '5, 5',
            fillColor: '#3b82f6',
            fillOpacity: 0.08,
          }).addTo(map);
        } else {
          proximityCircleRef.current.setLatLng([clamped.lat, clamped.lng]);
          proximityCircleRef.current.setRadius(radius);
        }
      } else if (proximityCircleRef.current) {
        proximityCircleRef.current.remove();
        proximityCircleRef.current = null;
      }

      // 2. Draggable Pin Marker
      if (!pinMarkerRef.current) {
        const pinIcon = L.divIcon({
          className: 'custom-pin-marker',
          html: `
            <div class="relative flex items-center justify-center">
              <div class="w-8 h-8 rounded-full bg-blue-600 border-2 border-white shadow-xl flex items-center justify-center text-white text-xs font-bold animate-bounce">
                📍
              </div>
              <div class="w-4 h-4 bg-blue-500/40 rounded-full absolute -bottom-1 animate-ping"></div>
            </div>
          `,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
        });

        pinMarkerRef.current = L.marker([clamped.lat, clamped.lng], {
          icon: pinIcon,
          draggable: true,
        }).addTo(map);

        pinMarkerRef.current.on('dragend', (e) => {
          const latlng = (e.target as L.Marker).getLatLng();
          if (onPinChange) {
            const clampedNew = clampToIndia(latlng.lat, latlng.lng);
            onPinChange({ lat: clampedNew.lat, lng: clampedNew.lng });
          }
        });
      } else {
        pinMarkerRef.current.setLatLng([clamped.lat, clamped.lng]);
      }
      map.panTo([clamped.lat, clamped.lng]);
    } else {
      if (pinMarkerRef.current) {
        pinMarkerRef.current.remove();
        pinMarkerRef.current = null;
      }
      if (proximityCircleRef.current) {
        proximityCircleRef.current.remove();
        proximityCircleRef.current = null;
      }
    }
  }, [pinLocation?.lat, pinLocation?.lng, showProximityCircle, proximityRadiusMeters]);

  // Render Report Markers (General mode & Interactive Pin Mode with Nearby Open Reports)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    // In interactive pin mode, only render nearby reports if explicitly passed
    const reportsToRender = interactivePinMode ? (nearbyReports || []) : reports;

    reportsToRender.forEach((report) => {
      // Ensure only valid India coordinates are plotted
      if (!isWithinIndia(report.location.lat, report.location.lng)) return;

      const isSameCategory = highlightCategory && report.category === highlightCategory;
      const color = CATEGORY_COLORS[report.category] || CATEGORY_COLORS.other;
      const isSelected = selectedReport?.id === report.id;
      const isBreached = report.sla?.isBreached;
      const isResolved = report.status === 'verified_closed';

      let markerHtml = '';

      if (interactivePinMode) {
        // High visibility badge in interactive duplicate check mode
        markerHtml = `
          <div class="relative group cursor-pointer">
            <div class="w-8 h-8 rounded-full shadow-xl flex items-center justify-center transition-transform transform hover:scale-125 ${
              isSameCategory
                ? 'bg-amber-500 border-2 border-white ring-4 ring-amber-400/50 animate-pulse'
                : 'bg-slate-700 border-2 border-white ring-2 ring-slate-400/40'
            }">
              <span class="text-[12px] font-black text-white">${isSameCategory ? '⚠️' : '📍'}</span>
            </div>
            ${
              isSameCategory
                ? '<span class="absolute -top-1.5 -right-1.5 px-1 py-0.2 rounded text-[8px] font-black bg-amber-400 text-amber-950 uppercase border border-white">MATCH</span>'
                : ''
            }
          </div>
        `;
      } else {
        // Standard dashboard incident marker
        markerHtml = `
          <div class="relative group cursor-pointer">
            <div class="w-7 h-7 rounded-full shadow-lg flex items-center justify-center transition-transform transform ${
              isSelected ? 'scale-125 ring-4 ring-white z-50' : 'hover:scale-110'
            } ${isResolved ? 'bg-emerald-600 border-2 border-white' : isBreached ? 'bg-red-600 border-2 border-white animate-pulse' : color.bg + ' border-2 border-white'}">
              <span class="text-[11px] font-black text-white">${report.severityScore}</span>
            </div>
            ${
              isBreached
                ? '<span class="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white animate-ping"></span>'
                : ''
            }
          </div>
        `;
      }

      const customIcon = L.divIcon({
        className: interactivePinMode ? 'nearby-duplicate-marker' : 'incident-marker',
        html: markerHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker([report.location.lat, report.location.lng], { icon: customIcon });

      // Popup Content
      const popupContent = document.createElement('div');
      popupContent.className = 'p-1 text-slate-800 text-xs w-60';
      popupContent.innerHTML = `
        <div class="flex items-center gap-1.5 mb-1">
          <span class="px-1.5 py-0.5 rounded text-[9px] font-bold ${
            isSameCategory
              ? 'bg-amber-100 text-amber-900 border border-amber-300'
              : 'bg-blue-100 text-blue-900 border border-blue-200'
          }">
            ${isSameCategory ? '⚠️ MATCHING CATEGORY' : 'OPEN TICKET NEARBY'}
          </span>
          <span class="text-[10px] text-slate-500">#${report.id}</span>
        </div>
        <div class="font-bold text-sm text-slate-900 leading-tight mb-1">${report.title}</div>
        <div class="text-[11px] text-slate-600 flex items-center gap-1 mb-2">
          <span>📍</span> ${report.location.address}
        </div>
        <div class="flex items-center justify-between text-[10px] mb-2 bg-slate-100 p-1.5 rounded">
          <span class="font-semibold text-slate-700 uppercase">${report.category.replace('_', ' ')}</span>
          <span class="font-bold text-slate-700">👍 ${report.upvotes || 1} Supporters</span>
        </div>
        <div class="flex items-center justify-between gap-1 pt-1 border-t border-slate-200">
          <span class="text-[10px] font-semibold text-slate-600">${report.status.replace('_', ' ').toUpperCase()}</span>
          ${
            onUpvoteReport
              ? `<button id="popup-upvote-${report.id}" class="px-2 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded text-[10px] font-bold cursor-pointer transition">👍 Upvote (+1)</button>`
              : `<span class="text-blue-600 font-semibold cursor-pointer" id="popup-btn-${report.id}">View Details →</span>`
          }
        </div>
      `;

      marker.bindPopup(popupContent);

      marker.on('popupopen', () => {
        const btn = document.getElementById(`popup-btn-${report.id}`);
        if (btn && onSelectReport) {
          btn.onclick = () => onSelectReport(report);
        }
        const upvoteBtn = document.getElementById(`popup-upvote-${report.id}`);
        if (upvoteBtn && onUpvoteReport) {
          upvoteBtn.onclick = (e) => {
            e.stopPropagation();
            onUpvoteReport(report.id);
          };
        }
      });

      marker.on('click', () => {
        if (onSelectReport) {
          onSelectReport(report);
        }
      });

      marker.addTo(markersLayer);
    });
  }, [reports, selectedReport?.id, interactivePinMode, nearbyReports, highlightCategory, onUpvoteReport]);

  // Render Heatmap / Hotspots Overlays
  useEffect(() => {
    const heatLayer = heatLayerRef.current;
    if (!heatLayer) return;

    heatLayer.clearLayers();

    if (showHeatmapCircles && hotspots.length > 0) {
      hotspots.forEach((hotspot) => {
        if (!isWithinIndia(hotspot.lat, hotspot.lng)) return;

        const circle = L.circle([hotspot.lat, hotspot.lng], {
          radius: hotspot.radiusMeters,
          color: hotspot.isChronic ? '#ef4444' : '#f59e0b',
          fillColor: hotspot.isChronic ? '#ef4444' : '#f59e0b',
          fillOpacity: 0.25,
          weight: 2,
          dashArray: hotspot.isChronic ? '6, 6' : undefined,
        });

        circle.bindTooltip(
          `<b>${hotspot.title}</b><br/>${hotspot.reportCount} Incidents • Severity ${hotspot.averageSeverity}/10<br/><span style="color:#ef4444">${hotspot.isChronic ? '🚨 Chronic Hotspot Flagged' : 'Active Cluster'}</span>`,
          { sticky: true }
        );

        circle.addTo(heatLayer);
      });
    }
  }, [showHeatmapCircles, hotspots]);

  const handleSelectSettlement = (settlement: IndiaSettlement) => {
    setSelectedSettlementId(settlement.id);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([settlement.lat, settlement.lng], settlement.zoom, { animate: true });
    }
  };

  // Filtered settlements based on state and settlement type
  const availableSettlements = selectedStateFilter
    ? getSettlementsByState(selectedStateFilter, selectedTypeFilter)
    : selectedTypeFilter === 'All'
    ? INDIA_SETTLEMENTS
    : INDIA_SETTLEMENTS.filter((s) => s.type === selectedTypeFilter);

  return (
    <div className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-slate-800 shadow-xl`}>
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Top Bar: India Geofence Badge & Settlement Jump Selector */}
      {showCitySelector && (
        <div className="absolute top-3 right-3 z-[1000] flex items-center gap-1.5 flex-wrap max-w-full justify-end">
          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 text-white px-2.5 py-1.5 rounded-lg text-xs shadow-md flex items-center gap-1.5">
            <span className="text-sm">🇮🇳</span>
            <span className="font-bold text-slate-200 text-[11px] hidden sm:inline">India Geo-Jurisdiction</span>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 p-1 rounded-lg shadow-md flex items-center gap-1 flex-wrap sm:flex-nowrap">
            {/* State filter */}
            <select
              aria-label="Filter jurisdiction by State or UT"
              value={selectedStateFilter}
              onChange={(e) => {
                const stateName = e.target.value;
                setSelectedStateFilter(stateName);
                const list = stateName
                  ? getSettlementsByState(stateName, selectedTypeFilter)
                  : INDIA_SETTLEMENTS;
                if (list.length > 0) {
                  handleSelectSettlement(list[0]);
                }
              }}
              className="bg-slate-800 text-slate-200 text-[11px] font-semibold rounded px-2 py-1 border border-slate-700 focus:outline-none focus:border-blue-500 max-w-[120px] sm:max-w-[150px] truncate"
            >
              <option value="">All States / UTs (36)</option>
              {getAllStates().map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            {/* Type filter */}
            <select
              aria-label="Filter by City, Town, or Village"
              value={selectedTypeFilter}
              onChange={(e) => {
                const newType = e.target.value as SettlementType | 'All';
                setSelectedTypeFilter(newType);
                const list = selectedStateFilter
                  ? getSettlementsByState(selectedStateFilter, newType)
                  : newType === 'All'
                  ? INDIA_SETTLEMENTS
                  : INDIA_SETTLEMENTS.filter((s) => s.type === newType);
                if (list.length > 0) {
                  handleSelectSettlement(list[0]);
                }
              }}
              className="bg-slate-800 text-slate-200 text-[11px] font-semibold rounded px-1.5 py-1 border border-slate-700 focus:outline-none focus:border-blue-500 max-w-[90px] truncate"
            >
              <option value="All">All Types</option>
              <option value="City">🏢 Cities</option>
              <option value="Town">🏛️ Towns</option>
              <option value="Village">🌳 Villages</option>
            </select>

            {/* Settlement Jump */}
            <select
              aria-label="Jump to Indian City, Town, or Village"
              value={selectedSettlementId}
              onChange={(e) => {
                const target = INDIA_SETTLEMENTS.find((c) => c.id === e.target.value);
                if (target) handleSelectSettlement(target);
              }}
              className="bg-slate-800 text-slate-200 text-[11px] font-semibold rounded px-2 py-1 border border-slate-700 focus:outline-none focus:border-blue-500 max-w-[130px] sm:max-w-[160px] truncate"
            >
              {availableSettlements.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.type === 'City' ? '🏢 ' : s.type === 'Town' ? '🏛️ ' : '🌳 '}
                  {s.name} ({s.state})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Map Interactive Overlay Notice */}
      {interactivePinMode && (
        <div className="absolute top-3 left-3 z-[1000] bg-slate-900/90 backdrop-blur-md border border-blue-500/40 text-white px-3.5 py-2 rounded-xl text-xs shadow-lg flex items-center gap-2 max-w-[280px] sm:max-w-md">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping shrink-0"></span>
          <span className="text-[11px] leading-tight">Drag pin or click map to set location within India municipal limits</span>
        </div>
      )}

      {/* Map Legend */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-slate-900/90 backdrop-blur-md border border-slate-800 text-slate-300 p-2.5 rounded-xl text-[11px] shadow-lg hidden sm:block">
        <div className="font-semibold text-white mb-1.5 flex items-center justify-between gap-4">
          <span>Incident Map Legend</span>
          <span className="text-[9px] text-slate-400">Score 1-10</span>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>Pothole / Road</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500"></span>
            <span>Water / Sewer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
            <span>Streetlight</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span>
            <span>Sidewalk / Footpath</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
            <span>Solid Waste / Sanitation</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span>Traffic Signal</span>
          </div>
        </div>
      </div>
    </div>
  );
};
