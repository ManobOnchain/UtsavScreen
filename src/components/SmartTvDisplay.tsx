import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  EyeOff,
  Flame,
  Maximize2,
  Minimize2,
  Monitor,
  Music,
  Palette,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {MOTION_GRAPHICS, PLAYLIST_TRANSITIONS, THEMES} from '../data/presets';
import {DICTIONARY} from '../i18n';
import type {
  Language,
  MotionGraphicId,
  PlaylistSlide,
  PlaylistTransitionId,
  PlaylistTransitionSpeed,
  PosterConfig,
  ThemeId,
} from '../types';
import {
  extractYoutubeVideoId,
  startBuiltinMusic,
  stopBuiltinMusic,
} from '../utils/audioEngine';
import {FireworksCanvas, type FireworksHandle} from './FireworksCanvas';
import {PosterCanvas} from './PosterCanvas';
import {YouTubeAudioPlayer} from './YouTubeAudioPlayer';

interface SmartTvDisplayProps {
  uiLang: Language;
  initialConfig: PosterConfig;
  initialPlaylist: PlaylistSlide[];
  initialPlaylistRunning?: boolean;
  initialTransition?: PlaylistTransitionId;
  initialTransitionSpeed?: PlaylistTransitionSpeed;
  initialAutoRockets?: boolean;
  initialAutoConfetti?: boolean;
  onSyncConfig?: (next: PosterConfig) => void;
  onSyncPlaylist?: (next: PlaylistSlide[]) => void;
  onExit: () => void;
}

const TRANSITION_DURATION_MAP: Record<PlaylistTransitionSpeed, number> = {
  fast: 0.55,
  gentle: 1.1,
  slow: 1.85,
};

function getTransitionMotion(style: PlaylistTransitionId) {
  switch (style) {
    case 'slide_left':
      return {
        initial: {opacity: 0, x: '6%', scale: 0.985},
        animate: {opacity: 1, x: '0%', scale: 1},
        exit: {opacity: 0, x: '-6%', scale: 0.985},
      };
    case 'slide_up':
      return {
        initial: {opacity: 0, y: '6%', scale: 0.985},
        animate: {opacity: 1, y: '0%', scale: 1},
        exit: {opacity: 0, y: '-6%', scale: 0.985},
      };
    case 'zoom_soft':
      return {
        initial: {opacity: 0, scale: 0.92},
        animate: {opacity: 1, scale: 1},
        exit: {opacity: 0, scale: 1.05},
      };
    case 'flip_card':
      return {
        initial: {opacity: 0, rotateY: 18, scale: 0.96},
        animate: {opacity: 1, rotateY: 0, scale: 1},
        exit: {opacity: 0, rotateY: -18, scale: 0.96},
      };
    case 'curtain_wipe':
      return {
        initial: {opacity: 0, filter: 'blur(12px)', scale: 1.02},
        animate: {opacity: 1, filter: 'blur(0px)', scale: 1},
        exit: {opacity: 0, filter: 'blur(10px)', scale: 0.98},
      };
    case 'fade':
    default:
      return {
        initial: {opacity: 0},
        animate: {opacity: 1},
        exit: {opacity: 0},
      };
  }
}

export function SmartTvDisplay({
  uiLang,
  initialConfig,
  initialPlaylist,
  initialPlaylistRunning = false,
  initialTransition = 'fade',
  initialTransitionSpeed = 'gentle',
  initialAutoRockets = false,
  initialAutoConfetti = false,
  onSyncConfig,
  onSyncPlaylist,
  onExit,
}: SmartTvDisplayProps) {
  const [liveConfig, setLiveConfig] = useState<PosterConfig>(initialConfig);
  const [livePlaylist, setLivePlaylist] = useState<PlaylistSlide[]>(initialPlaylist);
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState(
    initialConfig.photos.length > 1,
  );
  const [isPlayingMusic, setIsPlayingMusic] = useState(
    initialConfig.musicMode !== 'none' || Boolean(extractYoutubeVideoId(initialConfig.youtubeUrl)),
  );
  const [muteFireworksWithMusic, setMuteFireworksWithMusic] = useState(
    initialConfig.muteFireworksWithMusic,
  );
  const [autoRockets, setAutoRockets] = useState(initialAutoRockets);
  const [autoConfetti, setAutoConfetti] = useState(initialAutoConfetti);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [currentPlaylistIndex, setCurrentPlaylistIndex] = useState(0);
  const [isPlaylistRunning] = useState(
    initialPlaylistRunning && initialPlaylist.filter((s) => s.enabled).length > 1,
  );
  const [isPlaylistPaused, setIsPlaylistPaused] = useState(false);
  const [transitionStyle, setTransitionStyle] =
    useState<PlaylistTransitionId>(initialTransition);
  const [transitionSpeed, setTransitionSpeed] =
    useState<PlaylistTransitionSpeed>(initialTransitionSpeed);
  const [autoMatchDisplay, setAutoMatchDisplay] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [cleanDisplayLock, setCleanDisplayLock] = useState(true);
  const [controlsVisible, setControlsVisible] = useState(false);
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);
  const [matchDesignAndFont, setMatchDesignAndFont] = useState(true);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  const t = DICTIONARY[uiLang] || DICTIONARY.en;

  const enabledPlaylist = useMemo(
    () => livePlaylist.filter((s) => s.enabled),
    [livePlaylist],
  );
  const activeSlide =
    isPlaylistRunning && enabledPlaylist.length > 0
      ? enabledPlaylist[currentPlaylistIndex % enabledPlaylist.length]
      : null;
  const activeConfig = activeSlide ? activeSlide.config : liveConfig;

  const orderedThemes = useMemo(() => {
    const all = Object.values(THEMES);
    const recommended = all.filter((th) => th.recommendedFor.includes(activeConfig.category));
    const others = all.filter((th) => !th.recommendedFor.includes(activeConfig.category));
    return [...recommended, ...others];
  }, [activeConfig.category]);

  const applyOnScreenTheme = useCallback(
    (nextThemeId: ThemeId) => {
      const theme = THEMES[nextThemeId];
      if (!theme) return;

      const patchConfig = (cfg: PosterConfig): PosterConfig => ({
        ...cfg,
        themeId: nextThemeId,
        useCustomColors: false,
        ...(matchDesignAndFont
          ? {
              designStyle: theme.defaultDesign,
              fontStyle: theme.recommendedFont,
              frameStyle: theme.recommendedFrame,
              photoLayout: theme.defaultDesign === 'magazine_cover_bleed' ? 'backdrop' : 'framed',
            }
          : {}),
      });

      if (activeSlide) {
        setLivePlaylist((prev) => {
          const next = prev.map((sl) =>
            sl.id === activeSlide.id ? {...sl, config: patchConfig(sl.config)} : sl,
          );
          onSyncPlaylist?.(next);
          return next;
        });
      } else {
        setLiveConfig((prev) => {
          const next = patchConfig(prev);
          onSyncConfig?.(next);
          return next;
        });
      }
    },
    [activeSlide, matchDesignAndFont, onSyncConfig, onSyncPlaylist],
  );

  const applyOnScreenMotion = useCallback(
    (nextMotion: MotionGraphicId) => {
      if (activeSlide) {
        setLivePlaylist((prev) => {
          const next = prev.map((sl) =>
            sl.id === activeSlide.id
              ? {...sl, config: {...sl.config, motionPreset: nextMotion}}
              : sl,
          );
          onSyncPlaylist?.(next);
          return next;
        });
      } else {
        setLiveConfig((prev) => {
          const next = {...prev, motionPreset: nextMotion};
          onSyncConfig?.(next);
          return next;
        });
      }
    },
    [activeSlide, onSyncConfig, onSyncPlaylist],
  );

  const stepOnScreenTheme = useCallback(
    (dir: -1 | 1) => {
      if (orderedThemes.length === 0) return;
      const idx = orderedThemes.findIndex((th) => th.id === activeConfig.themeId);
      const base = idx === -1 ? 0 : idx;
      const next = orderedThemes[(base + dir + orderedThemes.length) % orderedThemes.length];
      applyOnScreenTheme(next.id);
    },
    [orderedThemes, activeConfig.themeId, applyOnScreenTheme],
  );

  const activeYoutubeUrl =
    activeConfig.musicMode === 'youtube' && extractYoutubeVideoId(activeConfig.youtubeUrl)
      ? activeConfig.youtubeUrl
      : liveConfig.musicMode === 'youtube' && extractYoutubeVideoId(liveConfig.youtubeUrl)
        ? liveConfig.youtubeUrl
        : '';

  const hasAnyMusic = activeConfig.musicMode !== 'none' || Boolean(activeYoutubeUrl);

  // Built-in music playback sync
  useEffect(() => {
    if (isPlayingMusic && activeConfig.musicMode === 'builtin') {
      startBuiltinMusic(activeConfig.builtinTrackId);
    } else {
      stopBuiltinMusic();
    }
    return () => stopBuiltinMusic();
  }, [isPlayingMusic, activeConfig.musicMode, activeConfig.builtinTrackId]);

  // Photo slideshow timer
  useEffect(() => {
    const count = activeConfig.photos.length;
    if (!isPlayingSlideshow || count <= 1) return;
    const ms = Math.max(2, activeConfig.slideshowIntervalSec) * 1000;
    const timer = window.setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % count);
    }, ms);
    return () => window.clearInterval(timer);
  }, [isPlayingSlideshow, activeConfig.photos.length, activeConfig.slideshowIntervalSec]);

  // Digital Signage Playlist auto-rotation timer
  useEffect(() => {
    if (!isPlaylistRunning || isPlaylistPaused || enabledPlaylist.length <= 1) return;
    const currentSlide = enabledPlaylist[currentPlaylistIndex % enabledPlaylist.length];
    const durationMs = Math.max(3, currentSlide?.durationSec || 10) * 1000;
    const timer = window.setTimeout(() => {
      setCurrentPlaylistIndex((prev) => (prev + 1) % enabledPlaylist.length);
      setCurrentPhotoIndex(0);
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [isPlaylistRunning, isPlaylistPaused, currentPlaylistIndex, enabledPlaylist]);

  const scheduleAutoHide = useCallback(() => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    if (!themeDrawerOpen) {
      hideTimerRef.current = window.setTimeout(() => setControlsVisible(false), 2200);
    }
  }, [themeDrawerOpen]);

  const bumpControls = useCallback(() => {
    if (cleanDisplayLock) return;
    setControlsVisible(true);
    scheduleAutoHide();
  }, [cleanDisplayLock, scheduleAutoHide]);

  const openControlsExplicitly = useCallback(() => {
    setCleanDisplayLock(false);
    setControlsVisible(true);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    if (!themeDrawerOpen) {
      hideTimerRef.current = window.setTimeout(() => setControlsVisible(false), 4500);
    }
  }, [themeDrawerOpen]);

  const enableCleanDisplay = useCallback(() => {
    setThemeDrawerOpen(false);
    setCleanDisplayLock(true);
    setControlsVisible(false);
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
  }, []);

  useEffect(() => {
    if (controlsVisible && !themeDrawerOpen) {
      scheduleAutoHide();
    } else if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [controlsVisible, themeDrawerOpen, scheduleAutoHide]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        if (!document.fullscreenElement) {
          containerRef.current?.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      } else if (e.key === 'h' || e.key === 'H' || e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        if (controlsVisible || themeDrawerOpen) {
          enableCleanDisplay();
        } else {
          openControlsExplicitly();
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        fireworksRef.current?.launchGrandCelebration();
      } else if (e.key === 'ArrowRight') {
        if (isPlaylistRunning && !e.shiftKey && enabledPlaylist.length > 1) {
          setCurrentPlaylistIndex((prev) => (prev + 1) % enabledPlaylist.length);
          setCurrentPhotoIndex(0);
        } else {
          stepOnScreenTheme(1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (isPlaylistRunning && !e.shiftKey && enabledPlaylist.length > 1) {
          setCurrentPlaylistIndex(
            (prev) => (prev - 1 + enabledPlaylist.length) % enabledPlaylist.length,
          );
          setCurrentPhotoIndex(0);
        } else {
          stepOnScreenTheme(-1);
        }
      } else if (e.key === 'Escape') {
        if (themeDrawerOpen) {
          setThemeDrawerOpen(false);
        } else if (controlsVisible && cleanDisplayLock) {
          setControlsVisible(false);
        } else if (!document.fullscreenElement) {
          onExit();
        }
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    cleanDisplayLock,
    controlsVisible,
    enableCleanDisplay,
    enabledPlaylist.length,
    isPlaylistRunning,
    onExit,
    openControlsExplicitly,
    stepOnScreenTheme,
    themeDrawerOpen,
  ]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current?.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  const shouldMuteFireworks = muteFireworksWithMusic && isPlayingMusic && hasAnyMusic;
  const slideKey = isPlaylistRunning
    ? `slide-${currentPlaylistIndex % Math.max(1, enabledPlaylist.length)}-${activeSlide?.id || 'x'}`
    : `single-${activeConfig.id}`;
  const motionSpec = getTransitionMotion(transitionStyle);
  const transitionDuration = TRANSITION_DURATION_MAP[transitionSpeed];
  const currentThemeObj = THEMES[activeConfig.themeId];

  return (
    <div
      ref={containerRef}
      onMouseMove={bumpControls}
      onDoubleClick={(e) => {
        if ((e.target as HTMLElement)?.closest('button, select, input, a')) return;
        if (controlsVisible || themeDrawerOpen) {
          enableCleanDisplay();
        } else {
          openControlsExplicitly();
        }
      }}
      onTouchStart={!cleanDisplayLock ? bumpControls : undefined}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
      style={{perspective: '1400px'}}
    >
      {/* Seamless Overlapping Display Canvas (zero black flash between playlist banners) */}
      <div className="relative w-full h-full overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={slideKey}
            initial={motionSpec.initial}
            animate={motionSpec.animate}
            exit={motionSpec.exit}
            transition={{duration: transitionDuration, ease: [0.22, 1, 0.36, 1]}}
            className="absolute inset-0 w-full h-full flex items-center justify-center"
          >
            <PosterCanvas
              config={activeConfig}
              currentPhotoIndex={currentPhotoIndex}
              tvMode={true}
              autoMatchDisplay={autoMatchDisplay}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Rocket Fireworks & Confetti Layer */}
      <FireworksCanvas
        ref={fireworksRef}
        muteSound={shouldMuteFireworks}
        autoRockets={autoRockets}
        autoConfetti={autoConfetti}
      />

      {/* Embedded YouTube Player (stays active seamlessly across playlist slides) */}
      {Boolean(activeYoutubeUrl) && isPlayingMusic && (
        <div
          className={`absolute left-6 z-40 transition-all ${
            themeDrawerOpen ? 'bottom-44' : 'bottom-6'
          }`}
        >
          <YouTubeAudioPlayer
            youtubeUrl={activeYoutubeUrl}
            playing={isPlayingMusic}
            compact={true}
            onStop={() => setIsPlayingMusic(false)}
          />
        </div>
      )}

      {/* Invisible top-right corner hotspot in Pure Clean Fullscreen (reveals on hover/focus or double-click/H) */}
      {!controlsVisible && !themeDrawerOpen && (
        <div className="absolute top-3 right-3 z-40 flex items-center gap-1.5 opacity-0 hover:opacity-95 focus-within:opacity-95 transition-opacity duration-200 p-1">
          <button
            type="button"
            onClick={openControlsExplicitly}
            title={t.actions.showControls}
            aria-label={t.actions.showControls}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-stone-950/75 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md shadow-lg cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.actions.showControls}</span>
          </button>
          <button
            type="button"
            onClick={onExit}
            title={t.actions.exitTvMode}
            aria-label={t.actions.exitTvMode}
            className="rounded-full border border-white/20 bg-stone-950/75 p-1.5 text-white backdrop-blur-md shadow-lg cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Auto-fading Fullscreen Display Toolbar */}
      <div
        className={`absolute top-4 left-1/2 -translate-x-1/2 z-40 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-stone-950/88 px-3 py-2 text-white backdrop-blur-md shadow-2xl transition-opacity duration-300 max-w-[96vw] ${
          controlsVisible || themeDrawerOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium hover:bg-white/10 whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.actions.exitTvMode}
        </button>

        <button
          type="button"
          onClick={enableCleanDisplay}
          title={t.actions.hideControls}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-medium text-amber-300 hover:bg-white/20 whitespace-nowrap cursor-pointer"
        >
          <EyeOff className="h-3.5 w-3.5" />
          <span>{t.actions.hideControls}</span>
        </button>

        <span className="h-4 w-px bg-white/20" />

        {/* Live On-Screen Theme Stepper + Drawer Trigger */}
        <div className="flex items-center gap-1 rounded-xl bg-white/10 p-0.5">
          <button
            type="button"
            title={t.actions.prevTheme}
            aria-label={t.actions.prevTheme}
            onClick={() => stepOnScreenTheme(-1)}
            className="rounded-lg p-1.5 hover:bg-white/15 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setThemeDrawerOpen((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              themeDrawerOpen ? 'bg-amber-400 text-stone-950' : 'hover:bg-white/15 text-white'
            }`}
          >
            <Palette className="h-3.5 w-3.5" />
            <span className="max-w-[130px] truncate">
              {currentThemeObj
                ? uiLang === 'bn'
                  ? currentThemeObj.nameBn
                  : currentThemeObj.nameEn
                : t.actions.changeTheme}
            </span>
          </button>
          <button
            type="button"
            title={t.actions.nextTheme}
            aria-label={t.actions.nextTheme}
            onClick={() => stepOnScreenTheme(1)}
            className="rounded-lg p-1.5 hover:bg-white/15 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <select
          aria-label={t.fields.motionGraphic}
          value={activeConfig.motionPreset || 'none'}
          onChange={(e) => applyOnScreenMotion(e.target.value as MotionGraphicId)}
          className="rounded-xl border border-white/20 bg-stone-900/90 px-2.5 py-1.5 text-[11px] font-medium text-white focus:outline-none cursor-pointer"
        >
          {MOTION_GRAPHICS.map((mg) => (
            <option key={mg.id} value={mg.id}>
              {uiLang === 'bn' ? mg.nameBn : mg.nameEn}
            </option>
          ))}
        </select>

        <span className="h-4 w-px bg-white/20" />

        <button
          type="button"
          onClick={() => fireworksRef.current?.launchRockets(6)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-2.5 py-1.5 text-xs font-semibold text-stone-950 hover:bg-amber-400 whitespace-nowrap cursor-pointer"
        >
          <Flame className="h-3.5 w-3.5" />
          {t.actions.launchFireworks}
        </button>

        <button
          type="button"
          aria-pressed={autoRockets}
          onClick={() => setAutoRockets((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
            autoRockets
              ? 'bg-amber-400 text-stone-950 ring-2 ring-amber-200'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <Flame className="h-3.5 w-3.5" />
          <span>{t.actions.autoRockets}: {autoRockets ? 'ON' : 'OFF'}</span>
        </button>

        <button
          type="button"
          onClick={() => fireworksRef.current?.launchConfetti()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-medium hover:bg-white/20 whitespace-nowrap cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {t.actions.launchConfetti}
        </button>

        <button
          type="button"
          aria-pressed={autoConfetti}
          onClick={() => setAutoConfetti((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
            autoConfetti
              ? 'bg-rose-500 text-white ring-2 ring-rose-300'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{t.actions.autoConfetti}: {autoConfetti ? 'ON' : 'OFF'}</span>
        </button>

        <button
          type="button"
          onClick={() => fireworksRef.current?.launchGrandCelebration()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 whitespace-nowrap cursor-pointer"
        >
          {t.actions.grandBurst}
        </button>

        {activeConfig.photos.length > 1 && (
          <button
            type="button"
            onClick={() => setIsPlayingSlideshow((p) => !p)}
            className="inline-flex items-center gap-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs hover:bg-white/20 cursor-pointer"
          >
            {isPlayingSlideshow ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
        )}

        {enabledPlaylist.length > 1 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={isPlaylistPaused ? t.actions.resumeSlideshow : t.actions.pauseSlideshow}
              title={isPlaylistPaused ? t.actions.resumeSlideshow : t.actions.pauseSlideshow}
              onClick={() => setIsPlaylistPaused((p) => !p)}
              className={`rounded-lg p-1.5 cursor-pointer ${
                isPlaylistPaused ? 'bg-amber-400 text-stone-950' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {isPlaylistPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() =>
                setCurrentPlaylistIndex(
                  (prev) => (prev - 1 + enabledPlaylist.length) % enabledPlaylist.length,
                )
              }
              className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <span className="font-mono-tabular text-[11px] px-1">
              {(currentPlaylistIndex % enabledPlaylist.length) + 1}/{enabledPlaylist.length}
            </span>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() =>
                setCurrentPlaylistIndex((prev) => (prev + 1) % enabledPlaylist.length)
              }
              className="rounded-lg bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>

            <select
              aria-label="Playlist slide transition"
              value={transitionStyle}
              onChange={(e) => setTransitionStyle(e.target.value as PlaylistTransitionId)}
              className="rounded-lg border border-white/20 bg-stone-900/90 px-2 py-1 text-[11px] font-medium text-white focus:outline-none cursor-pointer"
            >
              {PLAYLIST_TRANSITIONS.map((tr) => (
                <option key={tr.id} value={tr.id}>
                  {uiLang === 'bn' ? tr.nameBn : tr.nameEn}
                </option>
              ))}
            </select>

            <select
              aria-label="Playlist transition pace"
              value={transitionSpeed}
              onChange={(e) => setTransitionSpeed(e.target.value as PlaylistTransitionSpeed)}
              className="rounded-lg border border-white/20 bg-stone-900/90 px-2 py-1 text-[11px] font-medium text-white focus:outline-none cursor-pointer"
            >
              <option value="fast">Fast</option>
              <option value="gentle">Gentle</option>
              <option value="slow">Slow</option>
            </select>
          </div>
        )}

        {hasAnyMusic && (
          <button
            type="button"
            onClick={() => setIsPlayingMusic((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs hover:bg-white/20 whitespace-nowrap cursor-pointer"
          >
            <Music className="h-3.5 w-3.5" />
            {isPlayingMusic ? t.actions.pauseMusic : t.actions.playMusic}
          </button>
        )}

        <button
          type="button"
          aria-label="Mute rocket sound toggle"
          onClick={() => setMuteFireworksWithMusic((p) => !p)}
          className="rounded-xl bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"
          title={t.fields.muteFireworksWithMusic}
        >
          {shouldMuteFireworks ? (
            <VolumeX className="h-3.5 w-3.5 text-amber-400" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setAutoMatchDisplay((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs hover:bg-white/20 whitespace-nowrap cursor-pointer"
        >
          <Monitor className="h-3.5 w-3.5 text-amber-400" />
          <span>{autoMatchDisplay ? t.actions.autoFitDisplay : t.actions.keepPosterRatio}</span>
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-2.5 py-1.5 text-xs font-medium hover:bg-white/25 whitespace-nowrap cursor-pointer"
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          <span>{isFullscreen ? t.actions.exitFullscreen : t.actions.fullscreen}</span>
        </button>
      </div>

      {/* Live On-Screen Theme Switcher Drawer */}
      <AnimatePresence>
        {themeDrawerOpen && (
          <motion.div
            initial={{opacity: 0, y: 24}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 24}}
            transition={{duration: 0.22}}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(95vw,1080px)] rounded-2xl border border-white/15 bg-stone-950/92 p-3.5 text-white backdrop-blur-xl shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Palette className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-semibold tracking-wide">
                  {t.actions.changeTheme} ({orderedThemes.length})
                </span>
              </div>
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 text-xs text-stone-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={matchDesignAndFont}
                    onChange={(e) => setMatchDesignAndFont(e.target.checked)}
                    className="h-3.5 w-3.5 accent-amber-400"
                  />
                  <span>{t.actions.matchLayoutFont}</span>
                </label>
                <button
                  type="button"
                  aria-label="Close theme drawer"
                  onClick={() => setThemeDrawerOpen(false)}
                  className="rounded-lg bg-white/10 p-1 hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {orderedThemes.map((theme) => {
                const isSelected = activeConfig.themeId === theme.id && !activeConfig.useCustomColors;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => applyOnScreenTheme(theme.id)}
                    className={`group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all shrink-0 cursor-pointer ${
                      isSelected
                        ? 'border-amber-400 bg-white/15 ring-1 ring-amber-400'
                        : 'border-white/12 bg-white/5 hover:border-white/35 hover:bg-white/10'
                    }`}
                  >
                    <span
                      className="relative h-7 w-7 rounded-lg border shrink-0 flex items-center justify-center"
                      style={{backgroundColor: theme.bg, borderColor: theme.accent}}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{backgroundColor: theme.accent}}
                      />
                      {isSelected && (
                        <span className="absolute -top-1 -right-1 rounded-full bg-amber-400 p-0.5 text-stone-950">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                    </span>
                    <span className="max-w-[115px]">
                      <span className="block text-[11px] font-semibold text-white truncate">
                        {uiLang === 'bn' ? theme.nameBn : theme.nameEn}
                      </span>
                      <span className="block text-[9px] text-stone-400 truncate">
                        {theme.artStyle && theme.artStyle !== 'standard' ? 'Illustrated' : theme.defaultDesign.replace(/_/g, ' ')}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
