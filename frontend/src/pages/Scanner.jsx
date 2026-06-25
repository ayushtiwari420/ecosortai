import React, { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiUploadCloud2Line, RiCameraLine, RiImageLine, RiCloseLine,
  RiScanLine, RiLeafLine, RiAlertLine,
} from 'react-icons/ri';
import { analyzeWaste } from '../services/api';
import { useApp } from '../context/AppContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Disclaimer from '../components/Disclaimer';
import { FadeIn } from '../components/AnimatedComponents';

// ─── Camera Modal ─────────────────────────────────────────────────────────────
function CameraModal({ onCapture, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraError, setCameraError] = useState(null);
  const [streaming, setStreaming] = useState(false);

  React.useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setStreaming(true);
        }
      } catch (err) {
        setCameraError('Camera access denied or not available.');
      }
    }
    startCamera();
    return () => streamRef.current?.getTracks().forEach((t) => t.stop());
  }, []);

  const capture = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
    const dataURL = canvas.toDataURL('image/jpeg', 0.9);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    onCapture(dataURL);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
        className="glass rounded-3xl p-6 w-full max-w-lg"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-bold text-lg">Camera Capture</h3>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
            <RiCloseLine className="text-xl" />
          </button>
        </div>
        {cameraError ? (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm text-center">{cameraError}</div>
        ) : (
          <video ref={videoRef} autoPlay playsInline muted className="w-full rounded-2xl bg-black aspect-video object-cover" />
        )}
        <div className="flex gap-3 mt-4">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={capture} disabled={!streaming} className="btn-primary flex-1 justify-center">
            <RiCameraLine /> Capture
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Scanner Page ─────────────────────────────────────────────────────────────
export default function Scanner() {
  const navigate = useNavigate();
  const { addScanResult } = useApp();

  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState(null);
  const [mimeType, setMimeType] = useState('image/jpeg');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showCamera, setShowCamera] = useState(false);

  const fileInputRef = useRef(null);

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please upload a valid image file.');
      return;
    }
    setMimeType(file.type);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleCapture = (dataURL) => {
    setPreview(dataURL);
    setMimeType('image/jpeg');
    setShowCamera(false);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!preview) return;
    setLoading(true);
    setError(null);
    try {
      const result = await analyzeWaste(preview, mimeType);
      addScanResult(result, preview);
      navigate('/result');
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPreview(null);
    setError(null);
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <FadeIn>
        <div className="text-center mb-12">
          <div className="section-tag mx-auto mb-4"><RiScanLine /> Waste Scanner</div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Scan Any <span className="text-gradient">Waste Item</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Upload a photo, drag & drop, or use your camera. AI will analyze it instantly.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.15}>
        <AnimatePresence mode="wait">
          {!preview ? (
            /* ── Upload Zone ─────────────────────────────────────────────── */
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative glass rounded-3xl p-16 text-center cursor-pointer transition-all duration-300 border-2 border-dashed ${
                  dragOver
                    ? 'border-green-400/60 bg-green-500/8 scale-[1.01]'
                    : 'border-white/10 hover:border-green-500/30 hover:bg-white/3'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files[0])}
                />
                <motion.div
                  animate={dragOver ? { scale: 1.1 } : { scale: 1 }}
                  className="flex flex-col items-center gap-5"
                >
                  <div className="w-20 h-20 bg-green-500/10 rounded-2xl flex items-center justify-center">
                    <RiUploadCloud2Line className="text-green-400 text-4xl" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-xl mb-1">
                      {dragOver ? 'Drop it here!' : 'Drop your image here'}
                    </p>
                    <p className="text-gray-500 text-sm">or click to browse — PNG, JPG, WEBP supported</p>
                  </div>
                  <div className="flex items-center gap-4 text-gray-600 text-xs">
                    <span>•</span>
                    <span>Up to 20MB</span>
                    <span>•</span>
                    <span>Any waste item</span>
                    <span>•</span>
                    <span>Instant AI analysis</span>
                  </div>
                </motion.div>
              </div>

              {/* Camera option */}
              <div className="mt-4 flex gap-3">
                <button
                  onClick={(e) => { e.stopPropagation(); setShowCamera(true); }}
                  className="btn-secondary flex-1 justify-center py-4"
                >
                  <RiCameraLine className="text-lg" />
                  Use Camera
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-secondary flex-1 justify-center py-4"
                >
                  <RiImageLine className="text-lg" />
                  Browse Files
                </button>
              </div>
            </motion.div>
          ) : (
            /* ── Preview & Analyze ───────────────────────────────────────── */
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="glass rounded-3xl overflow-hidden border border-white/8">
                <div className="relative">
                  <img
                    src={preview}
                    alt="Waste preview"
                    className="w-full max-h-[420px] object-contain bg-[#0a0f14]"
                  />
                  <button
                    onClick={handleReset}
                    className="absolute top-3 right-3 p-2 bg-black/60 backdrop-blur-sm rounded-xl text-gray-400 hover:text-white hover:bg-black/80 transition-colors"
                  >
                    <RiCloseLine className="text-lg" />
                  </button>
                  <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-lg text-green-400 text-xs font-medium flex items-center gap-1.5">
                    <RiLeafLine /> Ready for Analysis
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-400 text-sm mb-5">
                    Image loaded successfully. Click "Analyze" to identify this waste item using Gemini Vision AI.
                  </p>
                  {error && (
                    <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl mb-4">
                      <RiAlertLine className="text-red-400 flex-shrink-0 mt-0.5" />
                      <p className="text-red-300 text-sm">{error}</p>
                    </div>
                  )}
                  <div className="flex gap-3">
                    <button onClick={handleReset} className="btn-secondary px-6">
                      <RiCloseLine /> Reset
                    </button>
                    <button
                      onClick={handleAnalyze}
                      disabled={loading}
                      className="btn-primary flex-1 justify-center py-3"
                    >
                      {loading ? (
                        <LoadingSpinner message="" size="sm" />
                      ) : (
                        <RiScanLine className="text-xl" />
                      )}
                      {loading ? 'Analyzing with AI...' : 'Analyze Waste'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </FadeIn>

      {/* Loading overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center gap-6"
          >
            <div className="glass rounded-3xl p-12 flex flex-col items-center gap-5 max-w-sm w-full mx-4">
              <div className="w-20 h-20 bg-green-500/10 rounded-2xl flex items-center justify-center">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
                  <RiLeafLine className="text-green-400 text-4xl" />
                </motion.div>
              </div>
              <div className="text-center">
                <h3 className="text-white font-bold text-xl mb-2">Analyzing Waste</h3>
                <p className="text-gray-400 text-sm">Gemini Vision AI is identifying your item...</p>
              </div>
              <LoadingSpinner message="This takes just a moment" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Camera Modal */}
      <AnimatePresence>
        {showCamera && <CameraModal onCapture={handleCapture} onClose={() => setShowCamera(false)} />}
      </AnimatePresence>

      {/* Disclaimer */}
      <FadeIn delay={0.3}>
        <div className="mt-8">
          <Disclaimer />
        </div>
      </FadeIn>

      {/* Tips */}
      <FadeIn delay={0.4}>
        <div className="mt-6 grid sm:grid-cols-3 gap-4 text-center">
          {[
            { icon: '💡', tip: 'Use natural lighting for best results' },
            { icon: '🎯', tip: 'Center the item in frame for accuracy' },
            { icon: '📸', tip: 'Clear, in-focus images work best' },
          ].map(({ icon, tip }) => (
            <div key={tip} className="glass rounded-xl p-4">
              <div className="text-2xl mb-1">{icon}</div>
              <p className="text-gray-500 text-xs">{tip}</p>
            </div>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}
