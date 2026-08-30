import React, { useState, useEffect } from 'react';
import {
  Flame,
  AlertTriangle,
  MapPin,
  TrendingUp,
  ShieldAlert,
  Building2,
  Calendar,
  Layers,
  Sparkles,
  BarChart3,
} from 'lucide-react';
import { CityMap } from './CityMap';
import { Report, HotspotCluster, DepartmentKPI } from '../types';
import { INDIA_DEFAULT_METRO_CENTER } from '../utils/indiaGeo';

interface HeatmapViewProps {
  reports: Report[];
  onSelectReport: (report: Report) => void;
}

export const HeatmapView: React.FC<HeatmapViewProps> = ({ reports, onSelectReport }) => {
  const [hotspots, setHotspots] = useState<HotspotCluster[]>([]);
  const [kpis, setKpis] = useState<DepartmentKPI[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotCluster | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setIsLoading(true);
      try {
        const [heatRes, kpiRes] = await Promise.all([
          fetch('/api/analytics/heatmap').then((r) => r.json()),
          fetch('/api/analytics/kpis').then((r) => r.json()),
        ]);

        if (heatRes && heatRes.hotspots) {
          setHotspots(heatRes.hotspots);
          if (heatRes.hotspots.length > 0) {
            setSelectedHotspot(heatRes.hotspots[0]);
          }
        }
        if (kpiRes && kpiRes.departmentKPIs) {
          setKpis(kpiRes.departmentKPIs);
        }
      } catch (err) {
        console.error('Error loading heatmap analytics:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const filteredHotspots = hotspots.filter((h) => {
    if (selectedCategory !== 'all' && h.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-[#1E293B] text-white border border-slate-700 rounded-xl p-6 shadow-md relative overflow-hidden">
        <div className="flex items-center justify-between flex-wrap gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-red-500/20 text-red-300 border border-red-500/30 flex items-center gap-1">
                <Flame className="w-3 h-3 text-red-400" />
                Spatial Intelligence & Chronic Hotspot Clusters
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
              Recurring Infrastructure Defect Analysis
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Identify recurring failure patterns, chronic arterial damage zones, and infrastructure assets nearing end-of-life before catastrophic breakdown.
            </p>
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-xs text-white focus:outline-none"
          >
            <option value="all">All Infrastructure Categories</option>
            <option value="pothole">Potholes & Asphalt Failure</option>
            <option value="water_leak">Water Main & Hydrant Pressure</option>
            <option value="broken_light">Streetlight Corridors</option>
            <option value="damaged_sidewalk">Sidewalk Tree Displacement</option>
          </select>
        </div>
      </div>

      {/* Main Map + Hotspot Cluster List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Heatmap Column */}
        <div className="lg:col-span-8 space-y-4">
          <CityMap
            reports={reports}
            showHeatmapCircles={true}
            hotspots={filteredHotspots}
            heightClass="h-[550px]"
            center={
              selectedHotspot
                ? [selectedHotspot.lat, selectedHotspot.lng]
                : INDIA_DEFAULT_METRO_CENTER
            }
            zoom={13}
          />
        </div>

        {/* Hotspot Cluster Feed */}
        <div className="lg:col-span-4 space-y-3.5 max-h-[550px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between text-xs font-bold text-gray-700 mb-1">
            <span>Flagged Hotspot Clusters</span>
            <span className="text-[11px] text-gray-500 font-mono">
              {filteredHotspots.length} Clusters
            </span>
          </div>

          {filteredHotspots.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-xs">
              <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-2.5">
                <Flame className="w-5 h-5 text-slate-400" />
              </div>
              <h4 className="text-xs font-bold text-gray-800">No Hotspot Clusters Active</h4>
              <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                As citizens lodge and verify localized civic defects across Indian municipalities, spatial cluster intelligence will automatically aggregate incident density here.
              </p>
            </div>
          ) : (
            filteredHotspots.map((hotspot) => {
              const isSelected = selectedHotspot?.id === hotspot.id;

              return (
                <div
                  key={hotspot.id}
                  onClick={() => setSelectedHotspot(hotspot)}
                  className={`bg-white border rounded-xl p-4 cursor-pointer transition shadow-xs ${
                    isSelected
                      ? 'border-red-500 ring-2 ring-red-500/20 bg-red-50/30'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          hotspot.isChronic ? 'bg-red-500 animate-ping' : 'bg-amber-400'
                        }`}
                      ></span>
                      <h4 className="text-xs font-bold text-gray-900">{hotspot.title}</h4>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                      {hotspot.reportCount} Reports
                    </span>
                  </div>

                  <p className="text-[11px] text-gray-600 mt-2 leading-relaxed">
                    {hotspot.suggestedIntervention}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-gray-500 mt-3 pt-2.5 border-t border-gray-100">
                    <span className="flex items-center gap-1 text-gray-500">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      {hotspot.neighborhood}
                    </span>
                    <span className="text-orange-600 font-semibold">
                      Avg Severity: {hotspot.averageSeverity}/10
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Department SLA & Resilience Benchmarks */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4 shadow-sm text-gray-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold text-gray-900">
              Municipal Department SLA Compliance & Resolution Benchmarks
            </h3>
          </div>
          <span className="text-xs text-gray-500 font-mono">Real-time Metrics</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, i) => (
            <div
              key={i}
              className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3 shadow-xs"
            >
              <div className="text-xs font-bold text-gray-900 line-clamp-1">
                {kpi.department}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-xs">
                  <span className="text-[10px] text-gray-500 block font-semibold">
                    SLA Compliance
                  </span>
                  <span className="text-sm font-bold text-green-600">
                    {kpi.slaComplianceRate}%
                  </span>
                </div>
                <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-xs">
                  <span className="text-[10px] text-gray-500 block font-semibold">
                    Avg Turnaround
                  </span>
                  <span className="text-sm font-bold text-blue-600">
                    {kpi.avgResolutionHours}h
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                <span>Active Workload:</span>
                <span className="font-bold text-gray-800">{kpi.activeTickets} Tickets</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
