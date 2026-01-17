import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaMicrophone,
  FaStop,
  FaDownload,
  FaChartBar,
  FaRedo,
  FaCheckCircle,
  FaExclamationTriangle,
  FaInfoCircle,
  FaPlay,
  FaPause,
  FaUpload,
  FaBrain,
  FaHeartbeat
} from 'react-icons/fa';
import Layout from '../components/Layout';

const Record = () => {
  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState('');
  const [audioBlob, setAudioBlob] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioLevels, setAudioLevels] = useState(new Array(32).fill(5));
  const [isPlaying, setIsPlaying] = useState(false);
  const [uploadMode, setUploadMode] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationRef = useRef(null);
  const timerRef = useRef(null);
  const audioRef = useRef(null);
  const streamRef = useRef(null);

  const navigate = useNavigate();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
      if (streamRef.current) streamRef.current.getTracks().forEach(track => track.stop());
    };
  }, []);

  // Audio visualization
  const updateAudioLevels = useCallback(() => {
    if (!analyserRef.current || !recording) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    const levels = [];
    const barsCount = 32;
    const samplesPerBar = Math.floor(dataArray.length / barsCount);

    for (let i = 0; i < barsCount; i++) {
      let sum = 0;
      for (let j = 0; j < samplesPerBar; j++) {
        sum += dataArray[i * samplesPerBar + j];
      }
      const average = sum / samplesPerBar;
      levels.push(Math.max(5, (average / 255) * 100));
    }

    setAudioLevels(levels);
    animationRef.current = requestAnimationFrame(updateAudioLevels);
  }, [recording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        }
      });
      streamRef.current = stream;

      // Setup audio context for visualization
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 128;

      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);

      // Setup media recorder
      mediaRecorderRef.current = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4'
      });
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioBlob(blob);
        const url = URL.createObjectURL(blob);
        setAudioURL(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start(100);
      setRecording(true);
      setResult(null);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

      // Start visualization
      animationRef.current = requestAnimationFrame(updateAudioLevels);

    } catch (err) {
      console.error('Recording error:', err);
      alert('Could not access microphone. Please check permissions and try again.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setRecording(false);
    setAudioLevels(new Array(32).fill(5));

    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const resetRecording = () => {
    setAudioURL('');
    setAudioBlob(null);
    setResult(null);
    setRecordingTime(0);
    setIsPlaying(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['audio/wav', 'audio/mp3', 'audio/mpeg', 'audio/ogg', 'audio/webm', 'audio/m4a'];
      if (!validTypes.some(type => file.type.includes(type.split('/')[1]))) {
        alert('Please upload a valid audio file (WAV, MP3, OGG, M4A, or WebM)');
        return;
      }
      setAudioBlob(file);
      setAudioURL(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const sendToModel = async () => {
    if (!audioBlob) return;

    setAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('file', audioBlob, 'recording.wav');

      const response = await fetch('http://127.0.0.1:8000/predict', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `Analysis failed with status ${response.status}`);
      }

      const data = await response.json();

      setResult({
        disease: data.disease || 'Unknown',
        confidence: data.confidence || 0,
        message: data.message || 'Analysis complete',
        warning: data.warning || null,
        details: data.details || null
      });

    } catch (error) {
      console.error('Analysis error:', error);
      setResult({
        disease: 'Error',
        confidence: 0,
        message: error.message || 'Analysis failed. Please ensure the backend server is running.',
        warning: 'Unable to connect to analysis server. Make sure the FastAPI backend is running on port 8000.',
        details: null
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const downloadAudio = () => {
    if (!audioURL) return;
    const a = document.createElement('a');
    a.href = audioURL;
    a.download = `voice-recording-${new Date().toISOString().slice(0, 10)}.wav`;
    a.click();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getResultColor = () => {
    if (!result) return '';
    if (result.disease === 'Error') return 'border-red-500/30 bg-red-500/5';
    if (result.disease === 'Parkinson') return 'border-amber-500/30 bg-amber-500/5';
    return 'border-green-500/30 bg-green-500/5';
  };

  return (
    <Layout>
      <div className="min-h-screen py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-6">
              <FaBrain className="text-white text-3xl" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Voice <span className="gradient-text">Analysis</span>
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto">
              Record or upload your voice sample for Parkinson's disease screening.
              Speak naturally for at least 30 seconds for best results.
            </p>
          </motion.div>

          {/* Mode Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex p-1 bg-white/5 rounded-xl border border-white/10">
              <button
                onClick={() => setUploadMode(false)}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  !uploadMode
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FaMicrophone className="inline mr-2" />
                Record
              </button>
              <button
                onClick={() => setUploadMode(true)}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  uploadMode
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <FaUpload className="inline mr-2" />
                Upload
              </button>
            </div>
          </motion.div>

          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 mb-8"
          >
            {!uploadMode ? (
              /* Recording Mode */
              <>
                {/* Visualizer */}
                <div className="h-32 flex items-end justify-center gap-1 mb-8 px-4">
                  {audioLevels.map((level, i) => (
                    <motion.div
                      key={i}
                      className="w-2 rounded-full bg-gradient-to-t from-blue-500 to-purple-500"
                      animate={{ height: recording ? `${level}%` : '5%' }}
                      transition={{ duration: 0.05 }}
                    />
                  ))}
                </div>

                {/* Timer */}
                <div className="text-center mb-8">
                  <div className={`text-5xl font-mono font-bold ${recording ? 'text-red-400' : 'text-gray-400'}`}>
                    {formatTime(recordingTime)}
                  </div>
                  {recording && (
                    <div className="flex items-center justify-center mt-2 text-red-400">
                      <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2" />
                      Recording...
                    </div>
                  )}
                </div>

                {/* Record Button */}
                <div className="flex justify-center mb-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={recording ? stopRecording : startRecording}
                    disabled={analyzing}
                    className={`w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl shadow-lg transition-all ${
                      recording
                        ? 'bg-red-500 recording-pulse'
                        : 'bg-gradient-to-br from-blue-500 to-purple-600 hover:shadow-blue-500/30'
                    }`}
                  >
                    {recording ? <FaStop /> : <FaMicrophone />}
                  </motion.button>
                </div>

                <p className="text-center text-gray-500 text-sm">
                  {recording ? 'Click to stop recording' : 'Click to start recording'}
                </p>
              </>
            ) : (
              /* Upload Mode */
              <div className="py-8">
                <label className="block">
                  <div className="border-2 border-dashed border-white/20 rounded-2xl p-12 text-center hover:border-blue-500/50 transition-colors cursor-pointer">
                    <FaUpload className="text-4xl text-gray-400 mx-auto mb-4" />
                    <p className="text-white font-medium mb-2">Drop your audio file here</p>
                    <p className="text-gray-500 text-sm mb-4">or click to browse</p>
                    <p className="text-gray-600 text-xs">Supports WAV, MP3, OGG, M4A, WebM</p>
                  </div>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {/* Audio Player & Actions */}
            <AnimatePresence>
              {audioURL && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-8 pt-8 border-t border-white/10"
                >
                  {/* Audio Player */}
                  <div className="bg-white/5 rounded-xl p-4 mb-6">
                    <audio
                      ref={audioRef}
                      src={audioURL}
                      controls
                      className="w-full"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-3 gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={sendToModel}
                      disabled={analyzing}
                      className="py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {analyzing ? (
                        <>
                          <div className="spinner w-5 h-5" />
                          <span>Analyzing...</span>
                        </>
                      ) : (
                        <>
                          <FaChartBar />
                          <span>Analyze</span>
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={downloadAudio}
                      className="py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white font-medium flex items-center justify-center gap-2 hover:bg-white/10"
                    >
                      <FaDownload />
                      <span>Download</span>
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={resetRecording}
                      className="py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white font-medium flex items-center justify-center gap-2 hover:bg-white/10"
                    >
                      <FaRedo />
                      <span>Reset</span>
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Results Card */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`glass-card p-8 border ${getResultColor()}`}
              >
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <FaHeartbeat className="text-blue-400" />
                  Analysis Results
                </h2>

                {/* Main Result */}
                <div className={`p-6 rounded-2xl mb-6 ${
                  result.disease === 'Error'
                    ? 'bg-red-500/10 border border-red-500/20'
                    : result.disease === 'Parkinson'
                    ? 'bg-amber-500/10 border border-amber-500/20'
                    : 'bg-green-500/10 border border-green-500/20'
                }`}>
                  <div className="flex items-center gap-4 mb-4">
                    {result.disease === 'Error' ? (
                      <FaExclamationTriangle className="text-3xl text-red-400" />
                    ) : result.disease === 'Parkinson' ? (
                      <FaExclamationTriangle className="text-3xl text-amber-400" />
                    ) : (
                      <FaCheckCircle className="text-3xl text-green-400" />
                    )}
                    <div>
                      <h3 className={`text-2xl font-bold ${
                        result.disease === 'Error'
                          ? 'text-red-400'
                          : result.disease === 'Parkinson'
                          ? 'text-amber-400'
                          : 'text-green-400'
                      }`}>
                        {result.disease === 'Parkinson' ? 'Potential Indicators Detected' :
                         result.disease === 'Error' ? 'Analysis Error' : 'No Indicators Detected'}
                      </h3>
                      <p className="text-gray-400">{result.message}</p>
                    </div>
                  </div>
                </div>

                {/* Confidence Meter */}
                {result.confidence > 0 && (
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Confidence Level</span>
                      <span className="text-white font-medium">{(result.confidence * 100).toFixed(1)}%</span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className={`progress-fill ${
                          result.disease === 'Parkinson' ? 'progress-fill-danger' : 'progress-fill-success'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence * 100}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                      />
                    </div>
                    {result.confidence < 0.7 && (
                      <p className="text-amber-400 text-xs mt-2 flex items-center gap-1">
                        <FaInfoCircle />
                        Low confidence - try recording a longer, clearer sample
                      </p>
                    )}
                  </div>
                )}

                {/* Detailed Results */}
                {result.details && (
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-gray-400 text-sm mb-1">Parkinson Probability</p>
                      <p className="text-2xl font-bold text-amber-400">
                        {(result.details.parkinson_prob * 100).toFixed(1)}%
                      </p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-gray-400 text-sm mb-1">Healthy Probability</p>
                      <p className="text-2xl font-bold text-green-400">
                        {(result.details.healthy_prob * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                )}

                {/* Features Analyzed */}
                {result.details?.features_used && (
                  <div className="bg-white/5 rounded-xl p-4 mb-6">
                    <p className="text-gray-400 text-sm mb-2">Voice Features Analyzed</p>
                    <div className="flex flex-wrap gap-2">
                      {result.details.features_used.map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Warning */}
                {result.warning && (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                    <p className="text-amber-300 text-sm flex items-start gap-2">
                      <FaExclamationTriangle className="mt-0.5 flex-shrink-0" />
                      {result.warning}
                    </p>
                  </div>
                )}

                {/* Disclaimer */}
                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                  <p className="text-blue-300 text-xs">
                    <strong>Important:</strong> This result is for informational purposes only and should not be
                    considered a medical diagnosis. Please consult a healthcare professional for proper evaluation.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FaInfoCircle className="text-blue-400" />
              Recording Tips
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-400">
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-0.5" />
                <span>Speak naturally and clearly for at least 30 seconds</span>
              </div>
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-0.5" />
                <span>Use a quiet environment without background noise</span>
              </div>
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-0.5" />
                <span>Hold the microphone at a consistent distance</span>
              </div>
              <div className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-0.5" />
                <span>Read a text or describe your daily activities</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Record;
