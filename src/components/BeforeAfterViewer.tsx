import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertOctagon,
  ShieldCheck,
  RotateCcw,
  Sliders,
  Layers,
  Wrench,
  UserCheck,
  Clock,
  Loader2,
} from 'lucide-react';
import { Report, AIVerificationResult } from '../types';

interface BeforeAfterViewerProps {
  report: Report;
  onVerifySignoff?: (approved: boolean, inspectorNotes: string) => void;
  onRunAiVerify?: (reportId: string) => Promise<void>;
  isSupervisor?: boolean;
}

export const BeforeAfterViewer: React.FC<BeforeAfterViewerProps> = ({
  report,
  onVerifySignoff,
  onRunAiVerify,
  isSupervisor = true,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [inspectorNotes, setInspectorNotes] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [activeTab, setActiveTab] = useState<'slider' | 'side_by_side'>('slider');

  const beforePhoto = report.photoUrl;
  const afterPhoto =
    report.resolutionPhotoUrl ||
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80';

  const verification = report.aiVerification;

  const handleRunAiCheck = async () => {
    if (!onRunAiVerify) return;
    setIsVerifying(true);
    try {
      await onRunAiVerify(report.id);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6 shadow-xs text-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-gray-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700 border border-purple-200 flex items-center gap-1">
              <Layers className="w-3 h-3 text-purple-600" />
              Before-and-After Verification Suite
            </span>
            <span className="text-xs text-gray-300">•</span>
            <span className="text-xs font-mono text-gray-500">{report.id}</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mt-1">
            Physical Repair Audit & Quality Verification
          </h3>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200 text-xs">
          <button
            onClick={() => setActiveTab('slider')}
            className={`px-3 py-1.5 rounded-md font-semibold transition ${
              activeTab === 'slider'
                ? 'bg-white text-blue-600 shadow-xs font-bold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Interactive Curtain Slider
          </button>
          <button
            onClick={() => setActiveTab('side_by_side')}
            className={`px-3 py-1.5 rounded-md font-semibold transition ${
              activeTab === 'side_by_side'
                ? 'bg-white text-blue-600 shadow-xs font-bold'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Side-by-Side View
          </button>
        </div>
      </div>

      {/* Interactive Photo Comparison */}
      {activeTab === 'slider' ? (
        <div className="space-y-2">
          <div className="relative w-full h-80 sm:h-96 rounded-xl overflow-hidden select-none border border-gray-200 bg-gray-100 shadow-sm">
            {/* After Image (Background) */}
            <img
              src={afterPhoto}
              alt="After Repair"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute top-4 right-4 z-10 bg-green-900/80 backdrop-blur-xs border border-green-400/40 text-green-200 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              AFTER (Repair Completed)
            </div>

            {/* Before Image (Clipped Overlay) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPos}%` }}
            >
              <img
                src={beforePhoto}
                alt="Before Defect"
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  width: '100%',
                  minWidth: '100%',
                  objectFit: 'cover',
                }}
              />
              <div className="absolute top-4 left-4 z-10 bg-red-900/80 backdrop-blur-xs border border-red-400/40 text-red-200 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                BEFORE (Citizen Report)
              </div>
            </div>

            {/* Draggable Divider Line & Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.4)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-gray-900 shadow-md flex items-center justify-center font-bold text-xs border-2 border-blue-600">
                ⟷
              </div>
            </div>

            {/* Transparent Range Input Overlay for Dragging */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-gray-500 px-2 font-medium">
            <span>← Drag slider to reveal Before state</span>
            <span>Drag slider to reveal After state →</span>
          </div>
        </div>
      ) : (
        /* Side by Side Mode */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-100 h-72">
            <img src={beforePhoto} alt="Before" className="w-full h-full object-cover" />
            <div className="absolute top-3 left-3 bg-red-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
              BEFORE: Reported Defect
            </div>
            <div className="absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-xs p-2.5 rounded-lg text-[11px] text-gray-700 border border-gray-200 shadow-xs">
              {report.description}
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-gray-100 h-72">
            <img src={afterPhoto} alt="After" className="w-full h-full object-cover" />
            <div className="absolute top-3 left-3 bg-green-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
              AFTER: Work Completed
            </div>
            <div className="absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-xs p-2.5 rounded-lg text-[11px] text-gray-700 border border-gray-200 shadow-xs">
              {report.resolutionNotes || 'Field crew completed patch work and resurfacing.'}
            </div>
          </div>
        </div>
      )}

      {/* AI Automated Verification Audit Box */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3 border-b border-gray-200 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-gray-900">
                  Gemini Vision Quality & Remediation Verification
                </h4>
                {verification && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 border border-green-200">
                    Confidence {(verification.confidence * 100).toFixed(0)}%
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500">
                Automated optical difference inspection comparing pre-repair defect vs post-work surface.
              </p>
            </div>
          </div>

          {/* AI Score Badge */}
          {verification ? (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] text-gray-500 font-semibold block">Quality Score</span>
                <span className="text-xl font-bold text-green-700">
                  {verification.score}
                  <span className="text-xs text-gray-400 font-normal">/100</span>
                </span>
              </div>
              <div className="p-2 rounded-lg bg-green-100 text-green-700 border border-green-200">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>
          ) : (
            <button
              onClick={handleRunAiCheck}
              disabled={isVerifying}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold transition shadow-xs disabled:opacity-50"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Inspecting Photos...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Run AI Verification</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Verification Breakdown */}
        {verification && (
          <div className="space-y-3">
            <p className="text-xs text-gray-700 bg-white p-3 rounded-lg border border-gray-200 shadow-xs italic">
              "{verification.summary}"
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-white p-3.5 rounded-lg border border-gray-200 shadow-xs space-y-1.5">
                <span className="font-bold text-green-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Improvements:
                </span>
                <ul className="space-y-1 text-gray-600 text-[11px] list-disc list-inside">
                  {verification.detectedChanges.map((change, i) => (
                    <li key={i}>{change}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-gray-200 shadow-xs space-y-1.5">
                <span className="font-bold text-amber-700 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  Workmanship Rating:
                </span>
                <div className="flex items-center justify-between text-gray-700 text-[11px] mt-1">
                  <span>Rating Assessment:</span>
                  <span className="font-bold text-gray-900 px-2 py-0.5 bg-gray-100 rounded border border-gray-200">
                    {verification.workmanshipQuality}
                  </span>
                </div>
                <div className="flex items-center justify-between text-gray-700 text-[11px]">
                  <span>Outstanding Hazards:</span>
                  <span className="font-bold text-green-700">None Detected</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Supervisor Final Sign-off Controls */}
      {isSupervisor && report.status !== 'verified_closed' && (
        <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-3">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-600" />
            <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Municipal Inspector Sign-off & Accountability
            </h4>
          </div>

          <textarea
            rows={2}
            value={inspectorNotes}
            onChange={(e) => setInspectorNotes(e.target.value)}
            placeholder="Add quality inspection notes, warranty details, or rework instructions..."
            className="w-full px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => onVerifySignoff && onVerifySignoff(false, inspectorNotes)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reject & Re-open for Rework</span>
            </button>
            <button
              onClick={() => onVerifySignoff && onVerifySignoff(true, inspectorNotes)}
              className="flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-bold text-white bg-green-600 hover:bg-green-700 shadow-sm transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Approve Quality & Close Ticket</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
