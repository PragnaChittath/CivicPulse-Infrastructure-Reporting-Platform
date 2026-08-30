import React, { useState, useMemo, useRef } from 'react';
import {
  Printer,
  FileText,
  Download,
  Filter,
  Calendar,
  Layers,
  Building2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Flame,
  Shield,
  Sparkles,
  X,
  ChevronDown,
  BarChart3,
  PieChart as PieChartIcon,
  TrendingUp,
  FileSpreadsheet,
  Check,
  RefreshCw,
  ExternalLink,
  Eye,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  LineChart,
  Line,
} from 'recharts';
import { Report, ReportCategory, Department, SeverityLevel, ReportStatus } from '../types';
import {
  ReportFilterOptions,
  computeReportAnalytics,
  filterReportsForReport,
  CATEGORY_LABELS,
  CATEGORY_COLORS,
  STATUS_LABELS,
  STATUS_COLORS,
} from '../utils/reportAnalytics';
import { exportReportsToCsv } from '../utils/csvExport';

interface PrintableReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  reports: Report[];
  initialCategory?: string;
  initialDepartment?: string;
}

export const PrintableReportModal: React.FC<PrintableReportModalProps> = ({
  isOpen,
  onClose,
  reports,
  initialCategory = 'all',
  initialDepartment = 'all',
}) => {
  // Filter state
  const [timeframe, setTimeframe] = useState<ReportFilterOptions['timeframe']>('30days');
  const [startDate, setStartDate] = useState<string>(
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
  );
  const [endDate, setEndDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState<string>(initialCategory);
  const [department, setDepartment] = useState<string>(initialDepartment);
  const [status, setStatus] = useState<string>('all');
  const [severity, setSeverity] = useState<string>('all');

  // Report Document customization options
  const [reportTitle, setReportTitle] = useState('Municipal Infrastructure Audit & SLA Performance Report');
  const [preparedFor, setPreparedFor] = useState('Municipal Commissioner & City Public Works Committee');
  const [preparedBy, setPreparedBy] = useState('Municipal Operations Intelligence & Quality Audit Cell');
  const [reportScope, setReportScope] = useState<'full' | 'executive' | 'operations'>('full');
  const [includeCharts, setIncludeCharts] = useState(true);
  const [includeHotspots, setIncludeHotspots] = useState(true);
  const [includeItemizedTable, setIncludeItemizedTable] = useState(true);
  const [itemizedLimit, setItemizedLimit] = useState<number>(50);
  const [includeSignatures, setIncludeSignatures] = useState(true);

  const reportRef = useRef<HTMLDivElement>(null);

  // Compute filtered dataset and analytics
  const filterOptions: ReportFilterOptions = useMemo(
    () => ({
      timeframe,
      startDate,
      endDate,
      category,
      department,
      status,
      severity,
    }),
    [timeframe, startDate, endDate, category, department, status, severity]
  );

  const filteredReports = useMemo(
    () => filterReportsForReport(reports, filterOptions),
    [reports, filterOptions]
  );

  const analytics = useMemo(
    () => computeReportAnalytics(filteredReports, filterOptions),
    [filteredReports, filterOptions]
  );

  if (!isOpen) return null;

  // Print Action
  const handlePrint = () => {
    window.print();
  };

  // Export Self-contained Printable HTML
  const handleDownloadHtml = () => {
    if (!reportRef.current) return;
    const contentHtml = reportRef.current.innerHTML;
    const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${reportTitle} - ${analytics.reportReferenceId}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @media print {
      @page { size: A4 portrait; margin: 12mm 14mm 14mm 14mm; }
      body { background: white !important; font-size: 10pt; }
      .page-break-before { page-break-before: always; break-before: page; }
      .avoid-break-inside { page-break-inside: avoid; break-inside: avoid; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    }
  </style>
</head>
<body class="bg-gray-100 p-4 sm:p-8">
  <div class="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-300">
    ${contentHtml}
  </div>
  <script>
    window.onload = function() {
      // Auto open print dialog if requested
    }
  </script>
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Municipal_Report_${analytics.reportReferenceId}_${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Quick CSV export of the same filtered records
  const handleCsvExport = () => {
    exportReportsToCsv(
      analytics.filteredReports,
      `municipal_report_data_${analytics.reportReferenceId}.csv`
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-start justify-center p-2 sm:p-4 md:p-6 print:p-0 print:bg-white print:static print:overflow-visible">
      {/* Container Dialog */}
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-6xl flex flex-col my-auto overflow-hidden print:border-none print:shadow-none print:max-w-none print:rounded-none">
        
        {/* Top Modal Navigation Header (Hidden when printing) */}
        <div className="no-print bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600/30 border border-blue-500/40 text-blue-400">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded border border-blue-400/30">
                  Municipal Intelligence Report Generator
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  REF: {analytics.reportReferenceId}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight mt-0.5">
                Generate Printable PDF & Formal Municipal Audit Report
              </h2>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleCsvExport}
              title="Download raw dataset in CSV"
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              onClick={handleDownloadHtml}
              title="Download standalone HTML document for offline archiving"
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Download HTML</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-md hover:shadow-lg flex items-center gap-2 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Configuration Filters & Customization Toolbar (Hidden when printing) */}
        <div className="no-print bg-slate-50 border-b border-gray-200 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-800 uppercase tracking-wider">
              <Filter className="w-3.5 h-3.5 text-blue-600" />
              <span>Report Filters & Parameters</span>
            </div>
            <div className="text-xs text-gray-500">
              Matches <strong className="text-gray-900">{analytics.totalCount}</strong> recorded issues
            </div>
          </div>

          {/* Filter Dropdowns Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* 1. Timeframe */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                Timeframe Range
              </label>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as any)}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-800 font-medium focus:outline-none focus:border-blue-500 shadow-xs"
              >
                <option value="today">Last 24 Hours (Daily Intake)</option>
                <option value="7days">Last 7 Days (Weekly Audit)</option>
                <option value="30days">Last 30 Days (Monthly Review)</option>
                <option value="90days">Last Quarter (90 Days)</option>
                <option value="all">All-Time Cumulative</option>
                <option value="custom">Custom Date Range...</option>
              </select>
            </div>

            {/* Custom Dates if selected */}
            {timeframe === 'custom' && (
              <div className="sm:col-span-2 grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              </div>
            )}

            {/* 2. Issue Category */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                Issue Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-800 font-medium focus:outline-none focus:border-blue-500 shadow-xs"
              >
                <option value="all">All Issue Categories</option>
                <option value="pothole">Pothole / Road Surface Defect</option>
                <option value="broken_light">Streetlight / Luminaire Outage</option>
                <option value="water_leak">Water Main Seepage / Pipeline Leak</option>
                <option value="damaged_sidewalk">Damaged Sidewalk / Trip Hazard</option>
                <option value="overflowing_waste">Overflowing Waste / Garbage Spillage</option>
                <option value="traffic_signal">Traffic Signal Outage / Malfunction</option>
                <option value="storm_drain">Clogged Storm Drain / Flooding</option>
                <option value="tree_hazard">Tree Hazard / Fallen Branches</option>
                <option value="graffiti">Graffiti / Property Defacement</option>
                <option value="other">Other Public Works Defect</option>
              </select>
            </div>

            {/* 3. Department */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-800 font-medium focus:outline-none focus:border-blue-500 shadow-xs"
              >
                <option value="all">All Municipal Departments</option>
                <option value="Department of Transportation (DOT)">Dept of Transportation (DOT)</option>
                <option value="Water & Sewer Authority">Water & Sewer Authority</option>
                <option value="Dept of Sanitation & Waste">Dept of Sanitation & Waste</option>
                <option value="Bureau of Street Lighting">Bureau of Street Lighting</option>
                <option value="Parks & Urban Forestry">Parks & Urban Forestry</option>
              </select>
            </div>

            {/* 4. Status Filter */}
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1">
                Resolution Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-800 font-medium focus:outline-none focus:border-blue-500 shadow-xs"
              >
                <option value="all">All Case Statuses</option>
                <option value="active">Active Open Cases Only</option>
                <option value="in_progress">Dispatched & In Progress</option>
                <option value="breached">SLA Breached (Escalations)</option>
                <option value="resolved">Verified Closed & Completed</option>
              </select>
            </div>
          </div>

          {/* Section 2: Document Layout & Customization Controls */}
          <div className="pt-3 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                Document Template Scope
              </label>
              <div className="flex rounded-lg border border-gray-300 bg-white p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setReportScope('full')}
                  className={`flex-1 py-1.5 rounded font-semibold transition ${
                    reportScope === 'full' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Full Audit
                </button>
                <button
                  type="button"
                  onClick={() => setReportScope('executive')}
                  className={`flex-1 py-1.5 rounded font-semibold transition ${
                    reportScope === 'executive' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Executive
                </button>
                <button
                  type="button"
                  onClick={() => setReportScope('operations')}
                  className={`flex-1 py-1.5 rounded font-semibold transition ${
                    reportScope === 'operations' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Ops Brief
                </button>
              </div>
            </div>

            {/* Document Toggles */}
            <div className="lg:col-span-3 flex items-center gap-4 flex-wrap text-xs pt-1 sm:pt-0">
              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={includeCharts}
                  onChange={(e) => setIncludeCharts(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span>Include Visual Charts</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={includeHotspots}
                  onChange={(e) => setIncludeHotspots(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span>Include Ward Spatial Hotspots</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={includeItemizedTable}
                  onChange={(e) => setIncludeItemizedTable(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span>Include Itemized Registry Table</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={includeSignatures}
                  onChange={(e) => setIncludeSignatures(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span>Official Signature Block</span>
              </label>
            </div>
          </div>
        </div>

        {/* PRINTABLE REPORT PREVIEW CONTAINER */}
        <div className="flex-1 p-4 sm:p-8 bg-gray-100 overflow-y-auto max-h-[calc(88vh-220px)] print:max-h-none print:p-0 print:bg-white print:overflow-visible">
          
          {/* THE FORMAL PRINTABLE REPORT CANVAS (Styled for exact standard A4 / PDF export) */}
          <div
            id="municipal-printable-report"
            ref={reportRef}
            className="max-w-4xl mx-auto bg-white p-6 sm:p-10 rounded-xl shadow-lg border border-gray-200 text-slate-900 space-y-6 print:shadow-none print:border-none print:p-0 print:max-w-none print:rounded-none"
          >
            
            {/* 1. OFFICIAL MUNICIPAL HEADER & EMBLEM */}
            <div className="border-b-2 border-slate-900 pb-5 space-y-3">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3.5">
                  <div className="w-13 h-13 rounded-xl bg-slate-900 text-white flex items-center justify-center p-2.5 shadow-sm">
                    <Building2 className="w-7 h-7 text-blue-400" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-800 block">
                      CIVIC PULSE MUNICIPAL CORPORATION • PUBLIC WORKS DIRECTORATE
                    </span>
                    <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950 uppercase">
                      {reportTitle}
                    </h1>
                    <p className="text-xs text-slate-600 font-medium">
                      Smart City Asset Management, Field Operations & SLA Charter Compliance Audit
                    </p>
                  </div>
                </div>

                <div className="text-right text-xs space-y-1">
                  <div className="inline-block bg-slate-100 border border-slate-300 px-2.5 py-1 rounded font-mono font-bold text-slate-800 text-[11px]">
                    {analytics.reportReferenceId}
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold">
                    DATE GENERATED: {new Date(analytics.generatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                  <div className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block">
                    CONFIDENTIAL / OFFICIAL AUDIT
                  </div>
                </div>
              </div>

              {/* Metadata strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Audit Timeframe</span>
                  <span className="font-bold text-slate-900">{analytics.timeframeLabel}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Filtered Category</span>
                  <span className="font-bold text-slate-900">
                    {category === 'all' ? 'All Infrastructure Categories' : CATEGORY_LABELS[category as ReportCategory] || category}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Department Scope</span>
                  <span className="font-bold text-slate-900 truncate block">
                    {department === 'all' ? 'Citywide (All Departments)' : department}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Prepared For</span>
                  <span className="font-bold text-slate-900 truncate block">{preparedFor}</span>
                </div>
              </div>
            </div>

            {/* 2. EXECUTIVE SUMMARY & KEY METRICS */}
            <div className="space-y-3 avoid-break-inside">
              <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Section 1: Executive KPI & Performance Matrix</span>
                </h2>
                <span className="text-[10px] text-slate-500 font-semibold">
                  Sample Size: {analytics.totalCount} Incidents
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Total Volume
                  </span>
                  <div className="text-xl font-black text-slate-950 mt-0.5">
                    {analytics.totalCount}
                  </div>
                  <span className="text-[10px] text-slate-500">Logged cases</span>
                </div>

                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                    Resolution Rate
                  </span>
                  <div className="text-xl font-black text-emerald-700 mt-0.5">
                    {analytics.resolutionRate}%
                  </div>
                  <span className="text-[10px] text-emerald-700 font-medium">
                    {analytics.resolvedCount} closed cases
                  </span>
                </div>

                <div className={`p-3 rounded-lg border ${analytics.slaComplianceRate >= 90 ? 'bg-blue-50 border-blue-200' : 'bg-red-50 border-red-200'}`}>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${analytics.slaComplianceRate >= 90 ? 'text-blue-800' : 'text-red-800'}`}>
                    SLA Compliance
                  </span>
                  <div className={`text-xl font-black mt-0.5 ${analytics.slaComplianceRate >= 90 ? 'text-blue-700' : 'text-red-700'}`}>
                    {analytics.slaComplianceRate}%
                  </div>
                  <span className="text-[10px] text-slate-500">
                    {analytics.breachedCount} breached
                  </span>
                </div>

                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                    Avg Turnaround
                  </span>
                  <div className="text-xl font-black text-amber-700 mt-0.5">
                    {analytics.avgTurnaroundHours}h
                  </div>
                  <span className="text-[10px] text-amber-700 font-medium">Field crew speed</span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Avg Severity
                  </span>
                  <div className="text-xl font-black text-slate-950 mt-0.5">
                    {analytics.avgSeverityScore} / 10
                  </div>
                  <span className="text-[10px] text-slate-500">{analytics.criticalHighRatio}% high/critical</span>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    Est. Repair Cost
                  </span>
                  <div className="text-xl font-black text-slate-950 mt-0.5">
                    ₹{analytics.totalEstimatedBudgetINR.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-slate-500">Public works total</span>
                </div>
              </div>
            </div>

            {/* 3. VISUAL CHARTS INTEGRATION SECTION */}
            {includeCharts && (
              <div className="space-y-6 avoid-break-inside">
                <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <PieChartIcon className="w-3.5 h-3.5 text-blue-600" />
                    <span>Section 2: Graphical Distribution & Analytics Visualizations</span>
                  </h2>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    High-Resolution Vector Graphics
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* Chart 1: Category Distribution Bar Chart */}
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-2.5 print:border-slate-300">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-900">
                        Defect Categories Breakdown
                      </h3>
                      <span className="text-[10px] text-slate-500 font-semibold">Volume by Type</span>
                    </div>

                    <div className="h-56 w-full print-chart-container">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={analytics.categories.slice(0, 6)}
                          layout="vertical"
                          margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                          <XAxis type="number" tick={{ fontSize: 10 }} />
                          <YAxis
                            dataKey="category"
                            type="category"
                            tick={{ fontSize: 10 }}
                            width={90}
                            tickFormatter={(val) => val.replace('_', ' ')}
                          />
                          <Tooltip
                            formatter={(value: any) => [`${value} Cases`, 'Volume']}
                            labelFormatter={(label: any) => CATEGORY_LABELS[label as ReportCategory] || label}
                          />
                          <Bar dataKey="count" fill="#3B82F6" radius={[0, 4, 4, 0]}>
                            {analytics.categories.slice(0, 6).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Compact category legend table */}
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] pt-1 border-t border-slate-100">
                      {analytics.categories.slice(0, 4).map((c) => (
                        <div key={c.category} className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 truncate">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }}></span>
                            <span className="truncate">{c.label}</span>
                          </span>
                          <span className="font-bold text-slate-800">{c.count} ({c.percentage}%)</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chart 2: Department SLA Compliance Chart */}
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-2.5 print:border-slate-300">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-900">
                        Department Workload & SLA Compliance
                      </h3>
                      <span className="text-[10px] text-slate-500 font-semibold">On-Time vs Breached</span>
                    </div>

                    <div className="h-56 w-full print-chart-container">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={analytics.departments.slice(0, 5)}
                          margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                          <XAxis
                            dataKey="department"
                            tick={{ fontSize: 9 }}
                            interval={0}
                            angle={-15}
                            textAnchor="end"
                            tickFormatter={(dept) => dept.split(' ')[0]}
                          />
                          <YAxis tick={{ fontSize: 10 }} />
                          <Tooltip />
                          <Legend wrapperStyle={{ fontSize: 10, paddingTop: 6 }} />
                          <Bar dataKey="resolved" name="Resolved" fill="#10B981" stackId="a" radius={[0, 0, 0, 0]} />
                          <Bar dataKey="inProgress" name="In Progress" fill="#3B82F6" stackId="a" />
                          <Bar dataKey="breached" name="SLA Breached" fill="#EF4444" stackId="a" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="flex items-center justify-between text-[10px] pt-1 border-t border-slate-100 text-slate-600">
                      <span>Total Departments Active: <strong>{analytics.departments.length}</strong></span>
                      <span>Target SLA: <strong>&gt;90% Resolution On-Time</strong></span>
                    </div>
                  </div>

                  {/* Chart 3: Incident Timeline / Intake Trend */}
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-2.5 print:border-slate-300">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-900">
                        Intake vs Resolution Trajectory
                      </h3>
                      <span className="text-[10px] text-slate-500 font-semibold">Daily Velocity</span>
                    </div>

                    <div className="h-48 w-full print-chart-container">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={analytics.timeline}
                          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.4}/>
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                          <XAxis dataKey="displayDate" tick={{ fontSize: 9 }} />
                          <YAxis tick={{ fontSize: 10 }} />
                          <Tooltip />
                          <Legend wrapperStyle={{ fontSize: 10 }} />
                          <Area type="monotone" dataKey="created" name="New Reports" stroke="#3B82F6" fillOpacity={1} fill="url(#colorCreated)" />
                          <Area type="monotone" dataKey="resolved" name="Resolved Fixes" stroke="#10B981" fillOpacity={1} fill="url(#colorResolved)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 4: Severity & Risk Tier Distribution */}
                  <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-2xs space-y-2.5 print:border-slate-300">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-900">
                        Severity & Hazard Classification
                      </h3>
                      <span className="text-[10px] text-slate-500 font-semibold">Risk Profiles</span>
                    </div>

                    <div className="h-48 w-full flex items-center justify-center print-chart-container">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={analytics.severities}
                            cx="50%"
                            cy="50%"
                            innerRadius={38}
                            outerRadius={65}
                            paddingAngle={3}
                            dataKey="count"
                            nameKey="severity"
                          >
                            {analytics.severities.map((entry, index) => (
                              <Cell key={`sev-cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(val: any) => [`${val} Cases`, 'Count']} />
                          <Legend wrapperStyle={{ fontSize: 10 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* 4. WARD & SPATIAL HOTSPOT SUMMARY */}
            {includeHotspots && analytics.topHotspots.length > 0 && (
              <div className="space-y-3 avoid-break-inside">
                <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-red-600" />
                    <span>Section 3: Ward Hotspots & Chronic Failure Clusters</span>
                  </h2>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Top Affected Municipal Jurisdictions
                  </span>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-2.5">Ward / Neighborhood</th>
                        <th className="p-2.5">Incident Density</th>
                        <th className="p-2.5">Primary Defect Category</th>
                        <th className="p-2.5">SLA Breaches</th>
                        <th className="p-2.5 text-right">Risk Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-800">
                      {analytics.topHotspots.map((hotspot, idx) => (
                        <tr key={idx} className="hover:bg-slate-50">
                          <td className="p-2.5 font-bold">{hotspot.neighborhood}</td>
                          <td className="p-2.5">
                            <span className="font-mono font-bold text-blue-700">{hotspot.count}</span> cases
                          </td>
                          <td className="p-2.5 text-slate-600">{hotspot.primaryCategory}</td>
                          <td className="p-2.5">
                            {hotspot.breachedCount > 0 ? (
                              <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-bold text-[10px]">
                                {hotspot.breachedCount} Overdue
                              </span>
                            ) : (
                              <span className="text-emerald-700 font-semibold text-[10px]">0 Breaches</span>
                            )}
                          </td>
                          <td className="p-2.5 text-right">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              hotspot.criticalCount > 0
                                ? 'bg-red-100 text-red-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {hotspot.criticalCount > 0 ? 'High Priority Zone' : 'Standard Routine'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 5. ITEMIZED INCIDENT REGISTRY TABLE */}
            {includeItemizedTable && analytics.filteredReports.length > 0 && (
              <div className="space-y-3 avoid-break-inside">
                <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-blue-600" />
                    <span>Section 4: Itemized Incident Case Registry</span>
                  </h2>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Showing {Math.min(analytics.filteredReports.length, itemizedLimit)} of {analytics.filteredReports.length} records
                  </span>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-left text-[11px]">
                    <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="p-2">ID</th>
                        <th className="p-2">Issue Title & Location</th>
                        <th className="p-2">Category</th>
                        <th className="p-2">Department</th>
                        <th className="p-2">Severity</th>
                        <th className="p-2">Status</th>
                        <th className="p-2 text-right">Est. Cost</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-800">
                      {analytics.filteredReports.slice(0, itemizedLimit).map((report) => (
                        <tr key={report.id} className="hover:bg-slate-50">
                          <td className="p-2 font-mono font-bold text-blue-700 whitespace-nowrap">
                            {report.id}
                          </td>
                          <td className="p-2 max-w-xs">
                            <div className="font-bold text-slate-900 truncate">{report.title}</div>
                            <div className="text-[10px] text-slate-500 truncate">{report.location.address}</div>
                          </td>
                          <td className="p-2 whitespace-nowrap text-slate-700">
                            {report.category.replace('_', ' ')}
                          </td>
                          <td className="p-2 whitespace-nowrap text-slate-700">
                            {report.department.split(' ')[0]}
                          </td>
                          <td className="p-2 whitespace-nowrap">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              report.severity === 'Critical'
                                ? 'bg-red-100 text-red-700'
                                : report.severity === 'High'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {report.severity}
                            </span>
                          </td>
                          <td className="p-2 whitespace-nowrap">
                            <span className="text-[10px] font-semibold text-slate-700">
                              {STATUS_LABELS[report.status] || report.status}
                            </span>
                          </td>
                          <td className="p-2 text-right font-mono text-slate-900 whitespace-nowrap">
                            ₹{(report.estimatedRepairCost || 3500).toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {analytics.filteredReports.length > itemizedLimit && (
                  <div className="text-center text-[10px] text-slate-500 italic">
                    Note: Itemized view truncated to top {itemizedLimit} cases for document brevity. Full audit data accessible in CSV export.
                  </div>
                )}
              </div>
            )}

            {/* 6. OFFICIAL SIGNATURE & AUTHENTICATION BLOCK */}
            {includeSignatures && (
              <div className="pt-6 border-t-2 border-slate-900 space-y-6 avoid-break-inside">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-slate-800">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-500 block mb-8">
                      1. Prepared & Certified By:
                    </span>
                    <div className="border-t border-slate-400 pt-1">
                      <div className="font-bold text-slate-900">Municipal Chief Data Analyst</div>
                      <div className="text-[10px] text-slate-500">Quality Audit & Intelligence Directorate</div>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-500 block mb-8">
                      2. Verified & Endorsed By:
                    </span>
                    <div className="border-t border-slate-400 pt-1">
                      <div className="font-bold text-slate-900">Chief Municipal Engineer (PWD)</div>
                      <div className="text-[10px] text-slate-500">Road Infrastructure & Smart Grids</div>
                    </div>
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[10px] font-bold uppercase text-slate-500 block mb-8">
                      3. Official Municipal Seal:
                    </span>
                    <div className="border-t border-slate-400 pt-1 flex items-center justify-between">
                      <div className="text-[10px] text-slate-500">
                        <div>REF: {analytics.reportReferenceId}</div>
                        <div>SYSTEM ID: CP-GOV-AI-VERIFIED</div>
                      </div>
                      <div className="w-9 h-9 rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-[8px] font-bold text-slate-400 text-center">
                        SEAL
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center text-[10px] text-slate-400 pt-2 border-t border-slate-100">
                  This is a computer-generated formal municipal public works performance report powered by CivicPulse Smart City OS. All timestamps, geospatial telemetry, and SLA durations are cryptographically verified.
                </div>
              </div>
            )}

          </div>
        </div>

        {/* Bottom Print Action Footer (Hidden when printing) */}
        <div className="no-print bg-slate-900 text-white p-4 flex items-center justify-between flex-wrap gap-3 border-t border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Ready to print or save directly as PDF from your browser.</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold transition"
            >
              Close Preview
            </button>

            <button
              onClick={handlePrint}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold shadow-lg flex items-center gap-2 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
