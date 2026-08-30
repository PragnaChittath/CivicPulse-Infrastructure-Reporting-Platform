import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Upload,
  Camera,
  MapPin,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ThumbsUp,
  Shield,
  Layers,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Clock,
  Building2,
  Wrench,
  Smartphone,
  WifiOff,
  UploadCloud,
  FileText,
  RotateCcw,
  Scan,
  Activity,
  RefreshCw,
  Eye,
  Sliders,
  Check,
  Radio,
  Info,
  ExternalLink,
  Navigation,
  Compass,
  Mic,
  MicOff,
  Volume2,
  Square,
  Languages,
  Lightbulb,
  Zap,
  Tag,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CityMap } from './CityMap';
import { CameraCaptureModal } from './CameraCaptureModal';
import {
  Report,
  ReportCategory,
  Department,
  SeverityLevel,
  SeverityBreakdown,
  OfflineQueuedReport,
  SettlementType,
  IndiaSettlement,
  AIDamageAssessment,
} from '../types';
import {
  INDIA_SETTLEMENTS,
  INDIA_STATES_DATA,
  getAllStates,
  getSettlementsByState,
  getCitiesByState,
  isWithinIndia,
  clampToIndia,
  getSettlementTypeStyle,
  calculateDistanceMeters,
} from '../utils/indiaGeo';
import { useOfflineSync } from '../context/OfflineSyncContext';
import { useLanguage } from '../context/LanguageContext';
import {
  PhotoMetadata,
  CategorySuggestionResult,
  extractPhotoMetadataFromFile,
  suggestCategoryFromMetadataAndDescription,
  formatMetadataSummary,
  CATEGORY_META_INFO,
} from '../utils/categorySuggester';

// Regional Speech Dictation BCP-47 Language Mapping for India
const SPEECH_LANG_OPTIONS = [
  { code: 'en-IN', label: 'English (India)', nativeName: 'English (IN)' },
  { code: 'hi-IN', label: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'kn-IN', label: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'te-IN', label: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ta-IN', label: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'mr-IN', label: 'Marathi', nativeName: 'मराठी' },
  { code: 'bn-IN', label: 'Bengali', nativeName: 'বাংলা' },
  { code: 'gu-IN', label: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'ml-IN', label: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa-IN', label: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'or-IN', label: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
  { code: 'en-US', label: 'English (US)', nativeName: 'English (US)' },
];

const getSpeechLangCode = (appLang: string): string => {
  const map: Record<string, string> = {
    en: 'en-IN',
    hi: 'hi-IN',
    kn: 'kn-IN',
    te: 'te-IN',
    ta: 'ta-IN',
    mr: 'mr-IN',
    bn: 'bn-IN',
    gu: 'gu-IN',
    ml: 'ml-IN',
    pa: 'pa-IN',
    or: 'or-IN',
  };
  return map[appLang] || 'en-IN';
};

interface ReportSubmissionWizardProps {
  isOpen: boolean;
  onClose: () => void;
  reports?: Report[];
  onReportCreated: (report: Report, smsAlert?: any) => void;
  onUpvoteExisting: (reportId: string) => void;
  onOpenSmsSimulator?: (reportId?: string) => void;
  onOpenOfflineOutbox?: () => void;
  prefillData?: {
    category?: ReportCategory;
    title?: string;
    description?: string;
  };
}

// On-device heuristic engine for offline classification
const getOfflineHeuristicTriage = (cat: ReportCategory, desc: string) => {
  const deptMap: Record<ReportCategory, Department> = {
    pothole: 'Department of Transportation (DOT)',
    damaged_sidewalk: 'Department of Transportation (DOT)',
    traffic_signal: 'Department of Transportation (DOT)',
    broken_light: 'Bureau of Street Lighting',
    overflowing_waste: 'Dept of Sanitation & Waste',
    water_leak: 'Water & Sewer Authority',
    storm_drain: 'Water & Sewer Authority',
    tree_hazard: 'Parks & Urban Forestry',
    graffiti: 'Code Compliance & Facilities',
    other: 'Department of Transportation (DOT)',
  };

  const text = (desc || '').toLowerCase();
  const isHigh =
    text.includes('accident') ||
    text.includes('deep') ||
    text.includes('severe') ||
    text.includes('burst') ||
    text.includes('dangerous') ||
    text.includes('flood');

  const severity: SeverityLevel = isHigh ? 'High' : 'Medium';
  const severityScore = isHigh ? 8 : 6;

  return {
    category: cat,
    department: deptMap[cat] || 'Department of Transportation (DOT)',
    severity,
    severityScore,
    severityBreakdown: {
      hazardScore: severityScore,
      trafficImpact: isHigh ? 8 : 5,
      pedestrianRisk: isHigh ? 7 : 5,
      structuralUrgency: isHigh ? 8 : 5,
      reasoning: 'Assessed on-device via local heuristic engine. Will be verified by municipal AI upon synchronization.',
      recommendedPriority: severity,
      safetyRiskLevel: isHigh ? ('Severe' as const) : ('Moderate' as const),
    },
    materialsNeeded: ['Standard Municipal Repair Kit', 'Safety Caution Markers'],
    estimatedRepairCost: 3800,
    suggestedTags: ['offline_lodged', cat, 'awaiting_sync'],
  };
};

export const ReportSubmissionWizard: React.FC<ReportSubmissionWizardProps> = ({
  isOpen,
  onClose,
  reports = [],
  onReportCreated,
  onUpvoteExisting,
  onOpenSmsSimulator,
  onOpenOfflineOutbox,
  prefillData,
}) => {
  const { isOnline, enqueueReport, saveDraft, activeDraft, clearDraft } = useOfflineSync();
  const { currentLanguage } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State - initialized clean for real citizen input
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ReportCategory>('pothole');
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [photoBase64, setPhotoBase64] = useState<string>('');
  const [photoMetadata, setPhotoMetadata] = useState<PhotoMetadata | null>(null);
  const [categorySuggestion, setCategorySuggestion] = useState<CategorySuggestionResult | null>(null);
  const [isSuggestingCategory, setIsSuggestingCategory] = useState(false);
  const [userOverrodeCategory, setUserOverrodeCategory] = useState(false);

  // Voice Dictation & Web Speech API State
  const [isListening, setIsListening] = useState(false);
  const [speechLanguage, setSpeechLanguage] = useState<string>(() => getSpeechLangCode(currentLanguage));
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [targetSpeechField, setTargetSpeechField] = useState<'description' | 'title'>('description');
  const [hasMicPermission, setHasMicPermission] = useState<boolean | null>(null);
  const recognitionRef = useRef<any>(null);

  // Update speech language when active app language changes
  useEffect(() => {
    setSpeechLanguage(getSpeechLangCode(currentLanguage));
  }, [currentLanguage]);

  // Check Web Speech API browser support on mount
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
    }
  }, []);

  // Cleanup speech recognition on unmount or when modal closes
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [isOpen]);

  const stopVoiceDictation = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }
    setIsListening(false);
    setInterimTranscript('');
  };

  const startVoiceDictation = async (field: 'description' | 'title' = 'description') => {
    setSpeechError(null);
    setTargetSpeechField(field);

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      setSpeechError('Web Speech API is not supported in this browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    // Explicitly request/verify microphone access if mediaDevices API is available
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        setHasMicPermission(true);
        // Release stream tracks immediately since SpeechRecognition engine handles audio stream
        stream.getTracks().forEach((track) => track.stop());
      } catch (err: any) {
        console.warn('Microphone permission request result:', err);
        setHasMicPermission(false);
        if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
          setSpeechError('Microphone permission was denied. Please allow microphone access in your browser address bar.');
          return;
        }
      }
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {
          // ignore
        }
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = speechLanguage;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
        setInterimTranscript('');
      };

      recognition.onresult = (event: any) => {
        let currentInterim = '';
        let finalChunk = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcriptSegment = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalChunk += transcriptSegment + ' ';
          } else {
            currentInterim += transcriptSegment;
          }
        }

        if (finalChunk.trim()) {
          const cleanedFinal = finalChunk.trim();
          if (field === 'title') {
            setTitle((prev) => {
              const trimmed = prev.trim();
              return trimmed ? `${trimmed} ${cleanedFinal}` : cleanedFinal;
            });
          } else {
            setDescription((prev) => {
              const trimmed = prev.trim();
              return trimmed ? `${trimmed} ${cleanedFinal}` : cleanedFinal;
            });
          }
        }

        setInterimTranscript(currentInterim);
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition event error:', event.error);
        if (event.error === 'not-allowed') {
          setSpeechError('Microphone permission denied. Please click the lock/settings icon in your browser URL bar and allow Microphone access.');
          setIsListening(false);
        } else if (event.error === 'no-speech') {
          // Keep listening or allow user to speak
        } else if (event.error === 'network') {
          setSpeechError('Voice recognition network error. Please check your internet connection.');
          setIsListening(false);
        } else if (event.error !== 'aborted') {
          setSpeechError(`Voice recognition encountered an issue (${event.error}).`);
          setIsListening(false);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.error('Error starting speech recognition:', err);
      setSpeechError(err.message || 'Failed to start microphone voice recognition.');
      setIsListening(false);
    }
  };

  const toggleVoiceDictation = (field: 'description' | 'title' = 'description') => {
    if (isListening) {
      stopVoiceDictation();
    } else {
      startVoiceDictation(field);
    }
  };

  // Indian State & Settlement Navigation (Cities, Towns, Villages)
  const [selectedState, setSelectedState] = useState<string>('Karnataka');
  const [selectedSettlementType, setSelectedSettlementType] = useState<SettlementType | 'All'>('All');
  const [selectedSettlementId, setSelectedSettlementId] = useState<string>('ka-bengaluru');
  const [selectedCityName, setSelectedCityName] = useState<string>('Bengaluru');

  // Location State (Restricted strictly to India)
  const [location, setLocation] = useState<{
    lat: number;
    lng: number;
    address: string;
    neighborhood: string;
    landmark?: string;
  }>({
    lat: 12.9716,
    lng: 77.5946,
    address: 'Outer Ring Road, Near Tech Park Junction',
    neighborhood: 'BBMP Municipal Corporation',
    landmark: 'Main Road Corridor',
  });
  const [geoWarning, setGeoWarning] = useState<string | null>(null);

  // Reporter Info
  const [reporterName, setReporterName] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  // Prompt banner for restoring draft
  const [showDraftPrompt, setShowDraftPrompt] = useState(false);

  // AI & Triage State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiClassified, setAiClassified] = useState<{
    category: ReportCategory;
    department: Department;
    severity: SeverityLevel;
    severityScore: number;
    severityBreakdown: SeverityBreakdown;
    materialsNeeded: string[];
    estimatedRepairCost: number;
    suggestedTags: string[];
  } | null>(null);

  // Real-Time Hardware Camera & AI Damage Assessment State
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [damageAssessment, setDamageAssessment] = useState<AIDamageAssessment | null>(null);
  const [isAssessingDamage, setIsAssessingDamage] = useState(false);
  const [assessmentError, setAssessmentError] = useState<string | null>(null);

  // Duplicate Detection & Automated Proximity State
  const [isCheckingDuplicates, setIsCheckingDuplicates] = useState(false);
  const [duplicateMatches, setDuplicateMatches] = useState<
    Array<{
      report: Report;
      distanceMeters: number;
      categoryMatch: boolean;
      similarityScore: number;
      isHighConfidenceDuplicate: boolean;
    }>
  >([]);
  const [acknowledgedDuplicateIds, setAcknowledgedDuplicateIds] = useState<string[]>([]);
  const [showPreSubmitDuplicateModal, setShowPreSubmitDuplicateModal] = useState(false);
  const [inspectingDuplicateReport, setInspectingDuplicateReport] = useState<Report | null>(null);
  const [confirmedDifferentDefect, setConfirmedDifferentDefect] = useState(false);

  // Submission Progress
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdReport, setCreatedReport] = useState<Report | null>(null);
  const [createdOfflineReport, setCreatedOfflineReport] = useState<OfflineQueuedReport | null>(null);

  // Real-Time Automated Proximity Radar Engine across open municipal reports
  const automatedProximityRadar = useMemo(() => {
    if (!location?.lat || !location?.lng) {
      return {
        allNearby: [],
        exactCategoryNearby: [],
        relatedCategoryNearby: [],
        closestMatch: null,
        criticalDuplicate: null,
        totalNearbyCount: 0,
      };
    }

    const openReports = (reports || []).filter(
      (r) => r.status !== 'verified_closed' && !r.isDuplicate
    );

    const evaluated = openReports.map((r) => {
      const dist = calculateDistanceMeters(
        location.lat,
        location.lng,
        r.location.lat,
        r.location.lng
      );
      const isExactCat = r.category === category;
      const isRelatedCat =
        (category === 'pothole' && r.category === 'damaged_sidewalk') ||
        (category === 'damaged_sidewalk' && r.category === 'pothole') ||
        (category === 'water_leak' && r.category === 'storm_drain') ||
        (category === 'storm_drain' && r.category === 'water_leak') ||
        (category === 'broken_light' && r.category === 'traffic_signal') ||
        (category === 'traffic_signal' && r.category === 'broken_light');

      return {
        report: r,
        distanceMeters: Math.round(dist),
        categoryMatch: isExactCat,
        relatedMatch: isRelatedCat,
        isCritical: isExactCat && dist <= 120,
        isClose: isExactCat && dist <= 350,
        isVicinity: dist <= 450,
      };
    });

    const nearby = evaluated.filter((m) => m.isVicinity).sort((a, b) => a.distanceMeters - b.distanceMeters);
    const exactMatches = nearby.filter((m) => m.categoryMatch);
    const relatedMatches = nearby.filter((m) => m.relatedMatch);
    const closestMatch = exactMatches[0] || null;
    const criticalDuplicate = exactMatches.find((m) => m.isCritical) || null;

    return {
      allNearby: nearby,
      exactCategoryNearby: exactMatches,
      relatedCategoryNearby: relatedMatches,
      closestMatch,
      criticalDuplicate,
      totalNearbyCount: nearby.length,
    };
  }, [reports, location.lat, location.lng, category]);

  // Debounced server-side duplicate check (syncs with backend AI text similarity)
  useEffect(() => {
    if (!isOpen || !isOnline || !location?.lat || !location?.lng) return;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch('/api/ai/check-duplicates', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lat: location.lat,
            lng: location.lng,
            category,
            title,
            description,
            radiusMeters: 400,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.duplicates) {
            setDuplicateMatches(data.duplicates);
          }
        }
      } catch (err) {
        // Silently use client-side automated proximity engine
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [isOpen, isOnline, location.lat, location.lng, category, title]);

  // Check for saved draft or prefillData when opened
  useEffect(() => {
    if (isOpen) {
      if (prefillData) {
        if (prefillData.category) setCategory(prefillData.category);
        if (prefillData.title) setTitle(prefillData.title);
        if (prefillData.description) setDescription(prefillData.description);
        setShowDraftPrompt(false);
        setStep(1);
        setCreatedReport(null);
        setCreatedOfflineReport(null);
      } else if (activeDraft && (activeDraft.title || activeDraft.description || activeDraft.photoUrl)) {
        setShowDraftPrompt(true);
      } else {
        setShowDraftPrompt(false);
        setStep(1);
        setCreatedReport(null);
        setCreatedOfflineReport(null);
      }
    }
  }, [isOpen, prefillData]);

  // Restore draft handler
  const handleRestoreDraft = () => {
    if (activeDraft) {
      setTitle(activeDraft.title || '');
      setDescription(activeDraft.description || '');
      setCategory(activeDraft.category || 'pothole');
      setPhotoUrl(activeDraft.photoUrl || '');
      setPhotoBase64(activeDraft.photoBase64 || '');
      setSelectedState(activeDraft.selectedState || 'Karnataka');
      setSelectedCityName(activeDraft.selectedCityName || 'Bengaluru');
      if (activeDraft.location) setLocation(activeDraft.location);
      setReporterName(activeDraft.reporterName || '');
      setReporterEmail(activeDraft.reporterEmail || '');
      setReporterPhone(activeDraft.reporterPhone || '');
      setIsAnonymous(activeDraft.isAnonymous || false);
      setStep(activeDraft.step || 1);
    }
    setShowDraftPrompt(false);
  };

  const handleDiscardDraftPrompt = () => {
    clearDraft();
    setShowDraftPrompt(false);
    setStep(1);
    setCreatedReport(null);
    setCreatedOfflineReport(null);
  };

  // Auto-save draft on user edits (debounced)
  useEffect(() => {
    if (isOpen && step < 4 && !showDraftPrompt) {
      const timer = setTimeout(() => {
        if (title || description || photoUrl || reporterPhone) {
          saveDraft({
            title,
            description,
            category,
            photoUrl,
            photoBase64,
            selectedState,
            selectedCityName,
            location,
            reporterName,
            reporterEmail,
            reporterPhone,
            isAnonymous,
            step,
          });
        }
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [
    isOpen,
    step,
    title,
    description,
    category,
    photoUrl,
    photoBase64,
    selectedState,
    selectedCityName,
    location,
    reporterName,
    reporterEmail,
    reporterPhone,
    isAnonymous,
    showDraftPrompt,
    saveDraft,
  ]);

  if (!isOpen) return null;

  // Evaluate AI Category Suggestion using Photo Metadata + Description
  const evaluateCategorySuggestion = async (
    meta?: PhotoMetadata | null,
    currentDesc?: string,
    currentTitle?: string,
    assessment?: AIDamageAssessment | null,
    base64?: string
  ) => {
    // 1. Instant local heuristic calculation
    const localSuggestion = suggestCategoryFromMetadataAndDescription(
      meta || undefined,
      currentDesc || '',
      currentTitle || '',
      assessment
    );
    setCategorySuggestion(localSuggestion);

    // Auto-select category if user hasn't explicitly overridden it
    if (!userOverrodeCategory && localSuggestion.confidence >= 65) {
      setCategory(localSuggestion.suggestedCategory);
    }

    // 2. Server-side AI refinement if online
    if (isOnline && (base64 || (currentDesc && currentDesc.length > 4) || (meta && meta.fileName))) {
      setIsSuggestingCategory(true);
      try {
        const res = await fetch('/api/ai/suggest-category', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            description: currentDesc || description,
            title: currentTitle || title,
            photoMetadata: meta || photoMetadata,
            photoBase64: base64 || photoBase64 || undefined,
            location,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.suggestedCategory) {
            const merged: CategorySuggestionResult = {
              suggestedCategory: data.suggestedCategory as ReportCategory,
              confidence: data.confidence || localSuggestion.confidence,
              reasoning: data.reasoning || localSuggestion.reasoning,
              signals: data.signals || localSuggestion.signals,
              candidates: data.candidates || localSuggestion.candidates,
              metadataSummary: formatMetadataSummary(meta || photoMetadata || undefined),
            };
            setCategorySuggestion(merged);
            if (!userOverrodeCategory && merged.confidence >= 70) {
              setCategory(merged.suggestedCategory);
            }
          }
        }
      } catch (e) {
        // Fallback to local heuristic gracefully
      } finally {
        setIsSuggestingCategory(false);
      }
    }
  };

  // Debounced auto-suggestion when citizen types or dictates description/title in Step 1
  useEffect(() => {
    if (!isOpen || step !== 1) return;
    const timer = setTimeout(() => {
      if (description.trim().length >= 3 || title.trim().length >= 3 || photoMetadata) {
        evaluateCategorySuggestion(photoMetadata, description, title, damageAssessment, photoBase64);
      }
    }, 450);
    return () => clearTimeout(timer);
  }, [isOpen, step, description, title, photoMetadata, damageAssessment, photoBase64]);

  // Run Instant AI Damage Assessment on Captured or Uploaded Photo
  const runInstantDamageAssessment = async (base64Photo: string, catHint?: ReportCategory, meta?: PhotoMetadata) => {
    if (!base64Photo) return;
    setIsAssessingDamage(true);
    setAssessmentError(null);

    if (!isOnline) {
      // Local Heuristic Fallback when offline
      setTimeout(() => {
        const offlineTriage = getOfflineHeuristicTriage(catHint || category, description || title);
        const offlineAssessment: AIDamageAssessment = {
          detectedDefect: `${(catHint || category).replace('_', ' ').toUpperCase()} Structural Defect`,
          category: catHint || category,
          department: offlineTriage.department,
          severity: offlineTriage.severity,
          severityScore: offlineTriage.severityScore,
          confidence: 88,
          suggestedTitle: title || `${(catHint || category).replace('_', ' ').toUpperCase()} Incident`,
          suggestedDescription:
            description ||
            'Visual damage captured on-device. Initial triage evaluated via local heuristic rules; ready for municipal sync.',
          hazardBreakdown: {
            hazardScore: offlineTriage.severityScore,
            trafficImpact: offlineTriage.severityBreakdown.trafficImpact,
            pedestrianRisk: offlineTriage.severityBreakdown.pedestrianRisk,
            structuralUrgency: offlineTriage.severityBreakdown.structuralUrgency,
            safetyRiskLevel: offlineTriage.severityBreakdown.safetyRiskLevel,
          },
          estimatedDimensions: {
            depthCm: '10-12 cm',
            widthCm: '40-50 cm',
            lengthCm: '50-60 cm',
            areaSqMeters: '0.25 m²',
          },
          structuralLayerAffected: 'Base Course Damage',
          immediateHazards: ['Two-wheeler skid risk', 'Pedestrian hazard in low visibility'],
          safetyAdvisory: 'Maintain safe clearance around defect perimeter.',
          recommendedMaterials: offlineTriage.materialsNeeded,
          estimatedRepairCostINR: offlineTriage.estimatedRepairCost,
          tags: [catHint || category, 'offline-intake'],
          analyzedAt: new Date().toISOString(),
        };
        setDamageAssessment(offlineAssessment);
        setAiClassified(offlineTriage);
        if (!title || title.trim() === '') setTitle(offlineAssessment.suggestedTitle);
        if (!description || description.trim() === '') setDescription(offlineAssessment.suggestedDescription);
        evaluateCategorySuggestion(meta || photoMetadata, description, title, offlineAssessment, base64Photo);
        setIsAssessingDamage(false);
      }, 400);
      return;
    }

    try {
      const res = await fetch('/api/ai/assess-damage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photoBase64: base64Photo,
          location,
          categoryHint: catHint || category,
        }),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data: AIDamageAssessment = await res.json();
      setDamageAssessment(data);

      // Auto-populate Title & Description if citizen hasn't typed a custom one yet
      if (!title || title.trim() === '' || title.toLowerCase().includes('report') || title.toLowerCase().includes('incident')) {
        setTitle(data.suggestedTitle);
      }
      if (!description || description.trim().length < 10) {
        setDescription(data.suggestedDescription);
      }
      if (data.category) {
        setCategory(data.category);
      }

      // Pre-populate AI triage so Step 3 is immediately synced
      setAiClassified({
        category: data.category,
        department: data.department,
        severity: data.severity,
        severityScore: data.severityScore,
        severityBreakdown: {
          hazardScore: data.hazardBreakdown.hazardScore,
          trafficImpact: data.hazardBreakdown.trafficImpact,
          pedestrianRisk: data.hazardBreakdown.pedestrianRisk,
          structuralUrgency: data.hazardBreakdown.structuralUrgency,
          reasoning: `Visual AI Assessment: ${data.detectedDefect}. Affects ${data.structuralLayerAffected || 'surface'}.`,
          recommendedPriority: data.severity,
          safetyRiskLevel: data.hazardBreakdown.safetyRiskLevel,
        },
        materialsNeeded: data.recommendedMaterials,
        estimatedRepairCost: data.estimatedRepairCostINR,
        suggestedTags: data.tags,
      });

      evaluateCategorySuggestion(meta || photoMetadata, data.suggestedDescription, data.suggestedTitle, data, base64Photo);
    } catch (err: any) {
      console.warn('AI Damage Assessment failed, falling back to local engine:', err);
      setAssessmentError('AI visual analysis service unavailable; local heuristic triage applied.');
      const offlineTriage = getOfflineHeuristicTriage(catHint || category, description || title);
      setAiClassified(offlineTriage);
      evaluateCategorySuggestion(meta || photoMetadata, description, title, null, base64Photo);
    } finally {
      setIsAssessingDamage(false);
    }
  };

  // Handle Photo File Upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const meta = await extractPhotoMetadataFromFile(file);
        setPhotoMetadata(meta);
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          const base64 = uploadEvent.target?.result as string;
          setPhotoBase64(base64);
          setPhotoUrl(base64);
          runInstantDamageAssessment(base64, undefined, meta);
          evaluateCategorySuggestion(meta, description, title, null, base64);
        };
        reader.readAsDataURL(file);
      } catch (err) {
        console.warn('Error reading file:', err);
      }
    }
  };

  // Handle Real-Time Hardware Camera Capture
  const handlePhotoCaptured = (base64Photo: string) => {
    const meta: PhotoMetadata = {
      fileName: `camera_snapshot_${new Date().toISOString().slice(0, 10)}.jpg`,
      fileSize: Math.round((base64Photo.length * 3) / 4),
      fileType: 'image/jpeg',
      lastModified: Date.now(),
      source: 'camera',
    };
    setPhotoMetadata(meta);
    setPhotoBase64(base64Photo);
    setPhotoUrl(base64Photo);
    runInstantDamageAssessment(base64Photo, undefined, meta);
    evaluateCategorySuggestion(meta, description, title, null, base64Photo);
  };

  // Run AI Classification & Duplicate Check
  const runAiTriageAndDuplicateCheck = async () => {
    setIsAnalyzing(true);
    setIsCheckingDuplicates(true);

    if (!isOnline) {
      // Local Heuristic Fallback when offline
      setTimeout(() => {
        const offlineResult = getOfflineHeuristicTriage(category, description || title);
        setAiClassified(offlineResult);
        setIsAnalyzing(false);
        setIsCheckingDuplicates(false);
      }, 300);
      return;
    }

    try {
      // 1. AI Classification API Call
      const classifyPromise = fetch('/api/ai/classify-and-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: description || title,
          photoBase64: photoBase64 || undefined,
          location,
        }),
      }).then((r) => r.json());

      // 2. Duplicate Detection API Call
      const dupPromise = fetch('/api/ai/check-duplicates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lat: location.lat,
          lng: location.lng,
          category,
          title,
          description,
          radiusMeters: 350,
        }),
      }).then((r) => r.json());

      const [classifyData, dupData] = await Promise.all([classifyPromise, dupPromise]);

      if (classifyData && !classifyData.error) {
        setAiClassified(classifyData);
        setCategory(classifyData.category);
      } else {
        // Fallback to local heuristic if server error
        setAiClassified(getOfflineHeuristicTriage(category, description || title));
      }

      if (dupData && dupData.duplicates) {
        setDuplicateMatches(dupData.duplicates);
      }
    } catch (err) {
      console.warn('Network error running AI triage, falling back to local engine:', err);
      setAiClassified(getOfflineHeuristicTriage(category, description || title));
    } finally {
      setIsAnalyzing(false);
      setIsCheckingDuplicates(false);
    }
  };

  // Proceed to Step 3 (Review & Triage)
  const handleProceedToTriage = async () => {
    setStep(3);
    await runAiTriageAndDuplicateCheck();
  };

  // Execute Actual Submission to API or Local Offline Queue
  const executeActualSubmission = async () => {
    setIsSubmitting(true);

    const payload = {
      title: title || `${category.replace('_', ' ').toUpperCase()} Report`,
      description,
      category: aiClassified?.category || category,
      department: aiClassified?.department || 'Department of Transportation (DOT)',
      severity: aiClassified?.severity || 'Medium',
      severityScore: aiClassified?.severityScore || 6,
      severityBreakdown: aiClassified?.severityBreakdown || {
        hazardScore: 6,
        trafficImpact: 5,
        pedestrianRisk: 5,
        structuralUrgency: 6,
        reasoning: 'Standard intake score',
        recommendedPriority: 'Medium',
        safetyRiskLevel: 'Moderate',
      },
      location,
      photoUrl,
      photoBase64,
      reporter: {
        name: isAnonymous ? 'Anonymous Citizen' : reporterName || 'Concerned Resident',
        email: isAnonymous ? undefined : reporterEmail,
        phone: isAnonymous ? undefined : reporterPhone || '+91 98765 43210',
        anonymous: isAnonymous,
      },
      smsAlertsEnabled: true,
      smsRecipientPhone: reporterPhone.trim() || '+91 98765 43210',
      materialsNeeded: aiClassified?.materialsNeeded || ['Standard Repair Kit'],
      estimatedRepairCost: aiClassified?.estimatedRepairCost || 3500,
    };

    // If device is offline, directly cache into offline FIFO queue
    if (!isOnline) {
      const queuedItem = enqueueReport(payload);
      setCreatedOfflineReport(queuedItem);
      clearDraft();
      setStep(4);
      setIsSubmitting(false);
      setShowPreSubmitDuplicateModal(false);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
      });
      return;
    }

    // If device is online, attempt live submission with fallback
    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }

      const data = await res.json();
      if (data.report) {
        setCreatedReport(data.report);
        clearDraft();
        onReportCreated(data.report, data.smsAlert);
        setStep(4);
        setShowPreSubmitDuplicateModal(false);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } else {
        throw new Error('No report returned');
      }
    } catch (err) {
      console.warn('Network submission failed, queueing offline:', err);
      // Seamless offline fallback on unexpected connection drop
      const queuedItem = enqueueReport(payload);
      setCreatedOfflineReport(queuedItem);
      clearDraft();
      setStep(4);
      setShowPreSubmitDuplicateModal(false);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit Final Report (Intercepts duplicates first)
  const handleSubmitReport = async () => {
    // Check if a critical matching duplicate report exists within 120m of pin
    const criticalDup = automatedProximityRadar.criticalDuplicate;
    if (criticalDup && !acknowledgedDuplicateIds.includes(criticalDup.report.id) && !confirmedDifferentDefect) {
      setShowPreSubmitDuplicateModal(true);
      return;
    }

    await executeActualSubmission();
  };

  // Upvote an existing duplicate instead of creating a new ticket
  const handleUpvoteDuplicate = (dupReportId: string) => {
    onUpvoteExisting(dupReportId);
    setShowPreSubmitDuplicateModal(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-8 text-gray-900">
        {/* Header */}
        <div className="bg-[#1E293B] text-white border-b border-slate-700 p-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-blue-400" />
                AI-Powered Smart Intake
              </span>
              {!isOnline && (
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center gap-1">
                  <WifiOff className="w-3 h-3 text-amber-400" />
                  Offline Storage Active
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-white mt-1">Submit Infrastructure Report</h2>
            <p className="text-xs text-slate-300">
              Report civic defects with automatic severity scoring, local draft saving, and municipal routing.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Draft Restoration Banner */}
        {showDraftPrompt && (
          <div className="bg-blue-50 border-b border-blue-200 p-4 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-blue-900">
              <FileText className="w-4 h-4 text-blue-600 shrink-0" />
              <div>
                <strong className="font-bold">Unsaved draft found on this device.</strong>
                <p className="text-[11px] text-blue-700">
                  Would you like to resume from where you left off?
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDiscardDraftPrompt}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold transition"
              >
                Start Fresh
              </button>
              <button
                type="button"
                onClick={handleRestoreDraft}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 shadow-xs"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Resume Draft</span>
              </button>
            </div>
          </div>
        )}

        {/* Multi-step indicator */}
        {step < 4 && (
          <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200 text-xs font-semibold">
            <div
              className={`py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition ${
                step === 1 ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent text-gray-500'
              }`}
            >
              <span className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${step === 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>1</span>
              <span>Photo & Details</span>
            </div>
            <div
              className={`py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition ${
                step === 2 ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent text-gray-500'
              }`}
            >
              <span className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${step === 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>2</span>
              <span>Location Pin</span>
            </div>
            <div
              className={`py-3 px-4 flex items-center justify-center gap-2 border-b-2 transition ${
                step === 3 ? 'border-blue-600 text-blue-600 bg-white font-bold' : 'border-transparent text-gray-500'
              }`}
            >
              <span className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${step === 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>3</span>
              <span>{isOnline ? 'AI Triage & Review' : 'Review & Queue'}</span>
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6">
          {/* STEP 1: Photo & Description */}
          {step === 1 && (
            <div className="space-y-6">
              {/* Citizen Reporting Information Banner */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Direct Municipal Incident Dispatch</h4>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                    Capture or upload a clear photo of the civic defect. Our automated triage will classify the issue, calculate municipal severity metrics, and route it to the designated department.
                  </p>
                </div>
              </div>

              {/* Photo & Defect Capture Area */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column: Camera / Photo Capture Section (5 cols) */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                        Infrastructure Defect Photo
                      </label>
                      {photoUrl && (
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>Photo Attached</span>
                        </span>
                      )}
                    </div>

                    {!photoUrl ? (
                      <div className="space-y-3">
                        {/* Primary: Real-time Device Camera Button */}
                        <button
                          type="button"
                          onClick={() => setIsCameraModalOpen(true)}
                          className="w-full relative overflow-hidden group bg-linear-to-br from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all border border-blue-500 flex flex-col items-center justify-center text-center cursor-pointer"
                        >
                          <div className="w-13 h-13 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center mb-2.5 transition backdrop-blur-xs">
                            <Camera className="w-6 h-6 text-white group-hover:scale-110 transition" />
                          </div>
                          <span className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                            <span>Launch Live Camera</span>
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          </span>
                          <span className="text-[11px] text-blue-100 mt-1 max-w-xs leading-tight">
                            Capture live photo using device hardware with auto AI damage assessment
                          </span>
                        </button>

                        {/* Secondary: File Upload */}
                        <div className="relative border-2 border-dashed border-gray-300 hover:border-blue-400 rounded-xl p-3.5 flex items-center justify-center text-center bg-gray-50/80 hover:bg-blue-50/30 transition cursor-pointer">
                          <label className="cursor-pointer flex items-center justify-center gap-2.5 w-full">
                            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center">
                              <Upload className="w-4 h-4" />
                            </div>
                            <div className="text-left">
                              <span className="text-xs font-semibold text-gray-800 block">
                                Or browse / upload image file
                              </span>
                              <span className="text-[10px] text-gray-500 block">
                                JPG, PNG, WEBP from your local storage
                              </span>
                            </div>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileUpload}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    ) : (
                      /* Photo Preview with Controls */
                      <div className="space-y-2.5">
                        <div className="relative rounded-xl overflow-hidden border border-gray-200 bg-slate-950 aspect-4/3 group shadow-sm">
                          <img
                            src={photoUrl}
                            alt="Captured defect preview"
                            className="w-full h-full object-cover"
                          />

                          {/* Top Tag & Status */}
                          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                            <span className="px-2 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono text-emerald-400 font-bold border border-white/10 flex items-center gap-1">
                              <Scan className="w-3 h-3 text-emerald-400" />
                              <span>FIELD_CAPTURE</span>
                            </span>
                            {isAssessingDamage && (
                              <span className="px-2 py-1 rounded bg-blue-600/90 backdrop-blur-md text-[10px] text-white font-bold flex items-center gap-1.5 animate-pulse">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                <span>AI Scanning...</span>
                              </span>
                            )}
                          </div>

                          {/* Optical Scanning Line Animation when analyzing */}
                          {isAssessingDamage && (
                            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                              <div className="w-full h-1 bg-linear-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_#38bdf8] animate-bounce"></div>
                              <div className="absolute inset-0 bg-cyan-500/10 backdrop-blur-[0.5px]"></div>
                            </div>
                          )}

                          {/* Action Overlay */}
                          <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2 p-3">
                            <button
                              type="button"
                              onClick={() => setIsCameraModalOpen(true)}
                              className="px-3 py-1.5 bg-white hover:bg-gray-100 text-gray-900 text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 transition"
                            >
                              <Camera className="w-3.5 h-3.5 text-blue-600" />
                              <span>Retake</span>
                            </button>
                            <label className="cursor-pointer px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-lg shadow-sm flex items-center gap-1.5 transition">
                              <Upload className="w-3.5 h-3.5 text-gray-300" />
                              <span>Replace</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileUpload}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>

                        {/* Quick Action Bar beneath photo */}
                        <div className="flex items-center justify-between text-xs pt-1">
                          <button
                            type="button"
                            onClick={() => setIsCameraModalOpen(true)}
                            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 transition text-[11px]"
                          >
                            <Camera className="w-3.5 h-3.5" />
                            <span>Retake Photo</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => photoBase64 && runInstantDamageAssessment(photoBase64, undefined, photoMetadata || undefined)}
                            disabled={isAssessingDamage}
                            className="text-slate-600 hover:text-blue-600 font-semibold flex items-center gap-1 transition text-[11px] disabled:opacity-50"
                          >
                            <RefreshCw className={`w-3.5 h-3.5 ${isAssessingDamage ? 'animate-spin' : ''}`} />
                            <span>Re-run AI Diagnosis</span>
                          </button>
                        </div>

                        {/* Photo Metadata Details Strip */}
                        {photoMetadata && (
                          <div className="bg-slate-100 rounded-lg px-2.5 py-1.5 text-[10px] text-slate-600 flex items-center justify-between border border-slate-200 gap-2">
                            <span className="flex items-center gap-1 font-mono text-slate-700 truncate max-w-[180px]" title={photoMetadata.fileName}>
                              <Tag className="w-3 h-3 text-blue-500 shrink-0" />
                              <span className="truncate">{photoMetadata.fileName || 'Snapshot'}</span>
                            </span>
                            <span className="text-slate-500 font-medium shrink-0">
                              {photoMetadata.width && photoMetadata.height ? `${photoMetadata.width}×${photoMetadata.height} px • ` : ''}
                              {photoMetadata.fileSize ? `${Math.round(photoMetadata.fileSize / 1024)} KB` : ''}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Issue Details (7 cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                          Issue Summary Title
                        </label>
                        <div className="flex items-center gap-1.5">
                          {damageAssessment && (
                            <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                              AI Suggested
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleVoiceDictation('title')}
                            title={isListening && targetSpeechField === 'title' ? 'Stop voice recording' : 'Dictate title with microphone'}
                            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold transition ${
                              isListening && targetSpeechField === 'title'
                                ? 'bg-red-600 text-white animate-pulse'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-300'
                            }`}
                          >
                            <Mic className="w-3 h-3" />
                            <span>{isListening && targetSpeechField === 'title' ? 'Listening...' : 'Voice'}</span>
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Deep Asphalt Pothole on Main Corridor"
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                      />
                    </div>

                    {/* Category Selection & AI Category Suggestion Engine */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                          Report Category
                        </label>
                        <div className="flex items-center gap-1.5">
                          {isSuggestingCategory && (
                            <span className="text-[10px] text-blue-600 flex items-center gap-1 font-medium animate-pulse">
                              <Loader2 className="w-3 h-3 animate-spin" />
                              <span>AI Analyzing...</span>
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => evaluateCategorySuggestion(photoMetadata, description, title, damageAssessment, photoBase64)}
                            className="text-[10px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-2 py-0.5 rounded transition cursor-pointer"
                            title="Re-analyze photo metadata and description to suggest category"
                          >
                            <Sparkles className="w-3 h-3 text-amber-500" />
                            <span>Auto-Suggest Category</span>
                          </button>
                        </div>
                      </div>

                      {/* Smart AI Category Suggestion Card */}
                      {categorySuggestion && (
                        <div className="p-3 bg-linear-to-r from-blue-50/90 via-indigo-50/70 to-slate-50 border border-blue-200 rounded-xl space-y-2 shadow-xs transition-all">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                                <Sparkles className="w-3 h-3" />
                              </div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-bold text-slate-800">
                                  {CATEGORY_META_INFO[categorySuggestion.suggestedCategory]?.label || categorySuggestion.suggestedCategory}
                                </span>
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-300">
                                  {categorySuggestion.confidence}% Match
                                </span>
                              </div>
                            </div>

                            {category !== categorySuggestion.suggestedCategory ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setCategory(categorySuggestion.suggestedCategory);
                                  setUserOverrodeCategory(false);
                                }}
                                className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-lg shadow-xs transition flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3 h-3" />
                                <span>Apply Suggestion</span>
                              </button>
                            ) : (
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md flex items-center gap-1 border border-emerald-200">
                                <Check className="w-3 h-3" />
                                <span>Auto-Applied</span>
                              </span>
                            )}
                          </div>

                          {/* Reasoning & Detected Signals */}
                          <p className="text-[11px] text-slate-600 leading-snug">
                            {categorySuggestion.reasoning}
                          </p>

                          {/* Candidate Category Pills for 1-Click Switching */}
                          {categorySuggestion.candidates && categorySuggestion.candidates.length > 1 && (
                            <div className="pt-1 border-t border-blue-100/80 flex items-center gap-1.5 flex-wrap">
                              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                                Likely Categories:
                              </span>
                              {categorySuggestion.candidates.map((candidate) => {
                                const isSelected = category === candidate.category;
                                return (
                                  <button
                                    key={candidate.category}
                                    type="button"
                                    onClick={() => {
                                      setCategory(candidate.category);
                                      setUserOverrodeCategory(true);
                                    }}
                                    className={`px-2 py-0.5 rounded text-[10px] font-semibold transition flex items-center gap-1 border cursor-pointer ${
                                      isSelected
                                        ? 'bg-blue-600 text-white border-blue-700 shadow-xs'
                                        : 'bg-white hover:bg-blue-100/60 text-slate-700 border-slate-200'
                                    }`}
                                  >
                                    <span>{candidate.label.split('/')[0].trim()}</span>
                                    <span className={`text-[9px] ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                                      {candidate.confidence}%
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      )}

                      <select
                        value={category}
                        onChange={(e) => {
                          setCategory(e.target.value as ReportCategory);
                          setUserOverrodeCategory(true);
                        }}
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                      >
                        <option value="pothole">Pothole / Road Surface Defect</option>
                        <option value="broken_light">Broken Streetlight / Dark Hazard</option>
                        <option value="water_leak">Water Main Leak / Flooding</option>
                        <option value="damaged_sidewalk">Damaged Sidewalk / Trip Hazard</option>
                        <option value="overflowing_waste">Overflowing Waste Bin / Litter</option>
                        <option value="traffic_signal">Traffic Signal Outage / Malfunction</option>
                        <option value="storm_drain">Clogged Storm Drain</option>
                        <option value="tree_hazard">Fallen Tree / Branch Hazard</option>
                        <option value="graffiti">Graffiti / Public Property Damage</option>
                        <option value="other">Other Public Works Issue</option>
                      </select>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5 flex-wrap gap-2">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                          Detailed Description & Hazards
                        </label>
                        <div className="flex items-center gap-2 flex-wrap">
                          {damageAssessment && (
                            <button
                              type="button"
                              onClick={() => {
                                setTitle(damageAssessment.suggestedTitle);
                                setDescription(damageAssessment.suggestedDescription);
                                setCategory(damageAssessment.category);
                              }}
                              className="text-[10px] font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                            >
                              <Sparkles className="w-3 h-3 text-amber-500" />
                              <span>Reset to AI Text</span>
                            </button>
                          )}

                          {/* Voice Dictation Language Dropdown */}
                          <div className="relative inline-flex items-center">
                            <select
                              value={speechLanguage}
                              onChange={(e) => {
                                setSpeechLanguage(e.target.value);
                                if (isListening) {
                                  stopVoiceDictation();
                                }
                              }}
                              className="text-[10px] bg-slate-100 border border-slate-300 rounded px-1.5 py-0.5 text-slate-700 font-medium focus:outline-none focus:border-blue-500 cursor-pointer"
                              title="Speech Recognition Language"
                            >
                              {SPEECH_LANG_OPTIONS.map((opt) => (
                                <option key={opt.code} value={opt.code}>
                                  {opt.nativeName} ({opt.code})
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Voice Dictation Main Button */}
                          <button
                            type="button"
                            onClick={() => toggleVoiceDictation('description')}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold shadow-xs transition active:scale-95 ${
                              isListening && targetSpeechField === 'description'
                                ? 'bg-red-600 hover:bg-red-700 text-white animate-pulse ring-2 ring-red-300'
                                : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200'
                            }`}
                          >
                            {isListening && targetSpeechField === 'description' ? (
                              <>
                                <Square className="w-3.5 h-3.5 fill-current" />
                                <span>Stop Listening</span>
                              </>
                            ) : (
                              <>
                                <Mic className="w-3.5 h-3.5 text-blue-600" />
                                <span>Voice Dictation</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Active Speech Recognition Visualizer & Live Transcription Box */}
                      {isListening && (
                        <div className="mb-2 p-3 bg-linear-to-r from-red-50 via-amber-50 to-blue-50 border border-red-200 rounded-xl shadow-xs space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
                              </span>
                              <span className="text-xs font-bold text-red-900 flex items-center gap-1.5">
                                <span>Recording voice input ({speechLanguage})...</span>
                                <span className="text-[10px] font-normal text-red-700 hidden sm:inline">Speak clearly into microphone</span>
                              </span>
                            </div>

                            {/* Audio Wave Visualizer Bars */}
                            <div className="flex items-center gap-0.5 h-4">
                              <span className="w-1 bg-red-500 rounded-full animate-bounce h-3"></span>
                              <span className="w-1 bg-red-600 rounded-full animate-bounce [animation-delay:0.15s] h-4"></span>
                              <span className="w-1 bg-red-500 rounded-full animate-bounce [animation-delay:0.3s] h-2"></span>
                              <span className="w-1 bg-red-600 rounded-full animate-bounce [animation-delay:0.45s] h-4"></span>
                              <span className="w-1 bg-red-500 rounded-full animate-bounce [animation-delay:0.6s] h-2.5"></span>
                            </div>
                          </div>

                          {/* Interim Transcription Real-Time Preview */}
                          <div className="bg-white/90 border border-red-200/80 rounded-lg p-2 text-xs">
                            {interimTranscript ? (
                              <p className="text-gray-900 italic flex items-center gap-1.5">
                                <span className="text-red-500 font-bold">🎙️</span>
                                <span>"{interimTranscript}"</span>
                              </p>
                            ) : (
                              <p className="text-gray-400 italic">Listening for speech... Describe the problem (location, size, traffic hazard)</p>
                            )}
                          </div>

                          <div className="flex items-center justify-between pt-0.5 text-[11px]">
                            <span className="text-slate-600">
                              Transcribing into: <strong className="text-slate-900">{targetSpeechField === 'title' ? 'Issue Title' : 'Incident Description'}</strong>
                            </span>
                            <button
                              type="button"
                              onClick={stopVoiceDictation}
                              className="px-2 py-0.5 bg-red-600 text-white font-semibold rounded text-[10px] hover:bg-red-700 transition"
                            >
                              Finish Speaking ⏹️
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Speech Error / Notice Banner */}
                      {speechError && (
                        <div className="mb-2 p-2.5 bg-amber-50 border border-amber-300 rounded-lg text-xs text-amber-900 flex items-start justify-between gap-2">
                          <div className="flex items-start gap-1.5">
                            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-bold">Microphone Voice Input Notice</p>
                              <p className="text-[11px] text-amber-800">{speechError}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSpeechError(null)}
                            className="text-amber-700 hover:text-amber-900 font-bold text-xs"
                          >
                            ✕
                          </button>
                        </div>
                      )}

                      <div className="relative">
                        <textarea
                          rows={3}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Describe the severity, depth, pedestrian dangers, or traffic impact... (Or click 'Voice Dictation' above to speak via microphone)"
                          className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:bg-white"
                        />
                        {description && (
                          <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1 px-1">
                            <span>{description.length} characters</span>
                            <button
                              type="button"
                              onClick={() => setDescription('')}
                              className="text-gray-400 hover:text-red-600 transition"
                            >
                              Clear text
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Visual Damage Assessment Diagnostic Card */}
                {isAssessingDamage && (
                  <div className="p-4 bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border-3 border-blue-200 border-t-blue-600 animate-spin flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-blue-900 flex items-center gap-2">
                        <span>Multimodal AI Vision Damage Diagnostic Running...</span>
                      </h4>
                      <p className="text-[11px] text-blue-700 mt-0.5">
                        Inspecting defect morphology, calculating depth & surface fracture area, evaluating traffic hazards, and preparing municipal routing.
                      </p>
                    </div>
                  </div>
                )}

                {damageAssessment && !isAssessingDamage && (
                  <div className="bg-linear-to-br from-slate-900 to-slate-950 text-white rounded-xl p-4.5 border border-slate-800 shadow-md space-y-3.5">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center gap-1 font-mono">
                            <Scan className="w-3 h-3 text-blue-400" />
                            <span>AI VISION DIAGNOSIS</span>
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                            {damageAssessment.confidence}% Confidence
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                            {damageAssessment.severity} Severity ({damageAssessment.severityScore}/10)
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white tracking-tight">
                          {damageAssessment.detectedDefect}
                        </h4>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">
                          Target Department
                        </span>
                        <span className="text-xs font-bold text-blue-300 block">
                          {damageAssessment.department}
                        </span>
                      </div>
                    </div>

                    {/* Technical Measurements & Affected Layer Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                      <div className="bg-slate-800/70 border border-slate-700/60 rounded-lg p-2.5">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                          Est. Depth
                        </span>
                        <span className="text-xs font-bold text-slate-100 font-mono mt-0.5 block">
                          {damageAssessment.estimatedDimensions.depthCm}
                        </span>
                      </div>
                      <div className="bg-slate-800/70 border border-slate-700/60 rounded-lg p-2.5">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                          Est. Area
                        </span>
                        <span className="text-xs font-bold text-slate-100 font-mono mt-0.5 block">
                          {damageAssessment.estimatedDimensions.areaSqMeters}
                        </span>
                      </div>
                      <div className="bg-slate-800/70 border border-slate-700/60 rounded-lg p-2.5">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                          Layer Impact
                        </span>
                        <span className="text-xs font-bold text-amber-300 truncate mt-0.5 block">
                          {damageAssessment.structuralLayerAffected}
                        </span>
                      </div>
                      <div className="bg-slate-800/70 border border-slate-700/60 rounded-lg p-2.5">
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                          Public Works Est.
                        </span>
                        <span className="text-xs font-bold text-emerald-400 font-mono mt-0.5 block">
                          ₹{damageAssessment.estimatedRepairCostINR.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Immediate Hazards & Safety Advisory */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-slate-800/80">
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-amber-400" />
                          <span>Immediate Observed Risks</span>
                        </span>
                        <ul className="space-y-1">
                          {damageAssessment.immediateHazards.slice(0, 2).map((hazard, i) => (
                            <li key={i} className="text-[11px] text-slate-300 flex items-start gap-1.5">
                              <span className="text-amber-400 mt-0.5">•</span>
                              <span>{hazard}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-amber-950/40 border border-amber-500/30 rounded-lg p-2.5 flex items-start gap-2">
                        <Shield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wider block">
                            Citizen Safety Advisory
                          </span>
                          <p className="text-[11px] text-amber-200/90 mt-0.5 leading-tight">
                            {damageAssessment.safetyAdvisory}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Next Step Action */}
              <div className="flex justify-end pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition"
                >
                  <span>Continue to Location</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Location Map & Pin Drop */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-900">Select Exact Issue Location</h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                      🇮🇳 India Jurisdiction Only
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    Click anywhere on the map or drag the pin marker within Indian municipal limits.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (navigator.geolocation) {
                        navigator.geolocation.getCurrentPosition(
                          (pos) => {
                            const userLat = pos.coords.latitude;
                            const userLng = pos.coords.longitude;
                            if (isWithinIndia(userLat, userLng)) {
                              setLocation((prev) => ({
                                ...prev,
                                lat: userLat,
                                lng: userLng,
                              }));
                              setGeoWarning(null);
                            } else {
                              const clamped = clampToIndia(userLat, userLng);
                              setLocation((prev) => ({
                                ...prev,
                                lat: 12.9716,
                                lng: 77.5946,
                                address: 'MG Road / Brigade Road Junction',
                                neighborhood: 'Bengaluru Central / BBMP',
                              }));
                              setGeoWarning('Your device GPS reports a location outside India. The platform has defaulted to Bengaluru Central.');
                            }
                          },
                          () => {
                            setGeoWarning('Unable to retrieve GPS. Please select from Indian metro presets or click the map.');
                          }
                        );
                      }
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 transition"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Use My GPS</span>
                  </button>
                </div>
              </div>

              {/* Geo warning alert if any */}
              {geoWarning && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs px-3.5 py-2 rounded-lg flex items-center justify-between">
                  <span>{geoWarning}</span>
                  <button type="button" onClick={() => setGeoWarning(null)} className="text-amber-900 font-bold text-xs ml-2">✕</button>
                </div>
              )}

              {/* Indian State & Settlement Navigation (Cities, Towns, Villages) */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                    <span>🇮🇳</span> Administrative Jurisdiction & Local Body
                  </span>
                  {/* Settlement Type filter */}
                  <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200 shadow-2xs">
                    {(['All', 'City', 'Town', 'Village'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setSelectedSettlementType(t);
                          const list = getSettlementsByState(selectedState, t);
                          if (list.length > 0) {
                            const first = list[0];
                            setSelectedSettlementId(first.id);
                            setSelectedCityName(first.name);
                            setLocation({
                              lat: first.lat,
                              lng: first.lng,
                              address: first.defaultNeighborhood,
                              neighborhood: `${first.administrativeBody} (${first.district})`,
                              landmark: `PIN ${first.defaultPincode}`,
                            });
                            setGeoWarning(null);
                          }
                        }}
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition ${
                          selectedSettlementType === t
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        {t === 'All' ? 'All' : t === 'City' ? '🏢 Cities' : t === 'Town' ? '🏛️ Towns' : '🌳 Villages'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                      1. State / Union Territory (36)
                    </label>
                    <select
                      value={selectedState}
                      onChange={(e) => {
                        const newState = e.target.value;
                        setSelectedState(newState);
                        const settlementsInNewState = getSettlementsByState(newState, selectedSettlementType);
                        if (settlementsInNewState.length > 0) {
                          const first = settlementsInNewState[0];
                          setSelectedSettlementId(first.id);
                          setSelectedCityName(first.name);
                          setLocation({
                            lat: first.lat,
                            lng: first.lng,
                            address: first.defaultNeighborhood,
                            neighborhood: `${first.administrativeBody} (${first.district})`,
                            landmark: `PIN ${first.defaultPincode}`,
                          });
                          setGeoWarning(null);
                        }
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      {getAllStates().map((stateName) => (
                        <option key={stateName} value={stateName}>
                          {stateName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                      2. City / Town / Gram Panchayat
                    </label>
                    <select
                      value={selectedSettlementId}
                      onChange={(e) => {
                        const sId = e.target.value;
                        setSelectedSettlementId(sId);
                        const settlements = getSettlementsByState(selectedState, selectedSettlementType);
                        const target = settlements.find((s) => s.id === sId) || INDIA_SETTLEMENTS.find((s) => s.id === sId);
                        if (target) {
                          setSelectedCityName(target.name);
                          setLocation({
                            lat: target.lat,
                            lng: target.lng,
                            address: target.defaultNeighborhood,
                            neighborhood: `${target.administrativeBody} (${target.district})`,
                            landmark: `PIN ${target.defaultPincode}`,
                          });
                          setGeoWarning(null);
                        }
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:border-blue-500"
                    >
                      {getSettlementsByState(selectedState, selectedSettlementType).map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.type === 'City' ? '🏢 ' : s.type === 'Town' ? '🏛️ ' : '🌳 '}
                          {s.name} — {s.administrativeBody} ({s.district})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Quick Preset Jumps (Metros, Historic Towns, Model Villages) */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider shrink-0">
                    🏢 Metro Cities:
                  </span>
                  {INDIA_SETTLEMENTS.filter((s) => s.populationTier === 'Metropolitan').slice(0, 7).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedState(c.state);
                        setSelectedSettlementId(c.id);
                        setSelectedCityName(c.name);
                        setLocation({
                          lat: c.lat,
                          lng: c.lng,
                          address: c.defaultNeighborhood,
                          neighborhood: `${c.administrativeBody} (${c.district})`,
                          landmark: `PIN ${c.defaultPincode}`,
                        });
                        setGeoWarning(null);
                      }}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200 shrink-0 transition"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider shrink-0">
                    🌳 Model & Heritage Villages:
                  </span>
                  {INDIA_SETTLEMENTS.filter((s) => s.type === 'Village').slice(0, 6).map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedState(v.state);
                        setSelectedSettlementId(v.id);
                        setSelectedCityName(v.name);
                        setLocation({
                          lat: v.lat,
                          lng: v.lng,
                          address: v.defaultNeighborhood,
                          neighborhood: `${v.administrativeBody} (${v.district})`,
                          landmark: `PIN ${v.defaultPincode}`,
                        });
                        setGeoWarning(null);
                      }}
                      className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 shrink-0 transition"
                    >
                      {v.name} ({v.state})
                    </button>
                  ))}
                </div>
              </div>

              {/* PROXIMITY RADAR ALERT BANNER (Step 2 Real-Time Check) */}
              {automatedProximityRadar.exactCategoryNearby.length > 0 ? (
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 rounded-xl p-3.5 space-y-2.5 shadow-sm animate-fadeIn">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5">
                      <div className="p-2 rounded-lg bg-amber-200/80 text-amber-900 shrink-0">
                        <AlertTriangle className="w-4 h-4 animate-bounce" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-amber-950 uppercase tracking-wide">
                            ⚠️ Active {category.replace('_', ' ').toUpperCase()} Report Detected
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-300">
                            {automatedProximityRadar.closestMatch?.distanceMeters}m from pin
                          </span>
                        </div>
                        <p className="text-xs text-amber-900 mt-0.5 font-medium">
                          An existing open ticket (#{automatedProximityRadar.closestMatch?.report.id}) is already recorded nearby:
                          <strong className="block text-amber-950 font-semibold truncate max-w-md">
                            &ldquo;{automatedProximityRadar.closestMatch?.report.title}&rdquo; &bull; {automatedProximityRadar.closestMatch?.report.location.address}
                          </strong>
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-amber-100 text-amber-800 border border-amber-200 whitespace-nowrap shrink-0">
                      👍 {automatedProximityRadar.closestMatch?.report.upvotes || 1} Waiting
                    </span>
                  </div>

                  {/* Fast Action Bar */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-amber-200/70 flex-wrap">
                    <button
                      type="button"
                      onClick={() => automatedProximityRadar.closestMatch && setInspectingDuplicateReport(automatedProximityRadar.closestMatch.report)}
                      className="text-xs font-semibold text-amber-900 hover:text-amber-950 flex items-center gap-1 hover:underline"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Existing Ticket Photos</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (automatedProximityRadar.closestMatch) {
                            setAcknowledgedDuplicateIds(prev => [...prev, automatedProximityRadar.closestMatch!.report.id]);
                            setConfirmedDifferentDefect(true);
                          }
                        }}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium text-amber-900 hover:bg-amber-100 border border-amber-300 transition"
                      >
                        Different Defect
                      </button>
                      <button
                        type="button"
                        onClick={() => automatedProximityRadar.closestMatch && handleUpvoteDuplicate(automatedProximityRadar.closestMatch.report.id)}
                        className="flex items-center gap-1 px-3 py-1 rounded-md text-xs font-bold text-white bg-amber-700 hover:bg-amber-800 shadow-xs transition"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Upvote & Boost Priority</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : automatedProximityRadar.totalNearbyCount > 0 ? (
                <div className="bg-blue-50/70 border border-blue-200 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs text-blue-900 gap-2">
                  <div className="flex items-center gap-2">
                    <Radio className="w-4 h-4 text-blue-600 shrink-0 animate-pulse" />
                    <span>
                      <strong>Vicinity Radar:</strong> {automatedProximityRadar.totalNearbyCount} other active municipal issue(s) within 400m (pins shown on map). No direct duplicate of &ldquo;{category.replace('_', ' ')}&rdquo;.
                    </span>
                  </div>
                  <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded border border-blue-200 shrink-0">
                    Radar Active
                  </span>
                </div>
              ) : (
                <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl px-3.5 py-2 flex items-center gap-2 text-xs text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>Vicinity Clear:</strong> No active duplicate reports found within 300m radius of your pin.
                  </span>
                </div>
              )}

              {/* Interactive Pin Map with Proximity Circle & Nearby Reports */}
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-xs relative">
                <CityMap
                  reports={[]}
                  nearbyReports={automatedProximityRadar.allNearby.map((m) => m.report)}
                  highlightCategory={category}
                  showProximityCircle={true}
                  proximityRadiusMeters={300}
                  interactivePinMode={true}
                  pinLocation={{ lat: location.lat, lng: location.lng }}
                  onPinChange={(loc) => {
                    const clamped = clampToIndia(loc.lat, loc.lng);
                    setLocation((prev) => ({
                      ...prev,
                      lat: clamped.lat,
                      lng: clamped.lng,
                    }));
                  }}
                  onSelectReport={(r) => setInspectingDuplicateReport(r)}
                  onUpvoteReport={(rId) => handleUpvoteDuplicate(rId)}
                  center={[location.lat, location.lng]}
                  zoom={15}
                  heightClass="h-[320px]"
                />
              </div>

              {/* Address inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Street Address / Landmark
                  </label>
                  <input
                    type="text"
                    value={location.address}
                    onChange={(e) => setLocation({ ...location, address: e.target.value })}
                    className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                    Municipal Ward / District
                  </label>
                  <input
                    type="text"
                    value={location.neighborhood}
                    onChange={(e) => setLocation({ ...location, neighborhood: e.target.value })}
                    className="w-full px-3.5 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 text-xs font-semibold transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleProceedToTriage}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition"
                >
                  <span>Run AI Triage & Duplicate Scan</span>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: AI Classification, Duplicate Detection & Final Details */}
          {step === 3 && (
            <div className="space-y-6">
              {isAnalyzing || isCheckingDuplicates ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin flex items-center justify-center"></div>
                    <Sparkles className="w-6 h-6 text-amber-500 absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Gemini AI Inspecting Report...</h3>
                    <p className="text-xs text-gray-500 mt-1 max-w-sm">
                      Running visual classification, safety hazard scoring, spatial duplicate proximity check, and department routing.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* DUPLICATE WARNING BANNER (Comprehensive proximity & AI duplicate check) */}
                  {(duplicateMatches.length > 0 || automatedProximityRadar.exactCategoryNearby.length > 0) && (
                    <div className="bg-amber-50/90 border-2 border-amber-300 rounded-xl p-4.5 space-y-3.5 shadow-sm">
                      {(() => {
                        const topDup = duplicateMatches[0] || (automatedProximityRadar.exactCategoryNearby[0] ? {
                          report: automatedProximityRadar.exactCategoryNearby[0].report,
                          distanceMeters: automatedProximityRadar.exactCategoryNearby[0].distanceMeters,
                          similarityScore: 92,
                          categoryMatch: true,
                          isHighConfidenceDuplicate: true,
                        } : null);

                        if (!topDup) return null;

                        return (
                          <>
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-start gap-3">
                                <div className="p-2.5 rounded-xl bg-amber-200 text-amber-900 shrink-0">
                                  <AlertTriangle className="w-5 h-5 animate-pulse" />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="text-sm font-bold text-amber-950">
                                      Active Municipal Ticket Already Exists Nearby!
                                    </h4>
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-300">
                                      {topDup.distanceMeters}m from your pin • {topDup.similarityScore}% Proximity Match
                                    </span>
                                  </div>
                                  <p className="text-xs text-amber-900 mt-1">
                                    Municipal crews may already have this issue recorded under Ticket{' '}
                                    <strong>#{topDup.report.id}</strong> at{' '}
                                    <strong>{topDup.report.location.address}</strong>. Upvoting aggregates citizen priority without flooding the dispatch board with duplicates.
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Existing Report Quick Preview Card */}
                            <div className="bg-white rounded-xl p-3.5 border border-amber-200 shadow-xs space-y-3">
                              <div className="flex items-center justify-between gap-3 flex-wrap">
                                <div className="flex items-center gap-3">
                                  {topDup.report.photoUrl && (
                                    <img
                                      src={topDup.report.photoUrl}
                                      alt="Existing report"
                                      className="w-14 h-14 rounded-lg object-cover border border-amber-200 shrink-0"
                                    />
                                  )}
                                  <div>
                                    <div className="text-xs font-bold text-gray-900">
                                      {topDup.report.title}
                                    </div>
                                    <div className="text-[11px] text-gray-600 flex items-center gap-2 mt-0.5 flex-wrap">
                                      <span className="font-mono font-semibold text-blue-700">
                                        #{topDup.report.id}
                                      </span>
                                      <span>•</span>
                                      <span className="text-amber-800 font-medium">
                                        {topDup.report.location.neighborhood}
                                      </span>
                                      <span>•</span>
                                      <span className="text-emerald-700 font-bold">
                                        {topDup.report.status.replace('_', ' ').toUpperCase()}
                                      </span>
                                      <span>•</span>
                                      <span className="font-semibold text-slate-800">
                                        👍 {topDup.report.upvotes} Citizens Waiting
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setInspectingDuplicateReport(topDup.report)}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition flex items-center gap-1"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                    <span>Inspect</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleUpvoteDuplicate(topDup.report.id)}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 shadow-xs transition"
                                  >
                                    <ThumbsUp className="w-3.5 h-3.5" />
                                    <span>Upvote Existing Ticket (+1)</span>
                                  </button>
                                </div>
                              </div>

                              {/* Separate Issue Toggle */}
                              <div className="pt-2 border-t border-amber-100 flex items-center justify-between text-xs">
                                <label className="flex items-center gap-2 cursor-pointer select-none text-slate-700">
                                  <input
                                    type="checkbox"
                                    checked={confirmedDifferentDefect}
                                    onChange={(e) => {
                                      setConfirmedDifferentDefect(e.target.checked);
                                      if (e.target.checked) {
                                        setAcknowledgedDuplicateIds(prev => [...prev, topDup.report.id]);
                                      }
                                    }}
                                    className="rounded text-blue-600 focus:ring-blue-500 w-3.5 h-3.5"
                                  />
                                  <span className="font-medium text-[11px]">
                                    I confirm this is a <strong>distinct / separate defect</strong> at this location and wish to submit a new ticket.
                                  </span>
                                </label>
                              </div>
                            </div>
                          </>
                        );
                      })()}
                    </div>
                  )}

                  {/* AI Triage & Severity Card */}
                  {aiClassified && (
                    <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 space-y-4 shadow-xs">
                      <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-blue-100 text-blue-600">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] uppercase font-bold text-blue-600 tracking-wider">
                              AI Automated Triage
                            </span>
                            <h4 className="text-sm font-bold text-gray-900">
                              {aiClassified.category.replace('_', ' ').toUpperCase()}
                            </h4>
                          </div>
                        </div>

                        {/* Severity Badge */}
                        <div className="text-right">
                          <span className="text-[10px] text-gray-500 block font-semibold">
                            Severity Score
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                              aiClassified.severity === 'Critical'
                                ? 'bg-red-100 text-red-700'
                                : aiClassified.severity === 'High'
                                ? 'bg-orange-100 text-orange-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            <Shield className="w-3.5 h-3.5" />
                            {aiClassified.severity} ({aiClassified.severityScore}/10)
                          </span>
                        </div>
                      </div>

                      {/* Hazard Breakdown Bars */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                        <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-xs">
                          <div className="text-[10px] text-gray-500 font-semibold mb-1">
                            Physical Hazard
                          </div>
                          <div className="text-sm font-bold text-gray-900">
                            {aiClassified.severityBreakdown.hazardScore}/10
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-amber-500 h-full rounded-full"
                              style={{ width: `${aiClassified.severityBreakdown.hazardScore * 10}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-xs">
                          <div className="text-[10px] text-gray-500 font-semibold mb-1">
                            Traffic Impact
                          </div>
                          <div className="text-sm font-bold text-gray-900">
                            {aiClassified.severityBreakdown.trafficImpact}/10
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-red-500 h-full rounded-full"
                              style={{ width: `${aiClassified.severityBreakdown.trafficImpact * 10}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-xs">
                          <div className="text-[10px] text-gray-500 font-semibold mb-1">
                            Pedestrian Risk
                          </div>
                          <div className="text-sm font-bold text-gray-900">
                            {aiClassified.severityBreakdown.pedestrianRisk}/10
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-purple-600 h-full rounded-full"
                              style={{ width: `${aiClassified.severityBreakdown.pedestrianRisk * 10}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="bg-white p-2.5 rounded-lg border border-gray-200 shadow-xs">
                          <div className="text-[10px] text-gray-500 font-semibold mb-1">
                            Structural Urgency
                          </div>
                          <div className="text-sm font-bold text-gray-900">
                            {aiClassified.severityBreakdown.structuralUrgency}/10
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                            <div
                              className="bg-blue-600 h-full rounded-full"
                              style={{ width: `${aiClassified.severityBreakdown.structuralUrgency * 10}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      {/* Reasoning */}
                      <p className="text-xs text-gray-700 bg-white p-3 rounded-lg border border-gray-200 shadow-xs italic">
                        "{aiClassified.severityBreakdown.reasoning}"
                      </p>

                      {/* Routing Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                        <div className="flex items-center gap-2 text-gray-700">
                          <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                          <span>
                            Department:{' '}
                            <strong className="text-gray-900">{aiClassified.department}</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-700">
                          <Clock className="w-4 h-4 text-green-600 shrink-0" />
                          <span>
                            SLA Window:{' '}
                            <strong className="text-gray-900">
                              {aiClassified.severity === 'Critical'
                                ? '12 Hours'
                                : aiClassified.severity === 'High'
                                ? '36 Hours'
                                : '96 Hours'}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Citizen Contact / Anonymous Options */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-gray-700">
                        Citizen Contact Preferences
                      </label>
                      <label className="flex items-center gap-2 text-xs text-gray-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isAnonymous}
                          onChange={(e) => setIsAnonymous(e.target.checked)}
                          className="rounded bg-white border-gray-300 text-blue-600 focus:ring-0"
                        />
                        <span>Submit Anonymously</span>
                      </label>
                    </div>

                    {!isAnonymous && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={reporterName}
                          onChange={(e) => setReporterName(e.target.value)}
                          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500"
                        />
                        <input
                          type="email"
                          placeholder="Email for SLA notifications"
                          value={reporterEmail}
                          onChange={(e) => setReporterEmail(e.target.value)}
                          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500"
                        />
                        <input
                          type="tel"
                          placeholder="Phone (Optional SMS alerts)"
                          value={reporterPhone}
                          onChange={(e) => setReporterPhone(e.target.value)}
                          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    )}
                  </div>

                  {/* Navigation & Submit */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 text-xs font-semibold transition"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmitReport}
                      disabled={isSubmitting}
                      className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-white font-semibold text-xs shadow-sm transition disabled:opacity-50 ${
                        isOnline
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'bg-amber-600 hover:bg-amber-700'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{isOnline ? 'Dispatching to City Works...' : 'Saving to Local Outbox...'}</span>
                        </>
                      ) : !isOnline ? (
                        <>
                          <UploadCloud className="w-4 h-4" />
                          <span>Save & Queue Offline</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Submit Official Report</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* STEP 4: Success & Tracking Code (Online Submission) */}
          {step === 4 && createdReport && (
            <div className="py-8 px-4 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-600 border border-green-200 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs uppercase font-bold text-green-700 tracking-wider">
                  Report Successfully Lodged
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">
                  Ticket #{createdReport.id}
                </h3>
                <p className="text-xs text-gray-500 mt-1.5 max-w-md mx-auto">
                  Your issue has been triaged by AI and routed directly to the{' '}
                  <strong className="text-gray-900">{createdReport.department}</strong> queue.
                </p>
              </div>

              {/* Tracking Reference Card */}
              <div className="max-w-md mx-auto bg-gray-50 p-4 rounded-xl border border-gray-200 text-left space-y-3 shadow-xs">
                <div className="flex items-center justify-between text-xs border-b border-gray-200 pb-2.5">
                  <span className="text-gray-500">Citizen Tracking PIN:</span>
                  <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                    {createdReport.trackingCode}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Target SLA Resolution:</span>
                  <span className="font-semibold text-gray-800">
                    {createdReport.sla.deadlineHours} Hours
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Assigned Severity:</span>
                  <span className="font-bold text-orange-600">
                    {createdReport.severity} ({createdReport.severityScore}/10)
                  </span>
                </div>
              </div>

              {/* Real-time SMS confirmation */}
              <div className="max-w-md mx-auto bg-blue-50/80 p-3.5 rounded-xl border border-blue-200 text-left flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <span>SMS Confirmation Dispatched</span>
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                        Delivered
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 font-mono">
                      Sent to: {createdReport.smsRecipientPhone || reporterPhone || '+91 98765 43210'}
                    </div>
                  </div>
                </div>

                {onOpenSmsSimulator && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenSmsSimulator(createdReport.id);
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-2xs transition shrink-0"
                  >
                    View on Phone
                  </button>
                )}
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs shadow-sm transition"
                >
                  Done & Return to City Portal
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success & Tracking Code (Offline Submission Queue) */}
          {step === 4 && createdOfflineReport && (
            <div className="py-8 px-4 text-center space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto shadow-sm">
                <UploadCloud className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs uppercase font-bold text-amber-700 tracking-wider">
                  Stored Safely in Local Outbox
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">
                  Offline Token: {createdOfflineReport.clientTrackingCode}
                </h3>
                <p className="text-xs text-gray-500 mt-1.5 max-w-md mx-auto">
                  Your report and photos have been cached on this device. As soon as you regain internet
                  connectivity, this ticket will automatically synchronize with municipal dispatch.
                </p>
              </div>

              {/* Offline Reference Card */}
              <div className="max-w-md mx-auto bg-gray-50 p-4 rounded-xl border border-gray-200 text-left space-y-3 shadow-xs">
                <div className="flex items-center justify-between text-xs border-b border-gray-200 pb-2.5">
                  <span className="text-gray-500">Offline Receipt PIN:</span>
                  <span className="font-mono font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                    {createdOfflineReport.clientTrackingCode}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Sync Strategy:</span>
                  <span className="font-semibold text-emerald-700 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Auto-Sync on Reconnect</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Estimated Severity:</span>
                  <span className="font-bold text-slate-800">
                    {createdOfflineReport.payload.severity} ({createdOfflineReport.payload.severityScore}/10)
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                {onOpenOfflineOutbox && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenOfflineOutbox();
                    }}
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-sm transition flex items-center gap-1.5"
                  >
                    <UploadCloud className="w-3.5 h-3.5" />
                    <span>View in Offline Outbox</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs shadow-sm transition"
                >
                  Done & Return to Portal
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Real-time Hardware Camera Capture Modal */}
      <CameraCaptureModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onPhotoCaptured={handlePhotoCaptured}
      />

      {/* Pre-Submission Duplicate Interception Modal */}
      {showPreSubmitDuplicateModal && automatedProximityRadar.criticalDuplicate && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-amber-200 animate-scaleUp space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-amber-100 text-amber-800 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-slate-900">
                  Potential Duplicate Issue Detected Nearby
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  A municipal report for <strong>{automatedProximityRadar.criticalDuplicate.report.category.replace('_', ' ')}</strong> is already open at{' '}
                  <strong>{automatedProximityRadar.criticalDuplicate.report.location.address}</strong> ({automatedProximityRadar.criticalDuplicate.distanceMeters}m from your pin).
                </p>
              </div>
            </div>

            {/* Quick Preview Card */}
            <div className="bg-amber-50/60 rounded-xl p-3.5 border border-amber-200 flex items-center gap-3">
              {automatedProximityRadar.criticalDuplicate.report.photoUrl && (
                <img
                  src={automatedProximityRadar.criticalDuplicate.report.photoUrl}
                  alt="Existing Ticket"
                  className="w-14 h-14 rounded-lg object-cover border border-amber-200 shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-slate-900 truncate">
                  {automatedProximityRadar.criticalDuplicate.report.title}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5 flex items-center gap-2">
                  <span>Ticket #{automatedProximityRadar.criticalDuplicate.report.id}</span>
                  <span>•</span>
                  <span className="font-semibold text-emerald-700">
                    {automatedProximityRadar.criticalDuplicate.report.status.toUpperCase()}
                  </span>
                  <span>•</span>
                  <span>👍 {automatedProximityRadar.criticalDuplicate.report.upvotes} citizens</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600">
              <strong>Upvoting</strong> helps city teams combine efforts, escalates priority rank, and prevents cluttering field crew dispatch routes.
            </p>

            <div className="flex flex-col gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => automatedProximityRadar.criticalDuplicate && handleUpvoteDuplicate(automatedProximityRadar.criticalDuplicate.report.id)}
                className="w-full py-2.5 px-4 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center gap-2"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>Upvote Existing Ticket #{automatedProximityRadar.criticalDuplicate.report.id} (Recommended)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setConfirmedDifferentDefect(true);
                  if (automatedProximityRadar.criticalDuplicate) {
                    setAcknowledgedDuplicateIds(prev => [...prev, automatedProximityRadar.criticalDuplicate!.report.id]);
                  }
                  setShowPreSubmitDuplicateModal(false);
                  executeActualSubmission();
                }}
                className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition"
              >
                It is a Separate Defect &mdash; Submit as New Ticket
              </button>

              <button
                type="button"
                onClick={() => setShowPreSubmitDuplicateModal(false)}
                className="w-full py-1.5 text-xs text-slate-500 hover:text-slate-700 transition"
              >
                Back to Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Duplicate Report Inspection Modal */}
      {inspectingDuplicateReport && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 animate-scaleUp space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold font-mono">
                  #{inspectingDuplicateReport.id}
                </span>
                <h4 className="text-sm font-bold text-slate-900">
                  Existing Municipal Report
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setInspectingDuplicateReport(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {inspectingDuplicateReport.photoUrl && (
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                <img
                  src={inspectingDuplicateReport.photoUrl}
                  alt={inspectingDuplicateReport.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div>
              <h4 className="text-sm font-bold text-slate-900">
                {inspectingDuplicateReport.title}
              </h4>
              <p className="text-xs text-slate-600 mt-1">
                {inspectingDuplicateReport.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-500 block">Category</span>
                <span className="font-bold text-slate-800 capitalize">
                  {inspectingDuplicateReport.category.replace('_', ' ')}
                </span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-500 block">Status</span>
                <span className="font-bold text-emerald-700 capitalize">
                  {inspectingDuplicateReport.status.replace('_', ' ')}
                </span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-500 block">Location</span>
                <span className="font-medium text-slate-800 truncate block">
                  {inspectingDuplicateReport.location.address}
                </span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-[10px] font-semibold text-slate-500 block">Citizen Upvotes</span>
                <span className="font-bold text-blue-700">
                  👍 {inspectingDuplicateReport.upvotes} Upvotes
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setInspectingDuplicateReport(null)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  handleUpvoteDuplicate(inspectingDuplicateReport.id);
                  setInspectingDuplicateReport(null);
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm transition flex items-center gap-1.5"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Upvote This Issue (+1)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
