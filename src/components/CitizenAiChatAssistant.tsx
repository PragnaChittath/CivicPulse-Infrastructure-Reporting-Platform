import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  X,
  Send,
  MapPin,
  Building2,
  Volume2,
  VolumeX,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  RotateCcw,
  Minimize2,
  Maximize2,
  ChevronRight,
  Shield,
  Layers,
  ArrowRight,
  Loader2,
  Wrench,
  Navigation,
  Search,
  ExternalLink,
  ChevronDown,
  Info,
  Calendar,
  IndianRupee,
  Mic,
  MicOff,
  Copy,
  Check,
} from 'lucide-react';
import {
  AIChatMessage,
  AIChatAction,
  MunicipalProject,
  ReportCategory,
  IndiaSettlement,
} from '../types';
import {
  INDIA_SETTLEMENTS,
  INDIA_STATES_DATA,
  getAllStates,
  getSettlementsByState,
} from '../utils/indiaGeo';
import { MUNICIPAL_PROJECTS_DATA } from '../data/municipalProjects';

interface CitizenAiChatAssistantProps {
  isOpen: boolean;
  onToggleOpen: () => void;
  onOpenReportWizard: (prefill?: {
    category?: ReportCategory;
    title?: string;
    description?: string;
  }) => void;
  onOpenTrackModal: (trackingCode?: string) => void;
  activeSettlement?: IndiaSettlement;
  onSelectSettlement?: (settlement: IndiaSettlement) => void;
}

const DEFAULT_SETTLEMENT =
  INDIA_SETTLEMENTS.find((s) => s.id === 'ka-bengaluru') || INDIA_SETTLEMENTS[0];

const INITIAL_MESSAGES: AIChatMessage[] = [
  {
    id: 'msg-welcome',
    sender: 'assistant',
    text: `Namaste! I am your **CivicPulse Nagarik AI Assistant**.\n\nI can help you with:\n• 📸 **Filing Civic Reports:** Step-by-step guidance on potholes, water leaks, streetlights, and waste with automatic AI scoring.\n• 🚧 **Real-Time Municipal Works:** Live updates on ongoing road white-topping, stormwater drains, and capital projects in your ward.\n• ⏱️ **SLA Timelines & Accountability:** Resolution targets (12h to 96h) and penalty escalations.\n• 📱 **SMS Tracking:** How to track grievances with your 4-digit PIN.\n\nHow can I help you today?`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    suggestedActions: [
      { label: 'Report a Civic Issue', actionType: 'open_report_wizard' },
      { label: 'Explore Active Public Works', actionType: 'view_projects' },
      { label: 'Track Existing Grievance', actionType: 'track_ticket' },
    ],
    suggestedFollowUps: [
      '🚧 What municipal projects are active near me?',
      '📸 How do I report a pothole on my road?',
      '⏱️ What are the SLA repair time limits?',
      '💧 Any water pipeline maintenance today?',
    ],
  },
];

export const CitizenAiChatAssistant: React.FC<CitizenAiChatAssistantProps> = ({
  isOpen,
  onToggleOpen,
  onOpenReportWizard,
  onOpenTrackModal,
  activeSettlement = DEFAULT_SETTLEMENT,
  onSelectSettlement,
}) => {
  const [messages, setMessages] = useState<AIChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Settlement location context
  const [currentSettlement, setCurrentSettlement] = useState<IndiaSettlement>(activeSettlement);
  const [isLocationSelectorOpen, setIsLocationSelectorOpen] = useState(false);
  const [locSearchState, setLocSearchState] = useState(activeSettlement.state || 'Karnataka');
  const [locSearchQuery, setLocSearchQuery] = useState('');

  // Audio / Speech Synthesis state
  const [isTtsSpeaking, setIsTtsSpeaking] = useState(false);
  const [isTtsMuted, setIsTtsMuted] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  // Speech Recognition (Mic)
  const [isListening, setIsListening] = useState(false);
  const speechRecognitionRef = useRef<any>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Sync settlement if parent changes
  useEffect(() => {
    if (activeSettlement) {
      setCurrentSettlement(activeSettlement);
      setLocSearchState(activeSettlement.state);
    }
  }, [activeSettlement]);

  // Count active municipal projects for current city
  const activeProjectsCount = MUNICIPAL_PROJECTS_DATA.filter(
    (p) =>
      p.state.toLowerCase() === currentSettlement.state.toLowerCase() ||
      p.cityOrSettlement.toLowerCase() === currentSettlement.name.toLowerCase()
  ).length;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      speechRecognitionRef.current = recognition;
    }
  }, []);

  const handleToggleListening = () => {
    if (!speechRecognitionRef.current) {
      alert('Voice dictation is not supported on this browser. You can type your question.');
      return;
    }
    if (isListening) {
      speechRecognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        speechRecognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        setIsListening(false);
      }
    }
  };

  // Text-To-Speech Playback
  const handleSpeakText = (text: string) => {
    if (!window.speechSynthesis) return;

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsTtsSpeaking(false);
      return;
    }

    if (isTtsMuted) return;

    // Clean markdown symbols for cleaner speech
    const cleanText = text
      .replace(/[#*_`~[\]()]/g, '')
      .replace(/•/g, '')
      .replace(/₹/g, 'Rupees ');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = 'en-IN';

    utterance.onstart = () => setIsTtsSpeaking(true);
    utterance.onend = () => setIsTtsSpeaking(false);
    utterance.onerror = () => setIsTtsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Send message handler
  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMessage: AIChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/citizen-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          messages: messages.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            content: m.text,
          })),
          location: {
            state: currentSettlement.state,
            city: currentSettlement.name,
            neighborhood: currentSettlement.defaultNeighborhood,
            lat: currentSettlement.lat,
            lng: currentSettlement.lng,
          },
        }),
      });

      const data = await response.json();

      const assistantMessage: AIChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'I am here to assist you with municipal public works and reporting.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: data.suggestedActions || [],
        matchedProjects: data.matchedProjects || [],
        suggestedFollowUps: data.suggestedFollowUps || [],
      };

      setMessages((prev) => [...prev, assistantMessage]);

      // Auto speak if not muted and short
      if (!isTtsMuted && assistantMessage.text.length < 300) {
        handleSpeakText(assistantMessage.text);
      }
    } catch (err) {
      console.error('Error in citizen AI chat:', err);
      const fallbackMessage: AIChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: `I am ready to help you with civic issues in **${currentSettlement.name}, ${currentSettlement.state}**!\n\n• Click **Report Issue** to upload a photo and start triage.\n• Inquire about ongoing municipal road & water works.\n• Track an existing grievance ticket with your 4-digit PIN.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: [
          { label: 'Report a Civic Issue', actionType: 'open_report_wizard' },
          { label: 'Track Existing Grievance', actionType: 'track_ticket' },
        ],
        suggestedFollowUps: [
          'Show active road projects in my city',
          'How do I track my grievance ticket?',
        ],
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionClick = (action: AIChatAction) => {
    if (action.actionType === 'open_report_wizard') {
      onOpenReportWizard({
        category: action.prefillCategory,
        title: action.prefillTitle,
        description: action.prefillDescription,
      });
    } else if (action.actionType === 'track_ticket') {
      onOpenTrackModal(action.trackingCode);
    } else if (action.actionType === 'view_projects') {
      handleSendMessage(`Show me all active municipal infrastructure projects in ${currentSettlement.name}`);
    } else if (action.actionType === 'jump_location' && action.settlementId) {
      const match = INDIA_SETTLEMENTS.find((s) => s.id === action.settlementId);
      if (match) {
        setCurrentSettlement(match);
        if (onSelectSettlement) onSelectSettlement(match);
      }
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const handleSelectSettlementInternal = (s: IndiaSettlement) => {
    setCurrentSettlement(s);
    if (onSelectSettlement) onSelectSettlement(s);
    setIsLocationSelectorOpen(false);

    // Send an automatic contextual update into chat
    const updateMsg: AIChatMessage = {
      id: `sys-${Date.now()}`,
      sender: 'assistant',
      text: `📍 Location context updated to **${s.name} (${s.type}), ${s.state}** (${s.administrativeBody}).\n\nI can now provide localized project updates, ward office guidance, and grievance routing for this jurisdiction!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        { label: `View Projects in ${s.name}`, actionType: 'view_projects' },
        { label: `Report Defect in ${s.name}`, actionType: 'open_report_wizard' },
      ],
      suggestedFollowUps: [
        `What projects are ongoing in ${s.name}?`,
        `How do I file a water leak in ${s.name}?`,
        `What is the local municipal office for ${s.name}?`,
      ],
    };
    setMessages((prev) => [...prev, updateMsg]);
  };

  // Filter settlements in dropdown
  const filteredSettlements = getSettlementsByState(locSearchState).filter(
    (s) =>
      s.name.toLowerCase().includes(locSearchQuery.toLowerCase()) ||
      s.district.toLowerCase().includes(locSearchQuery.toLowerCase())
  );

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. FLOATING LAUNCHER BUTTON (ALWAYS VISIBLE WHEN CLOSED OR MINIMIZED) */}
      {/* ========================================================================= */}
      {(!isOpen || isMinimized) && (
        <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
          {/* Quick Context Pill */}
          <button
            onClick={() => {
              if (isMinimized) setIsMinimized(false);
              else onToggleOpen();
            }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 bg-white/95 backdrop-blur-md text-gray-800 rounded-full shadow-lg border border-blue-200/80 hover:border-blue-400 hover:shadow-xl transition-all duration-200 text-xs font-semibold group cursor-pointer"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-gray-600 font-medium">📍 {currentSettlement.name}</span>
            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold">
              {activeProjectsCount} Works
            </span>
            <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform">
              Ask AI &rarr;
            </span>
          </button>

          {/* Main Circular Floating Action Button */}
          <button
            id="citizen-ai-fab-button"
            onClick={() => {
              if (isMinimized) setIsMinimized(false);
              else onToggleOpen();
            }}
            className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-blue-700 via-indigo-600 to-sky-500 text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center border-2 border-white/80 cursor-pointer group"
            title="Open CivicPulse Citizen AI Assistant"
            aria-label="Open CivicPulse Citizen AI Assistant"
          >
            <div className="absolute inset-0 rounded-full bg-blue-400 opacity-20 animate-pulse"></div>
            <Sparkles className="w-6 h-6 text-amber-300 animate-spin-slow group-hover:scale-110 transition-transform" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
            </div>
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. EXPANDED FLOATING AI CHAT WINDOW */}
      {/* ========================================================================= */}
      {isOpen && !isMinimized && (
        <div
          className={`fixed z-50 transition-all duration-200 ${
            isExpanded
              ? 'inset-4 md:inset-8 w-auto h-auto'
              : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[460px] md:w-[500px] h-[640px] max-h-[88vh]'
          } bg-white rounded-2xl shadow-2xl border border-gray-200/90 flex flex-col overflow-hidden animate-in fade-in zoom-in-95`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white px-4 py-3.5 flex items-center justify-between shadow-md select-none">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-blue-500 p-0.5 shadow-md flex-shrink-0">
                <div className="w-full h-full bg-blue-950 rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-amber-300" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm leading-tight text-white tracking-wide">
                    Nagarik AI Assistant
                  </h3>
                  <span className="px-1.5 py-0.2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold rounded">
                    LIVE
                  </span>
                </div>
                <p className="text-[11px] text-blue-200/80 leading-none mt-0.5">
                  Municipal Reporting & Real-Time Projects Advisor
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Voice TTS Toggle */}
              <button
                onClick={() => {
                  setIsTtsMuted(!isTtsMuted);
                  if (window.speechSynthesis) window.speechSynthesis.cancel();
                }}
                className={`p-1.5 rounded-lg transition-colors ${
                  isTtsMuted
                    ? 'text-gray-400 hover:text-gray-200 hover:bg-white/10'
                    : 'text-amber-300 bg-white/10 hover:bg-white/20'
                }`}
                title={isTtsMuted ? 'Unmute AI Voice Readout' : 'Mute AI Voice Readout'}
              >
                {isTtsMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Expand / Maximize Toggle */}
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors hidden sm:block"
                title={isExpanded ? 'Restore window size' : 'Expand window'}
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Minimize to Floating Button */}
              <button
                onClick={() => setIsMinimized(true)}
                className="p-1.5 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Minimize chat"
              >
                <ChevronDown className="w-4 h-4" />
              </button>

              {/* Close Button */}
              <button
                onClick={onToggleOpen}
                className="p-1.5 text-gray-300 hover:text-white hover:bg-red-500/80 rounded-lg transition-colors"
                title="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Active Jurisdiction & Location Context Bar */}
          <div className="bg-blue-50/90 border-b border-blue-100 px-4 py-2 flex items-center justify-between text-xs text-blue-900">
            <div className="flex items-center gap-2 overflow-hidden">
              <MapPin className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
              <span className="font-semibold truncate">
                {currentSettlement.name}, {currentSettlement.state}
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-[11px] text-blue-700 bg-blue-100/80 px-1.5 py-0.5 rounded font-medium flex-shrink-0">
                {currentSettlement.type}
              </span>
            </div>

            <button
              onClick={() => setIsLocationSelectorOpen(!isLocationSelectorOpen)}
              className="text-[11px] font-bold text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-0.5 flex-shrink-0 cursor-pointer"
            >
              <span>Change Location</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>

          {/* Dropdown Location Switcher Drawer */}
          {isLocationSelectorOpen && (
            <div className="bg-white border-b border-gray-200 p-3 shadow-md z-10 animate-in slide-in-from-top-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-gray-700">Select City / Town / Village:</span>
                <button
                  onClick={() => setIsLocationSelectorOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-2">
                <div>
                  <label className="text-[10px] font-semibold text-gray-500 uppercase block mb-1">
                    State / UT:
                  </label>
                  <select
                    value={locSearchState}
                    onChange={(e) => setLocSearchState(e.target.value)}
                    className="w-full text-xs border border-gray-300 rounded-md p-1.5 bg-white text-gray-800"
                  >
                    {getAllStates().map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-gray-500 uppercase block mb-1">
                    Search Name:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Indiranagar..."
                      value={locSearchQuery}
                      onChange={(e) => setLocSearchQuery(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded-md p-1.5 pl-6 bg-white text-gray-800"
                    />
                    <Search className="w-3 h-3 text-gray-400 absolute left-2 top-2.5" />
                  </div>
                </div>
              </div>

              <div className="max-h-36 overflow-y-auto space-y-1 pr-1 border-t border-gray-100 pt-2">
                {filteredSettlements.length === 0 ? (
                  <div className="text-xs text-gray-400 text-center py-2">
                    No matching settlements found.
                  </div>
                ) : (
                  filteredSettlements.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => handleSelectSettlementInternal(s)}
                      className={`w-full text-left px-2.5 py-1.5 rounded text-xs flex items-center justify-between transition-colors ${
                        s.id === currentSettlement.id
                          ? 'bg-blue-600 text-white font-semibold'
                          : 'hover:bg-gray-100 text-gray-800'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <span>{s.name}</span>
                        <span
                          className={`text-[10px] px-1 py-0.2 rounded ${
                            s.id === currentSettlement.id
                              ? 'bg-blue-700 text-blue-100'
                              : 'bg-gray-200 text-gray-600'
                          }`}
                        >
                          {s.type}
                        </span>
                      </div>
                      <span className="text-[10px] opacity-80">{s.district}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Chat Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} group`}
                >
                  <div
                    className={`max-w-[90%] sm:max-w-[85%] rounded-2xl p-3.5 shadow-sm text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-gray-200/80 rounded-bl-none'
                    }`}
                  >
                    {/* Assistant Message Header */}
                    {!isUser && (
                      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-gray-100 text-[11px] text-gray-500">
                        <div className="flex items-center gap-1.5 font-bold text-blue-900">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                          <span>CivicPulse Nagarik AI</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleSpeakText(msg.text)}
                            className="text-gray-400 hover:text-blue-600 transition-colors"
                            title="Read out message"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleCopyText(msg.id, msg.text)}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                            title="Copy text"
                          >
                            {copiedMsgId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Formatted Text Content */}
                    <div className="whitespace-pre-line break-words space-y-2">
                      {msg.text.split('\n\n').map((paragraph, pIdx) => (
                        <p key={pIdx}>
                          {paragraph.split('**').map((chunk, cIdx) =>
                            cIdx % 2 === 1 ? (
                              <strong key={cIdx} className={isUser ? 'text-blue-100' : 'text-gray-900 font-bold'}>
                                {chunk}
                              </strong>
                            ) : (
                              chunk
                            )
                          )}
                        </p>
                      ))}
                    </div>

                    {/* Matched Real-Time Municipal Projects Cards */}
                    {msg.matchedProjects && msg.matchedProjects.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-100 space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-bold text-gray-700">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-blue-600" />
                            Ongoing Municipal Public Works:
                          </span>
                          <span className="text-blue-600 font-semibold">
                            {msg.matchedProjects.length} Active
                          </span>
                        </div>

                        {msg.matchedProjects.map((project) => (
                          <div
                            key={project.id}
                            className="bg-slate-50 rounded-xl p-3 border border-slate-200/90 hover:border-blue-300 transition-all text-xs text-gray-800 shadow-sm"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-100/80 px-1.5 py-0.5 rounded">
                                  {project.projectCode}
                                </span>
                                <h4 className="font-bold text-gray-900 mt-1 text-xs">
                                  {project.title}
                                </h4>
                              </div>
                              <span
                                className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                                  project.status === 'Near Completion' || project.status === 'Testing / Finishing'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {project.status}
                              </span>
                            </div>

                            <div className="mt-1.5 text-[11px] text-gray-600">
                              <span>📍 {project.location.address}</span>
                              <div className="text-[10px] text-gray-500 mt-0.5 font-medium">
                                Dept: {project.department}
                              </div>
                            </div>

                            {/* Progress bar */}
                            <div className="mt-2">
                              <div className="flex items-center justify-between text-[10px] font-semibold text-gray-600 mb-1">
                                <span>Progress</span>
                                <span className="text-blue-700 font-bold">
                                  {project.progressPercentage}%
                                </span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                                <div
                                  className="bg-gradient-to-r from-blue-600 to-emerald-500 h-full rounded-full transition-all duration-500"
                                  style={{ width: `${project.progressPercentage}%` }}
                                ></div>
                              </div>
                            </div>

                            {/* Key Stats Row */}
                            <div className="grid grid-cols-2 gap-2 mt-2.5 pt-2 border-t border-gray-200/60 text-[10px]">
                              <div>
                                <span className="text-gray-500 block">Sanctioned Budget:</span>
                                <span className="font-bold text-gray-800 flex items-center">
                                  <IndianRupee className="w-3 h-3 text-gray-500 inline" />
                                  {project.budgetDisplay.replace('₹', '').trim()}
                                </span>
                              </div>
                              <div>
                                <span className="text-gray-500 block">Target Completion:</span>
                                <span className="font-bold text-gray-800">
                                  {new Date(project.targetCompletionDate).toLocaleDateString('en-IN', {
                                    month: 'short',
                                    year: 'numeric',
                                  })}
                                </span>
                              </div>
                            </div>

                            {/* Traffic / Service Advisory Banner */}
                            {project.trafficOrServiceAdvisory && (
                              <div className="mt-2.5 p-2 bg-amber-50 border border-amber-200/80 rounded-lg text-[11px] text-amber-900 flex items-start gap-1.5">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                                <div className="leading-tight">
                                  <span className="font-bold">Citizen Advisory: </span>
                                  {project.trafficOrServiceAdvisory}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Interactive Action Buttons */}
                    {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-gray-100 flex flex-wrap gap-2">
                        {msg.suggestedActions.map((action, aIdx) => (
                          <button
                            key={aIdx}
                            onClick={() => handleActionClick(action)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 rounded-lg font-bold text-xs transition-colors border border-blue-200/80 cursor-pointer shadow-xs"
                          >
                            {action.actionType === 'open_report_wizard' && <Wrench className="w-3.5 h-3.5" />}
                            {action.actionType === 'track_ticket' && <Search className="w-3.5 h-3.5" />}
                            {action.actionType === 'view_projects' && <Building2 className="w-3.5 h-3.5" />}
                            <span>{action.label}</span>
                            <ArrowRight className="w-3 h-3 ml-0.5" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Timestamp */}
                  <span className="text-[10px] text-gray-400 mt-1 px-1">{msg.timestamp}</span>
                </div>
              );
            })}

            {/* AI Typing / Loading Indicator */}
            {isLoading && (
              <div className="flex items-start gap-2 animate-pulse">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center flex-shrink-0 font-bold text-xs">
                  AI
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-none p-3.5 shadow-sm text-xs text-gray-600 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                  <span>Consulting Municipal Public Works Database & City Charter...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Suggestions Bar */}
          {messages.length > 0 && (
            <div className="bg-white border-t border-gray-100 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1 flex-shrink-0">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Suggestions:
              </span>
              {messages[messages.length - 1]?.suggestedFollowUps?.map((pill, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(pill)}
                  disabled={isLoading}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 text-gray-700 hover:text-blue-700 border border-gray-200/80 rounded-full text-xs whitespace-nowrap transition-colors flex-shrink-0 cursor-pointer"
                >
                  {pill}
                </button>
              ))}
            </div>
          )}

          {/* Footer Input Area */}
          <div className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
            {/* Voice Dictation (Mic) */}
            <button
              onClick={handleToggleListening}
              className={`p-2.5 rounded-xl border transition-colors ${
                isListening
                  ? 'bg-red-50 text-red-600 border-red-300 animate-pulse'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
              title={isListening ? 'Stop voice recording' : 'Dictate question via voice'}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Main Text Input */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={`Ask about potholes, water leaks, or road works in ${currentSettlement.name}...`}
              disabled={isLoading}
              className="flex-1 text-xs sm:text-sm bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-gray-900 transition-all"
            />

            {/* Send Button */}
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim() || isLoading}
              className="p-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl shadow-sm transition-all cursor-pointer flex-shrink-0"
              title="Send query"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
