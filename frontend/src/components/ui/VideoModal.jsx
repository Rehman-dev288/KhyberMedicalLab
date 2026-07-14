import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  RotateCcw,
  RotateCw,
  Microscope,
} from "lucide-react";

const BRAND_DARK = "#063089";
const BRAND_BLUE = "#0070cd";
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

const fmtTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

const VideoModal = ({ isOpen, onClose, src, poster, title }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState(1);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimer = useRef(null);

  // Lock page scroll + close on Escape while the modal is open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === " ") {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Reset state whenever the modal re-opens with a (possibly new) source
  useEffect(() => {
    if (isOpen) {
      setPlaying(false);
      setCurrent(0);
      setShowSpeedMenu(false);
      setRate(1);
    }
  }, [isOpen, src]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const changeVolume = (val) => {
    const v = videoRef.current;
    if (!v) return;
    v.volume = val;
    v.muted = val === 0;
    setVolume(val);
    setMuted(val === 0);
  };

  const skip = (seconds) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(
      Math.max(v.currentTime + seconds, 0),
      duration || v.duration || 0,
    );
  };

  const seekTo = (val) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = val;
    setCurrent(val);
  };

  const changeRate = (r) => {
    const v = videoRef.current;
    if (!v) return;
    v.playbackRate = r;
    setRate(r);
    setShowSpeedMenu(false);
  };

  // Auto-hide the control bar after inactivity, like Coursera/YouTube
  const wakeControls = () => {
    setControlsVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (playing) setControlsVisible(false);
    }, 2800);
  };

  useEffect(() => {
    return () => hideTimer.current && clearTimeout(hideTimer.current);
  }, []);

  const progressPct = duration > 0 ? (current / duration) * 100 : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          {/* Blurred, dimmed backdrop over the existing page */}
          <div className="absolute inset-0 bg-[#02061a]/75 backdrop-blur-md" />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl"
            onMouseMove={wakeControls}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close video"
              className="absolute -top-4 -right-4 z-20 w-10 h-10 rounded-full bg-white text-[#063089] shadow-xl flex items-center justify-center hover:bg-[#0070cd] hover:text-white transition-all"
            >
              <X size={20} />
            </button>

            {/* Frame — brand blue boundary */}
            <div
              className="rounded-3xl overflow-hidden shadow-2xl border-4"
              style={{ borderColor: BRAND_BLUE }}
            >
              {/* Title bar */}
              <div
                className="flex items-center gap-2 px-5 py-3"
                style={{
                  background: `linear-gradient(90deg, ${BRAND_DARK}, ${BRAND_BLUE})`,
                }}
              >
                <Microscope size={18} className="text-white shrink-0" />
                <span className="text-white text-sm font-bold tracking-wide truncate">
                  {title || "Khyber Medical Lab"}
                </span>
              </div>

              {/* Video area — fixed 16:9 box so it never jumps in size while loading */}
              <div
                className="relative bg-slate-100 group aspect-video"
                onMouseMove={wakeControls}
                onClick={togglePlay}
              >
                <video
                  ref={videoRef}
                  src={src}
                  poster={poster}
                  className="w-full h-full object-contain bg-slate-100"
                  onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
                  onLoadedMetadata={(e) =>
                    setDuration(e.currentTarget.duration)
                  }
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                  playsInline
                />

                {/* Big center play button when paused */}
                {!playing && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/90 flex items-center justify-center shadow-2xl">
                      <Play
                        size={30}
                        className="text-[#0070cd] ml-1"
                        fill="#0070cd"
                      />
                    </div>
                  </div>
                )}

                {/* Controls bar */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute left-0 right-0 bottom-0 px-3 sm:px-5 pt-8 pb-3 sm:pb-4 bg-gradient-to-t from-black/85 via-black/50 to-transparent transition-opacity duration-300 ${
                    controlsVisible ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {/* Seek bar */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-white text-[11px] font-mono font-bold w-9 text-right shrink-0">
                      {fmtTime(current)}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={duration || 0}
                      step={0.1}
                      value={current}
                      onChange={(e) => seekTo(Number(e.target.value))}
                      className="flex-1 h-1.5 rounded-full cursor-pointer accent-[#0070cd]"
                      style={{
                        background: `linear-gradient(to right, ${BRAND_BLUE} ${progressPct}%, rgba(255,255,255,0.25) ${progressPct}%)`,
                      }}
                      aria-label="Seek"
                    />
                    <span className="text-white text-[11px] font-mono font-bold w-9 shrink-0">
                      {fmtTime(duration)}
                    </span>
                  </div>

                  {/* Buttons row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <button
                        onClick={() => skip(-10)}
                        title="Back 10s"
                        aria-label="Rewind 10 seconds"
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors"
                      >
                        <RotateCcw size={17} />
                      </button>

                      <button
                        onClick={togglePlay}
                        title={playing ? "Pause" : "Play"}
                        aria-label={playing ? "Pause" : "Play"}
                        className="w-10 h-10 rounded-full bg-[#0070cd] hover:bg-[#063089] flex items-center justify-center text-white transition-colors shadow-lg"
                      >
                        {playing ? (
                          <Pause size={18} fill="white" />
                        ) : (
                          <Play size={18} fill="white" className="ml-0.5" />
                        )}
                      </button>

                      <button
                        onClick={() => skip(10)}
                        title="Forward 10s"
                        aria-label="Forward 10 seconds"
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors"
                      >
                        <RotateCw size={17} />
                      </button>

                      <div className="flex items-center gap-1.5 ml-1 group/vol">
                        <button
                          onClick={toggleMute}
                          title={muted ? "Unmute" : "Mute"}
                          aria-label={muted ? "Unmute" : "Mute"}
                          className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 transition-colors"
                        >
                          {muted || volume === 0 ? (
                            <VolumeX size={17} />
                          ) : (
                            <Volume2 size={17} />
                          )}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={muted ? 0 : volume}
                          onChange={(e) => changeVolume(Number(e.target.value))}
                          className="w-16 h-1 rounded-full cursor-pointer accent-white hidden sm:block"
                          aria-label="Volume"
                        />
                      </div>
                    </div>

                    {/* Playback speed */}
                    <div className="relative">
                      <button
                        onClick={() => setShowSpeedMenu((s) => !s)}
                        className="px-3 h-9 rounded-full text-white text-xs font-bold hover:bg-white/15 transition-colors"
                      >
                        {rate}x
                      </button>
                      {showSpeedMenu && (
                        <div className="absolute bottom-11 right-0 bg-[#0b1230] border border-white/10 rounded-xl overflow-hidden shadow-2xl min-w-[84px]">
                          {SPEEDS.map((s) => (
                            <button
                              key={s}
                              onClick={() => changeRate(s)}
                              className={`w-full text-left px-4 py-2 text-xs font-bold transition-colors ${
                                s === rate
                                  ? "bg-[#0070cd] text-white"
                                  : "text-white/80 hover:bg-white/10"
                              }`}
                            >
                              {s}x
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VideoModal;
