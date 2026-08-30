import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Camera,
  X,
  RefreshCw,
  Zap,
  ZapOff,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Maximize2,
  Timer,
  Scan,
  Shield,
  Upload,
} from 'lucide-react';

interface CameraCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPhotoCaptured: (base64Photo: string) => void;
}

export const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({
  isOpen,
  onClose,
  onPhotoCaptured,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraState, setCameraState] = useState<'requesting' | 'ready' | 'error' | 'captured'>('requesting');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [isTorchOn, setIsTorchOn] = useState(false);
  const [hasTorchSupport, setHasTorchSupport] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [timerSetting, setTimerSetting] = useState<0 | 3>(0);
  const [isShutterFlashing, setIsShutterFlashing] = useState(false);
  const [resolutionInfo, setResolutionInfo] = useState<string>('');

  // Synthesize camera shutter audio using Web Audio API
  const playShutterSound = useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const audioCtx = new AudioContextClass();

      // Click burst
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.09);
    } catch {
      // Audio not permitted or supported; silent fallback
    }
  }, []);

  // Stop current active media stream
  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  // Start camera stream with optimal constraints
  const startCamera = useCallback(async () => {
    stopStream();
    setCameraState('requesting');
    setErrorMessage(null);
    setCapturedPhoto(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState('error');
      setErrorMessage('Camera access is not supported on this browser or platform.');
      return;
    }

    try {
      const constraints: MediaStreamConstraints = {
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play().catch(() => {});
          if (videoRef.current) {
            setResolutionInfo(`${videoRef.current.videoWidth} × ${videoRef.current.videoHeight} HD`);
          }
          setCameraState('ready');
        };
      }

      // Check for torch capability on track
      const videoTrack = stream.getVideoTracks()[0];
      if (videoTrack) {
        const capabilities = videoTrack.getCapabilities?.() as any;
        if (capabilities && 'torch' in capabilities) {
          setHasTorchSupport(true);
        } else {
          setHasTorchSupport(false);
        }
      }
    } catch (err: any) {
      console.warn('Camera stream request failed:', err);
      setCameraState('error');
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setErrorMessage('Camera permission was denied. Please allow camera access in your browser address bar.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setErrorMessage('No camera hardware was detected on this device.');
      } else if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
        setErrorMessage('Camera is currently in use by another application.');
      } else {
        setErrorMessage(`Unable to connect to camera: ${err.message || 'Unknown device error'}`);
      }
    }
  }, [facingMode, stopStream]);

  // Toggle Torch/Flashlight
  const toggleTorch = async () => {
    if (!streamRef.current) return;
    const track = streamRef.current.getVideoTracks()[0];
    if (track) {
      try {
        const nextState = !isTorchOn;
        await track.applyConstraints({
          advanced: [{ torch: nextState } as any],
        });
        setIsTorchOn(nextState);
      } catch (err) {
        console.warn('Failed to toggle torch:', err);
      }
    }
  };

  // Flip camera (environment/user)
  const toggleCameraFacing = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  // Capture frame from video to canvas
  const performCapture = useCallback(() => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // If front camera, mirror horizontally for natural feel
    if (facingMode === 'user') {
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
    }

    ctx.drawImage(video, 0, 0, width, height);

    // Reset transform
    if (facingMode === 'user') {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    // Add optional timestamp watermark in corner
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.fillRect(16, height - 48, 380, 36);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px monospace';
    const now = new Date().toLocaleString('en-IN', { timeZoneName: 'short' });
    ctx.fillText(`CIVICPULSE EVIDENCE • ${now}`, 24, height - 25);

    const base64 = canvas.toDataURL('image/jpeg', 0.92);
    setCapturedPhoto(base64);
    setCameraState('captured');

    // Trigger visual flash & audio
    setIsShutterFlashing(true);
    playShutterSound();
    setTimeout(() => setIsShutterFlashing(false), 200);

    // Stop video tracks to save battery while reviewing
    stopStream();
  }, [facingMode, playShutterSound, stopStream]);

  // Initiate capture (with countdown if set)
  const handleShutterClick = () => {
    if (timerSetting > 0) {
      setCountdown(timerSetting);
      let remaining = timerSetting;
      const interval = setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          clearInterval(interval);
          setCountdown(null);
          performCapture();
        } else {
          setCountdown(remaining);
        }
      }, 1000);
    } else {
      performCapture();
    }
  };

  // Retake photo
  const handleRetake = () => {
    setCapturedPhoto(null);
    startCamera();
  };

  // Confirm photo and send to parent
  const handleConfirmPhoto = () => {
    if (capturedPhoto) {
      onPhotoCaptured(capturedPhoto);
      onClose();
    }
  };

  // Manage camera lifecycle with modal open state
  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopStream();
      setCapturedPhoto(null);
      setCountdown(null);
    }
    return () => {
      stopStream();
    };
  }, [isOpen, startCamera, stopStream]);

  // Handle fallback file upload if camera fails
  const handleFallbackFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const base64 = ev.target?.result as string;
        setCapturedPhoto(base64);
        setCameraState('captured');
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="camera-capture-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-2xl bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Shutter Visual Flash Screen Overlay */}
        {isShutterFlashing && (
          <div className="absolute inset-0 bg-white z-50 pointer-events-none transition-opacity duration-150 opacity-90" />
        )}

        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800 text-white z-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600/30 border border-blue-500/40 text-blue-400 flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-wide uppercase text-slate-100">
                  Real-Time Hardware Camera
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                  Live Stream
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Position damage inside viewfinder for instant AI assessment
              </p>
            </div>
          </div>

          <button
            id="btn-close-camera-modal"
            onClick={() => {
              stopStream();
              onClose();
            }}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
            aria-label="Close Camera"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewfinder Main Stage */}
        <div className="relative flex-1 bg-black flex items-center justify-center min-h-[360px] sm:min-h-[440px] overflow-hidden">
          {/* Offscreen Canvas for Snapshot */}
          <canvas ref={canvasRef} className="hidden" />

          {/* Active Live Video Stream */}
          {cameraState !== 'captured' && (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover max-h-[500px] ${
                facingMode === 'user' ? 'scale-x-[-1]' : ''
              }`}
            />
          )}

          {/* Captured Still Preview */}
          {cameraState === 'captured' && capturedPhoto && (
            <div className="relative w-full h-full max-h-[500px] flex items-center justify-center bg-black">
              <img
                src={capturedPhoto}
                alt="Captured infrastructure defect"
                className="w-full h-full object-contain max-h-[500px]"
              />
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-md text-[11px] font-semibold text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Photo Acquired • Ready for AI Damage Scan</span>
              </div>
            </div>
          )}

          {/* Loading / Requesting Spinner */}
          {cameraState === 'requesting' && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 z-30">
              <div className="w-12 h-12 rounded-full border-3 border-blue-500 border-t-transparent animate-spin mb-3" />
              <p className="text-xs font-semibold text-white">Connecting to Camera Hardware...</p>
              <p className="text-[11px] text-slate-400 mt-1 max-w-xs">
                Requesting hardware video permissions. Please allow camera prompt if asked.
              </p>
            </div>
          )}

          {/* Camera Error Screen */}
          {cameraState === 'error' && (
            <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center text-center p-6 z-30">
              <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center mb-3">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-white">Camera Hardware Inaccessible</h4>
              <p className="text-xs text-slate-300 mt-1.5 max-w-sm leading-relaxed">
                {errorMessage || 'Unable to access your device video camera.'}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  id="btn-retry-camera"
                  onClick={startCamera}
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry Camera</span>
                </button>

                <label className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border border-slate-700">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image File Instead</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFallbackFileInput}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Live Viewfinder HUD Overlay (Active when ready) */}
          {cameraState === 'ready' && (
            <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4">
              {/* Top HUD Info */}
              <div className="flex items-center justify-between text-[11px] font-mono text-white/80">
                <div className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 flex items-center gap-2">
                  <Scan className="w-3 h-3 text-blue-400" />
                  <span>{resolutionInfo || '1080p HD'}</span>
                </div>
                <div className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 flex items-center gap-1.5 text-amber-300">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Damage Detector Active</span>
                </div>
              </div>

              {/* Target Damage Reticle / Framing Guide */}
              <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80 border-2 border-dashed border-white/40 rounded-xl flex items-center justify-center">
                {/* Corner Accents */}
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t-3 border-l-3 border-blue-500 rounded-tl" />
                <div className="absolute -top-1 -right-1 w-6 h-6 border-t-3 border-r-3 border-blue-500 rounded-tr" />
                <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-3 border-l-3 border-blue-500 rounded-bl" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-3 border-r-3 border-blue-500 rounded-br" />

                {/* Central Optical Crosshair */}
                <div className="w-8 h-8 relative flex items-center justify-center">
                  <div className="w-8 h-0.5 bg-blue-400/80" />
                  <div className="h-8 w-0.5 bg-blue-400/80 absolute" />
                  <div className="w-3 h-3 rounded-full border border-blue-400 absolute" />
                </div>

                <span className="absolute bottom-2 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded text-[10px] font-medium text-slate-200">
                  Align defect inside boundary
                </span>
              </div>

              {/* Countdown Display */}
              {countdown !== null && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs z-30">
                  <span className="text-7xl font-extrabold text-amber-400 animate-ping">
                    {countdown}
                  </span>
                </div>
              )}

              {/* Bottom HUD Hint */}
              <div className="text-center text-[10px] text-white/70 font-mono">
                ENSURE GOOD DAYLIGHT • TAP SHUTTER WHEN FOCUSED
              </div>
            </div>
          )}
        </div>

        {/* Bottom Control Actions Bar */}
        <div className="px-4 py-4 bg-slate-900 border-t border-slate-800 text-white flex items-center justify-between gap-4">
          {cameraState === 'captured' ? (
            /* Post-Capture Review Actions */
            <div className="w-full flex items-center justify-between gap-3">
              <button
                id="btn-retake-photo"
                onClick={handleRetake}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center gap-2 border border-slate-700 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retake</span>
              </button>

              <button
                id="btn-use-photo-ai"
                onClick={handleConfirmPhoto}
                className="flex-1 max-w-sm px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Accept Photo & Scan with AI</span>
              </button>
            </div>
          ) : (
            /* Live Camera Controls */
            <div className="w-full flex items-center justify-between">
              {/* Left Utilities (Timer, Torch) */}
              <div className="flex items-center gap-2">
                <button
                  id="btn-toggle-timer"
                  type="button"
                  onClick={() => setTimerSetting((prev) => (prev === 0 ? 3 : 0))}
                  className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                    timerSetting > 0
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
                  }`}
                  title={timerSetting > 0 ? '3-second timer ON' : 'Instant timer'}
                >
                  <Timer className="w-4 h-4" />
                  <span className="text-[11px] font-mono">{timerSetting}s</span>
                </button>

                {hasTorchSupport && (
                  <button
                    id="btn-toggle-torch"
                    type="button"
                    onClick={toggleTorch}
                    className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                      isTorchOn
                        ? 'bg-amber-400 text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
                    }`}
                    title="Toggle Flashlight / Torch"
                  >
                    {isTorchOn ? <Zap className="w-4 h-4 fill-current" /> : <ZapOff className="w-4 h-4" />}
                  </button>
                )}
              </div>

              {/* Center Main Shutter Trigger Button */}
              <div className="flex items-center justify-center">
                <button
                  id="btn-camera-shutter"
                  type="button"
                  disabled={cameraState !== 'ready'}
                  onClick={handleShutterClick}
                  className={`relative p-1 rounded-full border-4 transition transform active:scale-95 cursor-pointer ${
                    cameraState === 'ready'
                      ? 'border-white hover:border-blue-400 shadow-xl shadow-blue-500/20'
                      : 'border-slate-700 opacity-50 cursor-not-allowed'
                  }`}
                  aria-label="Capture Photo"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white hover:bg-slate-100 flex items-center justify-center transition">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-slate-900/20 bg-blue-600 flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </button>
              </div>

              {/* Right Utilities (Flip Camera, Cancel) */}
              <div className="flex items-center gap-2">
                <button
                  id="btn-flip-camera"
                  type="button"
                  onClick={toggleCameraFacing}
                  className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white border border-slate-700 hover:bg-slate-700 transition cursor-pointer"
                  title="Switch Front / Rear Camera"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>

                <button
                  id="btn-cancel-camera"
                  type="button"
                  onClick={() => {
                    stopStream();
                    onClose();
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
