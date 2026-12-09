import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Cake,
  Check,
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  Download,
  Dumbbell,
  EyeOff,
  Flame,
  Gem,
  Globe,
  GraduationCap,
  HeartHandshake,
  LayoutGrid,
  Layers,
  Maximize2,
  Megaphone,
  Minimize2,
  Monitor,
  Music,
  Palette,
  Pause,
  Pin,
  Play,
  Quote,
  Radio,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  Trophy,
  Tv,
  Upload,
  UtensilsCrossed,
  Vote,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type CSSProperties,
} from 'react';
import {FireworksCanvas, type FireworksHandle} from './components/FireworksCanvas';
import {PlaylistPanel} from './components/PlaylistPanel';
import {PosterCanvas} from './components/PosterCanvas';
import {SmartTvDisplay} from './components/SmartTvDisplay';
import {StudioSidebar} from './components/StudioSidebar';
import {YouTubeAudioPlayer} from './components/YouTubeAudioPlayer';
import {
  DESIGN_STYLES,
  FONT_STYLES,
  FRAME_OPTIONS,
  MOTION_GRAPHICS,
  POSTER_TEMPLATES,
  THEMES,
  buildPosterFromTemplate,
} from './data/presets';
import {DICTIONARY, UI_LANGUAGE_OPTIONS} from './i18n';
import type {
  DesignStyleId,
  FrameStyle,
  Language,
  MotionGraphicId,
  PlaylistSlide,
  PlaylistTransitionId,
  PlaylistTransitionSpeed,
  PosterCategory,
  PosterConfig,
  TemplateRenderMode,
  ThemeId,
} from './types';
import {startBuiltinMusic, stopBuiltinMusic} from './utils/audioEngine';
import {exportElementAsImage} from './utils/exportPoster';

const STORAGE_KEY_CONFIG = 'utsavscreen_poster_v2';
const STORAGE_KEY_PLAYLIST = 'utsavscreen_playlist_v2';
const STORAGE_KEY_TRANSITION = 'utsavscreen_transition_v1';

type WorkspaceView = 'purpose' | 'templates' | 'editor';

interface PurposeCardMeta {
  id: PosterCategory;
  icon: typeof Cake;
  descEn: string;
  descBn: string;
  tintClass: string;
}

const PURPOSE_CARDS: PurposeCardMeta[] = [
  {
    id: 'offer_menu',
    icon: UtensilsCrossed,
    descEn: 'Restaurant TV menus, cafe combos, chef specials & discounts',
    descBn: 'রেস্তোরাঁ টিভি মেনু, ক্যাফে কম্বো ও স্পেশাল ছাড়',
    tintClass: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'company_ad',
    icon: Megaphone,
    descEn: 'Shop flash sales, LED billboards, product launches & promo codes',
    descBn: 'দোকানের ফ্ল্যাশ অফার, প্রোডাক্ট লঞ্চ ও বিলবোর্ড অ্যাড',
    tintClass: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'birthday',
    icon: Cake,
    descEn: 'Birthday portraits, floating balloons, pinboards & party music',
    descBn: 'জন্মদিনের ছবি, অ্যানিমেটেড বেলুন, পিনবোর্ড ও পার্টি গান',
    tintClass: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  {
    id: 'banner_notice',
    icon: Pin,
    descEn: 'Store grand openings, office pinboards & public announcements',
    descBn: 'গ্র্যান্ড ওপেনিং, অফিস নোটিশ বোর্ড ও পাবলিক ঘোষণা',
    tintClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'clinic_wellness',
    icon: Stethoscope,
    descEn: 'Clinic doctor rosters, checkup packs, beauty salon & spa menus',
    descBn: 'ডাক্তার চেম্বার, হেলথ চেকআপ, স্যালন ও স্পা রেট কার্ড',
    tintClass: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  {
    id: 'gym_fitness',
    icon: Dumbbell,
    descEn: 'Gym membership flash deals, yoga schedules & coaching batches',
    descBn: 'জিম মেম্বারশিপ অফার, ইয়োগা ও কোচিং ক্লাস রুটিন',
    tintClass: 'bg-red-50 text-red-700 border-red-200',
  },
  {
    id: 'live_schedule',
    icon: Radio,
    descEn: 'YouTube live starting-soon TVs & conference event timetables',
    descBn: 'YouTube লাইভ স্ট্রিম ও সেমিনার স্টেজ সময়সূচি',
    tintClass: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  },
  {
    id: 'real_estate',
    icon: Building2,
    descEn: 'Apartment open house tours, property booking & showroom screens',
    descBn: 'ফ্ল্যাট বিক্রয়, ওপেন হাউস ও প্রোপার্টি ডিসপ্লে',
    tintClass: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'wedding_invite',
    icon: HeartHandshake,
    descEn: 'Wedding, nikah, haldi & reception digital welcome invitations',
    descBn: 'বিয়ে, ওয়ালিমা ও গায়ে হলুদের ডিজিটাল দাওয়াত কার্ড',
    tintClass: 'bg-pink-50 text-pink-700 border-pink-200',
  },
  {
    id: 'employee_month',
    icon: Award,
    descEn: 'Employee of the Month awards & quarterly team leaderboards',
    descBn: 'এমপ্লয়ি অব দ্য মান্থ সম্মাননা ও টিম লিডারবোর্ড',
    tintClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'election',
    icon: Vote,
    descEn: 'Candidate campaign banners, election symbols & pledge lists',
    descBn: 'নির্বাচনী প্রচারণা পোস্টার, প্রতীক ও ইশতেহার',
    tintClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    id: 'festival',
    icon: Sparkles,
    descEn: 'Eid, Durga Puja, Diwali & cultural celebration greetings',
    descBn: 'ঈদ, পূজা, দীপাবলি ও সাংস্কৃতিক উৎসবের শুভেচ্ছা',
    tintClass: 'bg-orange-50 text-orange-700 border-orange-200',
  },
  {
    id: 'sports_event',
    icon: Trophy,
    descEn: 'Tournament match day posters & cafe live screening watch parties',
    descBn: 'খেলাধুলার টুর্নামেন্ট ও লাইভ ম্যাচ স্ক্রিনিং ব্যানার',
    tintClass: 'bg-lime-50 text-lime-800 border-lime-200',
  },
  {
    id: 'hiring_admission',
    icon: Briefcase,
    descEn: 'We Are Hiring job boards & school or course admission alerts',
    descBn: 'চাকরির নিয়োগ ও স্কুল-কোর্স ভর্তির বিজ্ঞপ্তি',
    tintClass: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    id: 'welcome',
    icon: DoorOpen,
    descEn: 'Hotel lobby Wi-Fi screens, reception welcomes & guest guides',
    descBn: 'হোটেল লবি, অতিথি বরণ ও গেস্ট ওয়াই-ফাই ডিসপ্লে',
    tintClass: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  },
  {
    id: 'anniversary',
    icon: Gem,
    descEn: 'Wedding anniversaries, milestone tributes & romantic slideshows',
    descBn: 'বিবাহবার্ষিকী, মাইলস্টোন শুভেচ্ছা ও স্লাইডশো',
    tintClass: 'bg-rose-50 text-rose-800 border-rose-200',
  },
  {
    id: 'graduation',
    icon: GraduationCap,
    descEn: 'Convocation honors, dean’s list & Class of 2026 celebrations',
    descBn: 'সমাবর্তন, গ্র্যাজুয়েশন ও কৃতী শিক্ষার্থী সম্মাননা',
    tintClass: 'bg-purple-50 text-purple-800 border-purple-200',
  },
  {
    id: 'quote_motivation',
    icon: Quote,
    descEn: 'Daily office team culture pinboards & inspirational quotes',
    descBn: 'টিম অনুপ্রেরণা, কোটেশন ও সচেতনতা বোর্ড',
    tintClass: 'bg-stone-100 text-stone-800 border-stone-300',
  },
];

function loadSavedConfig(): PosterConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CONFIG);
    if (raw) {
      const parsed = JSON.parse(raw) as PosterConfig;
      if (parsed && parsed.templateId && parsed.headline !== undefined) {
        return {
          ...parsed,
          photos: Array.isArray(parsed.photos) ? parsed.photos : [],
          menuItems: Array.isArray(parsed.menuItems) ? parsed.menuItems : [],
        };
      }
    }
  } catch {
    // Fallback to default preset
  }
  return buildPosterFromTemplate(POSTER_TEMPLATES[0], 'en');
}

function loadSavedPlaylist(): PlaylistSlide[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PLAYLIST);
    if (raw) {
      const parsed = JSON.parse(raw) as PlaylistSlide[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default playlist
  }
  return [
    {
      id: 'slide-init-1',
      title: POSTER_TEMPLATES[0].nameEn,
      durationSec: 8,
      enabled: true,
      config: buildPosterFromTemplate(POSTER_TEMPLATES[0], 'en'),
    },
    {
      id: 'slide-init-2',
      title: POSTER_TEMPLATES[2].nameEn,
      durationSec: 8,
      enabled: true,
      config: buildPosterFromTemplate(POSTER_TEMPLATES[2], 'en'),
    },
  ];
}

export default function App() {
  const [uiLang, setUiLang] = useState<Language>('en');
  const [workspaceView, setWorkspaceView] = useState<WorkspaceView>('purpose');
  const [editorTemplateSwitcherOpen, setEditorTemplateSwitcherOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<'all' | PosterCategory>('all');
  const [renderModeFilter, setRenderModeFilter] = useState<TemplateRenderMode>('all');
  const [templateQuery, setTemplateQuery] = useState('');
  const [config, setConfig] = useState<PosterConfig>(() => loadSavedConfig());
  const [playlist, setPlaylist] = useState<PlaylistSlide[]>(() => loadSavedPlaylist());

  const [displayModeOpen, setDisplayModeOpen] = useState(false);
  const [tvPlaylistMode, setTvPlaylistMode] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [autoRockets, setAutoRockets] = useState(false);
  const [autoConfetti, setAutoConfetti] = useState(false);
  const [isExporting, setIsExporting] = useState<'png' | 'jpg' | null>(null);
  const [isStageFullscreen, setIsStageFullscreen] = useState(false);
  const [autoFitFullscreen, setAutoFitFullscreen] = useState(true);
  const [stageThemeDrawerOpen, setStageThemeDrawerOpen] = useState(false);
  const [stageMatchDesign, setStageMatchDesign] = useState(true);
  const [stageControlsVisible, setStageControlsVisible] = useState(true);
  const [stageCleanLock, setStageCleanLock] = useState(false);
  const [transitionStyle, setTransitionStyle] = useState<PlaylistTransitionId>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_TRANSITION);
      if (raw) {
        const parsed = JSON.parse(raw) as {style?: PlaylistTransitionId};
        if (parsed.style) return parsed.style;
      }
    } catch {
      // Ignore
    }
    return 'fade';
  });
  const [transitionSpeed, setTransitionSpeed] = useState<PlaylistTransitionSpeed>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_TRANSITION);
      if (raw) {
        const parsed = JSON.parse(raw) as {speed?: PlaylistTransitionSpeed};
        if (parsed.speed) return parsed.speed;
      }
    } catch {
      // Ignore
    }
    return 'gentle';
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const posterRef = useRef<HTMLDivElement | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const stageHideTimerRef = useRef<number | null>(null);

  const t = DICTIONARY[uiLang] || DICTIONARY.en;

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const orderedStageThemes = useMemo(() => {
    const all = Object.values(THEMES);
    const recommended = all.filter((th) => th.recommendedFor.includes(config.category));
    const illustrated = all.filter(
      (th) => !th.recommendedFor.includes(config.category) && th.artStyle && th.artStyle !== 'standard',
    );
    const rest = all.filter(
      (th) => !th.recommendedFor.includes(config.category) && (!th.artStyle || th.artStyle === 'standard'),
    );
    return [...recommended, ...illustrated, ...rest];
  }, [config.category]);

  const applyStageTheme = useCallback(
    (themeId: ThemeId) => {
      const theme = THEMES[themeId];
      if (!theme) return;
      setConfig((prev) => ({
        ...prev,
        themeId,
        useCustomColors: false,
        ...(stageMatchDesign
          ? {
              designStyle: theme.defaultDesign,
              fontStyle: theme.recommendedFont,
              frameStyle: theme.recommendedFrame,
              photoLayout: theme.defaultDesign === 'magazine_cover_bleed' ? 'backdrop' : 'framed',
            }
          : {}),
      }));
    },
    [stageMatchDesign],
  );

  const stepStageTheme = useCallback(
    (dir: -1 | 1) => {
      if (orderedStageThemes.length === 0) return;
      const idx = orderedStageThemes.findIndex((th) => th.id === config.themeId);
      const base = idx === -1 ? 0 : idx;
      const next = orderedStageThemes[(base + dir + orderedStageThemes.length) % orderedStageThemes.length];
      applyStageTheme(next.id);
    },
    [orderedStageThemes, config.themeId, applyStageTheme],
  );

  // Persist current poster and playlist cleanly in browser storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
    } catch {
      // Ignore quota errors on large embedded photos
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PLAYLIST, JSON.stringify(playlist));
    } catch {
      // Ignore quota errors
    }
  }, [playlist]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_TRANSITION,
        JSON.stringify({style: transitionStyle, speed: transitionSpeed}),
      );
    } catch {
      // Ignore
    }
  }, [transitionStyle, transitionSpeed]);

  const scheduleStageAutoHide = useCallback(() => {
    if (stageHideTimerRef.current) window.clearTimeout(stageHideTimerRef.current);
    if (isStageFullscreen && !stageThemeDrawerOpen) {
      stageHideTimerRef.current = window.setTimeout(() => setStageControlsVisible(false), 2200);
    }
  }, [isStageFullscreen, stageThemeDrawerOpen]);

  const bumpStageControls = useCallback(() => {
    if (!isStageFullscreen || stageCleanLock) return;
    setStageControlsVisible(true);
    scheduleStageAutoHide();
  }, [isStageFullscreen, stageCleanLock, scheduleStageAutoHide]);

  const openStageControlsExplicitly = useCallback(() => {
    setStageCleanLock(false);
    setStageControlsVisible(true);
    if (stageHideTimerRef.current) window.clearTimeout(stageHideTimerRef.current);
    if (!stageThemeDrawerOpen) {
      stageHideTimerRef.current = window.setTimeout(() => setStageControlsVisible(false), 4500);
    }
  }, [stageThemeDrawerOpen]);

  const enableStageCleanDisplay = useCallback(() => {
    setStageThemeDrawerOpen(false);
    setStageCleanLock(true);
    setStageControlsVisible(false);
    if (stageHideTimerRef.current) window.clearTimeout(stageHideTimerRef.current);
  }, []);

  useEffect(() => {
    if (isStageFullscreen && stageControlsVisible && !stageThemeDrawerOpen) {
      scheduleStageAutoHide();
    } else if (stageHideTimerRef.current) {
      window.clearTimeout(stageHideTimerRef.current);
    }
    return () => {
      if (stageHideTimerRef.current) window.clearTimeout(stageHideTimerRef.current);
    };
  }, [isStageFullscreen, stageControlsVisible, stageThemeDrawerOpen, scheduleStageAutoHide]);

  // Fullscreen & Escape listener
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsStageFullscreen(false);
        setStageThemeDrawerOpen(false);
        setStageCleanLock(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape' && isStageFullscreen) {
        if (stageThemeDrawerOpen) {
          setStageThemeDrawerOpen(false);
          return;
        }
        setIsStageFullscreen(false);
        setStageCleanLock(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      } else if (isStageFullscreen && (e.key === 'h' || e.key === 'H' || e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        if (stageControlsVisible || stageThemeDrawerOpen) {
          enableStageCleanDisplay();
        } else {
          openStageControlsExplicitly();
        }
      } else if (isStageFullscreen && e.key === 'ArrowRight') {
        stepStageTheme(1);
      } else if (isStageFullscreen && e.key === 'ArrowLeft') {
        stepStageTheme(-1);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    enableStageCleanDisplay,
    isStageFullscreen,
    openStageControlsExplicitly,
    stageControlsVisible,
    stageThemeDrawerOpen,
    stepStageTheme,
  ]);

  const toggleStageFullscreen = async () => {
    if (!isStageFullscreen) {
      setIsStageFullscreen(true);
      setStageCleanLock(true);
      setStageControlsVisible(false);
      setStageThemeDrawerOpen(false);
      try {
        await stageContainerRef.current?.requestFullscreen();
      } catch {
        // Full-viewport overlay remains active inside embedded frames
      }
    } else {
      setIsStageFullscreen(false);
      setStageThemeDrawerOpen(false);
      setStageCleanLock(false);
      setStageControlsVisible(true);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  // Studio Slideshow rotation
  useEffect(() => {
    if (displayModeOpen || config.photos.length <= 1) return;
    const ms = Math.max(2, config.slideshowIntervalSec) * 1000;
    const timer = window.setInterval(() => {
      setCurrentPhotoIndex((prev) => (prev + 1) % config.photos.length);
    }, ms);
    return () => window.clearInterval(timer);
  }, [displayModeOpen, config.photos.length, config.slideshowIntervalSec]);

  // Studio Built-in Music playback
  useEffect(() => {
    if (!displayModeOpen && isMusicPlaying && config.musicMode === 'builtin') {
      startBuiltinMusic(config.builtinTrackId);
    } else if (!displayModeOpen) {
      stopBuiltinMusic();
    }
    return () => {
      if (!displayModeOpen) stopBuiltinMusic();
    };
  }, [displayModeOpen, isMusicPlaying, config.musicMode, config.builtinTrackId]);

  const handleSelectTemplate = (presetId: string, openEditor = true) => {
    const preset = POSTER_TEMPLATES.find((p) => p.id === presetId);
    if (!preset) return;
    const posterLang = config.language || uiLang;
    setConfig(buildPosterFromTemplate(preset, posterLang));
    setCurrentPhotoIndex(0);
    if (openEditor) {
      setWorkspaceView('editor');
      setEditorTemplateSwitcherOpen(false);
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const classifyTemplateMode = useCallback(
    (tpl: (typeof POSTER_TEMPLATES)[number]): Exclude<TemplateRenderMode, 'all'> => {
      const ds = tpl.shared.designStyle || THEMES[tpl.shared.themeId]?.defaultDesign;
      const motion = tpl.shared.motionPreset || 'none';
      if (
        ds === 'perspective_3d_stage' ||
        ds === 'isometric_layered_cards' ||
        ds === 'luxury_kinetic_card' ||
        motion === 'holo_3d_rings' ||
        motion === 'cosmic_starfield_3d'
      ) {
        return '3d';
      }
      const isDynamicDs = DESIGN_STYLES.find((d) => d.id === ds)?.isDynamic;
      if ((motion && motion !== 'none') || isDynamicDs) {
        return 'motion';
      }
      return 'static';
    },
    [],
  );

  const handleShuffleTemplate = (openEditor = false) => {
    const byCat =
      categoryFilter === 'all'
        ? POSTER_TEMPLATES
        : POSTER_TEMPLATES.filter((tpl) => tpl.category === categoryFilter);
    const byMode =
      renderModeFilter === 'all'
        ? byCat
        : byCat.filter((tpl) => classifyTemplateMode(tpl) === renderModeFilter);
    const basePool = byMode.length > 0 ? byMode : byCat;
    const pool = basePool.length > 1 ? basePool.filter((t) => t.id !== config.templateId) : basePool;
    const pick = pool[Math.floor(Math.random() * pool.length)] || POSTER_TEMPLATES[0];
    if (!pick) return;
    handleSelectTemplate(pick.id, openEditor);
    showToast(uiLang === 'bn' ? `নতুন টেমপ্লেট: ${pick.nameBn}` : `Loaded: ${pick.nameEn}`);
  };

  const handleShuffleStudioLook = () => {
    const recommended = orderedStageThemes.filter((th) => th.recommendedFor.includes(config.category));
    const pool = recommended.length > 1 ? recommended : orderedStageThemes;
    const candidates = pool.filter((th) => th.id !== config.themeId);
    const pick =
      candidates.length > 0 ? candidates[Math.floor(Math.random() * candidates.length)] : pool[0];
    if (!pick) return;
    setConfig((prev) => ({
      ...prev,
      themeId: pick.id,
      useCustomColors: false,
      designStyle: pick.defaultDesign,
      fontStyle: pick.recommendedFont,
      frameStyle: pick.recommendedFrame,
      photoLayout: pick.defaultDesign === 'magazine_cover_bleed' ? 'backdrop' : 'framed',
    }));
    showToast(uiLang === 'bn' ? `নতুন ডিজাইন: ${pick.nameBn}` : `Switched look: ${pick.nameEn}`);
  };

  const handleExport = async (format: 'png' | 'jpg') => {
    if (!posterRef.current) return;
    setIsExporting(format);
    try {
      await exportElementAsImage(
        posterRef.current,
        format,
        config.recipientName || config.headline || 'poster-design',
      );
      showToast(`HD ${format.toUpperCase()} poster downloaded`);
    } catch {
      showToast('Export failed — try again');
    } finally {
      setIsExporting(null);
    }
  };

  const handleQuickPhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      if (!result) return;
      const photoId = `quick-${Date.now()}`;
      setConfig((prev) => ({
        ...prev,
        photos: [
          {
            id: photoId,
            url: result,
            caption: prev.recipientName || file.name.replace(/\.[^.]+$/, ''),
          },
          ...prev.photos,
        ].slice(0, 16),
      }));
      setCurrentPhotoIndex(0);
      showToast('Portrait photo added to poster');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddToPlaylist = () => {
    const newSlide: PlaylistSlide = {
      id: `slide-${Date.now()}`,
      title: config.headline || config.recipientName || 'Poster Slide',
      durationSec: 10,
      enabled: true,
      config: JSON.parse(JSON.stringify(config)) as PosterConfig,
    };
    setPlaylist((prev) => [...prev, newSlide]);
    showToast('Added poster to playlist');
  };

  const handleLaunchDisplayMode = (asPlaylist = false) => {
    setTvPlaylistMode(asPlaylist);
    setIsMusicPlaying(false);
    stopBuiltinMusic();
    setDisplayModeOpen(true);
  };

  const filteredTemplates = useMemo(() => {
    const byCategory =
      categoryFilter === 'all'
        ? POSTER_TEMPLATES
        : POSTER_TEMPLATES.filter((tpl) => tpl.category === categoryFilter);
    const byMode =
      renderModeFilter === 'all'
        ? byCategory
        : byCategory.filter((tpl) => classifyTemplateMode(tpl) === renderModeFilter);
    const q = templateQuery.trim().toLowerCase();
    if (!q) return byMode;
    return byMode.filter((tpl) => {
      const hay = `${tpl.nameEn} ${tpl.nameBn} ${tpl.previewTagEn} ${tpl.previewTagBn} ${tpl.category}`.toLowerCase();
      return hay.includes(q);
    });
  }, [categoryFilter, renderModeFilter, templateQuery, classifyTemplateMode]);

  if (displayModeOpen) {
    return (
      <SmartTvDisplay
        uiLang={uiLang}
        initialConfig={config}
        initialPlaylist={playlist}
        initialPlaylistRunning={tvPlaylistMode}
        initialTransition={transitionStyle}
        initialTransitionSpeed={transitionSpeed}
        initialAutoRockets={autoRockets}
        initialAutoConfetti={autoConfetti}
        onSyncConfig={setConfig}
        onSyncPlaylist={setPlaylist}
        onExit={() => setDisplayModeOpen(false)}
      />
    );
  }

  const shouldMuteStudioFireworks =
    config.muteFireworksWithMusic && isMusicPlaying && config.musicMode !== 'none';

  const activeTheme = THEMES[config.themeId] || THEMES.midnight_velvet;
  const activePresetMeta =
    POSTER_TEMPLATES.find((p) => p.id === config.templateId) || POSTER_TEMPLATES[0];

  const renderVisualTemplateCard = (tpl: (typeof POSTER_TEMPLATES)[number], compact = false) => {
    const theme = THEMES[tpl.shared.themeId];
    const isSelected = config.templateId === tpl.id;
    const isIllustrated = theme.artStyle && theme.artStyle !== 'standard';
    const designStyle = tpl.shared.designStyle || theme.defaultDesign;
    const fontClass =
      FONT_STYLES.find((f) => f.id === tpl.shared.fontStyle)?.className || 'font-display-en';
    const miniHeadline =
      uiLang === 'bn' ? tpl.bn.headline || tpl.nameBn : tpl.en.headline || tpl.nameEn;
    const cardVars = {
      '--tpl-bg': theme.bg,
      '--tpl-text': theme.text,
      '--tpl-muted': theme.muted,
      '--tpl-accent': theme.accent,
    } as CSSProperties;

    return (
      <button
        key={tpl.id}
        type="button"
        data-selected={isSelected ? 'true' : 'false'}
        style={cardVars}
        onClick={() => handleSelectTemplate(tpl.id, true)}
        className={`template-card-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl border text-start cursor-pointer ${
          compact ? 'p-2.5' : 'p-3'
        }`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-xl border flex flex-col justify-between ${
            compact ? 'mb-2 aspect-[16/9] p-2' : 'mb-2.5 aspect-[16/10] p-2.5'
          }`}
          style={{
            backgroundColor: theme.bg,
            borderColor: theme.border,
            color: theme.text,
          }}
        >
          {designStyle === 'swiss_diagonal_bold' && (
            <div
              className="pointer-events-none absolute -right-4 -top-4 h-12 w-24 rotate-12 opacity-25"
              style={{backgroundColor: theme.accent}}
            />
          )}
          {designStyle === 'bauhaus_modular' && (
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-2 opacity-85"
              style={{backgroundColor: theme.accent}}
            />
          )}
          {designStyle === 'split_sidebar_poster' && (
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 border-r opacity-90"
              style={{backgroundColor: theme.surface, borderColor: theme.border}}
            />
          )}
          {designStyle === 'royal_arch_crest' && (
            <div
              className="pointer-events-none absolute inset-x-4 top-2 bottom-1 rounded-t-full border opacity-45"
              style={{borderColor: theme.accent}}
            />
          )}
          {designStyle === 'gala_spotlight_frame' && (
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-full border border-dashed opacity-45"
              style={{borderColor: theme.accent}}
            />
          )}
          {designStyle === 'pinboard_bulletin' && (
            <span className="pointer-events-none absolute right-2.5 top-2.5 h-6 w-5 rounded-[2px] bg-white shadow rotate-6 border border-stone-200" />
          )}
          {designStyle === 'neon_cyber_stage' && (
            <div
              className="pointer-events-none absolute inset-1.5 rounded-lg border opacity-75"
              style={{borderColor: theme.accent, boxShadow: `0 0 10px ${theme.accent}`}}
            />
          )}
          {(designStyle === 'aurora_glass_wave' || designStyle === 'prism_spectrum_motion') && (
            <div
              className="pointer-events-none absolute -left-3 -top-3 h-14 w-24 rounded-full blur-md opacity-45"
              style={{backgroundColor: theme.accent}}
            />
          )}
          {designStyle === 'dynamic_billboard_pro' && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2 opacity-80"
              style={{backgroundColor: theme.accent}}
            />
          )}
          {designStyle === 'luxury_kinetic_card' && (
            <div
              className="pointer-events-none absolute inset-2 rounded-xl border opacity-45"
              style={{borderColor: theme.accent}}
            />
          )}
          {designStyle === 'cinema_curtain_gala' && (
            <>
              <div
                className="pointer-events-none absolute inset-y-0 left-0 w-2 opacity-80"
                style={{backgroundColor: theme.accent}}
              />
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-2 opacity-80"
                style={{backgroundColor: theme.accent}}
              />
            </>
          )}

          {designStyle === 'perspective_3d_stage' && (
            <div
              className="pointer-events-none absolute inset-x-3 bottom-2 h-8 rounded-lg border opacity-55"
              style={{
                backgroundColor: theme.surface,
                borderColor: theme.accent,
                boxShadow: `0 6px 14px -4px ${theme.accent}66`,
              }}
            />
          )}
          {designStyle === 'isometric_layered_cards' && (
            <div
              className="pointer-events-none absolute right-2.5 top-2.5 h-10 w-16 rounded-md border opacity-55 -rotate-6"
              style={{backgroundColor: theme.surface, borderColor: theme.accent}}
            />
          )}
          {designStyle === 'kinetic_typography_poster' && (
            <div
              className="pointer-events-none absolute inset-x-2 top-5 h-px opacity-50"
              style={{backgroundColor: theme.accent}}
            />
          )}
          {designStyle === 'minimal_gallery_museum' && (
            <div
              className="pointer-events-none absolute inset-2 border opacity-45"
              style={{borderColor: theme.text}}
            />
          )}
          {designStyle === 'billboard_split_screen' && (
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-[38%] opacity-25"
              style={{backgroundColor: theme.accent}}
            />
          )}

          <div className="relative z-10 flex items-center justify-between gap-1.5">
            <span className="h-1 w-6 rounded-full" style={{backgroundColor: theme.accent}} />
            {(uiLang === 'bn' ? tpl.bn.offerBadge : tpl.en.offerBadge) && (
              <span
                className="rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider break-words max-w-[100px] leading-tight"
                style={{
                  backgroundColor: theme.accent,
                  color: theme.accentText,
                }}
              >
                {uiLang === 'bn' ? tpl.bn.offerBadge : tpl.en.offerBadge}
              </span>
            )}
          </div>

          <div className="relative z-10 my-auto">
            <p className={`${fontClass} text-xs font-bold leading-snug break-words`}>
              {miniHeadline}
            </p>
            <p className="mt-0.5 text-[9px] font-semibold break-words leading-snug" style={{color: theme.accent}}>
              {uiLang === 'bn' ? tpl.bn.recipientName : tpl.en.recipientName}
            </p>
          </div>
        </div>

        <div className="px-0.5">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="tpl-accent font-semibold break-words leading-snug">
              {t.categories[tpl.category]}
              {classifyTemplateMode(tpl) === '3d'
                ? ' · 3D'
                : classifyTemplateMode(tpl) === 'motion'
                  ? ' · Motion'
                  : isIllustrated
                    ? ' · Art'
                    : ' · Print'}
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/15"
                style={{backgroundColor: theme.bg}}
              />
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/15"
                style={{backgroundColor: theme.accent}}
              />
            </div>
          </div>
          <h3 className="mt-1 text-xs sm:text-sm font-bold break-words leading-snug">
            {uiLang === 'bn' ? tpl.nameBn : tpl.nameEn}
          </h3>
          {!compact && (
            <p className="tpl-muted mt-0.5 text-[11px] break-words leading-snug">
              {uiLang === 'bn' ? tpl.previewTagBn : tpl.previewTagEn}
            </p>
          )}
        </div>
      </button>
    );
  };

  return (
    <div
      dir={uiLang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#f6f5f2] text-stone-900 flex flex-col"
    >
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 py-3">
          <button
            type="button"
            onClick={() => {
              setWorkspaceView('purpose');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="font-display-en text-xl font-bold tracking-tight text-stone-950 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.brandName}
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600">
            <button
              type="button"
              onClick={() => {
                setWorkspaceView('purpose');
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workspaceView === 'purpose' ? 'text-stone-950 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {t.actions.stepPurpose}
            </button>
            <button
              type="button"
              onClick={() => {
                setWorkspaceView('templates');
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workspaceView === 'templates' ? 'text-stone-950 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {t.navTemplates}
            </button>
            <button
              type="button"
              onClick={() => {
                setWorkspaceView('editor');
                window.scrollTo({top: 0, behavior: 'smooth'});
              }}
              className={`hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                workspaceView === 'editor' ? 'text-stone-950 font-semibold underline underline-offset-4' : ''
              }`}
            >
              {t.navStudio}
            </button>
            <button
              type="button"
              onClick={() => {
                setWorkspaceView('editor');
                window.setTimeout(() => {
                  document.getElementById('playlist')?.scrollIntoView({behavior: 'smooth'});
                }, 80);
              }}
              className="hover:text-stone-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.navPlaylist}
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <label className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-stone-800 hover:border-stone-300 transition-colors">
              <Globe className="h-3.5 w-3.5 text-amber-700 shrink-0" />
              <select
                aria-label="Interface language"
                value={uiLang}
                onChange={(e) => setUiLang(e.target.value as Language)}
                className="bg-transparent text-xs font-medium text-stone-900 focus:outline-none cursor-pointer"
              >
                {UI_LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => handleLaunchDisplayMode(false)}
              className="inline-flex items-center gap-2 rounded-xl bg-stone-950 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-stone-800 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Tv className="h-4 w-4 text-amber-400" />
              <span>{t.launchTvBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 lg:px-8 py-5 sm:py-7 space-y-6"
      >
        {/* Interactive 3-Step Journey Breadcrumb Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200/80 bg-white px-4 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs">
            <button
              type="button"
              onClick={() => setWorkspaceView('purpose')}
              className={`rounded-lg px-2.5 py-1.5 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                workspaceView === 'purpose'
                  ? 'bg-stone-950 text-white'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {t.actions.stepPurpose}
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-stone-400 shrink-0" />
            <button
              type="button"
              onClick={() => setWorkspaceView('templates')}
              className={`rounded-lg px-2.5 py-1.5 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                workspaceView === 'templates'
                  ? 'bg-stone-950 text-white'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {t.actions.stepTemplate}
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-stone-400 shrink-0" />
            <button
              type="button"
              onClick={() => setWorkspaceView('editor')}
              className={`rounded-lg px-2.5 py-1.5 font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                workspaceView === 'editor'
                  ? 'bg-stone-950 text-white'
                  : 'text-stone-600 hover:bg-stone-100'
              }`}
            >
              {t.actions.stepCustomize}
            </button>
          </div>

          <div className="flex items-center gap-2">
            {workspaceView !== 'editor' && (
              <button
                type="button"
                onClick={() => setWorkspaceView('editor')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 whitespace-nowrap cursor-pointer transition-colors"
              >
                <Palette className="h-3.5 w-3.5 text-amber-700" />
                <span>{t.actions.resumeLastDraft}</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            )}
            <button
              type="button"
              onClick={() => handleShuffleTemplate(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-stone-900 hover:bg-amber-100 whitespace-nowrap cursor-pointer transition-colors"
            >
              <Shuffle className="h-3.5 w-3.5 text-amber-700" />
              <span>{t.actions.shuffleTemplate}</span>
            </button>
          </div>
        </div>

        {/* STEP 1: Choose Use-Case / Purpose Screen */}
        {workspaceView === 'purpose' && (
          <section className="space-y-6">
            <div className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-white px-6 py-7 sm:px-8 sm:py-8 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-35 blur-3xl"
                style={{background: `radial-gradient(circle, ${activeTheme.accent}35, transparent 70%)`}}
              />
              <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                <div className="max-w-3xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-700">
                    {t.heroEyebrow} · {POSTER_TEMPLATES.length} Digital Templates
                  </p>
                  <h1
                    className="font-display-en mt-1.5 text-2xl sm:text-3xl lg:text-[2.25rem] lg:leading-[1.12] font-bold tracking-tight text-stone-950"
                    style={{textWrap: 'balance'}}
                  >
                    {t.actions.purposeTitle}
                  </h1>
                  <p className="mt-2 text-xs sm:text-sm text-stone-600 leading-relaxed max-w-2xl">
                    {t.actions.purposeSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('all');
                      setRenderModeFilter('all');
                      setTemplateQuery('');
                      setWorkspaceView('templates');
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-stone-900 hover:bg-stone-100 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <LayoutGrid className="h-4 w-4 text-amber-700" />
                    <span>{t.actions.browseAllTemplates} ({POSTER_TEMPLATES.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('all');
                      setRenderModeFilter('3d');
                      setTemplateQuery('');
                      setWorkspaceView('templates');
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-stone-900 hover:bg-amber-100 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Sparkles className="h-4 w-4 text-amber-700" />
                    <span>{t.actions.filter3dStyle}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShuffleTemplate(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-stone-950 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-stone-800 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Shuffle className="h-4 w-4 text-amber-400" />
                    <span>{t.actions.shuffleTemplate}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
              {PURPOSE_CARDS.map((card) => {
                const Icon = card.icon;
                const count = POSTER_TEMPLATES.filter((tpl) => tpl.category === card.id).length;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setCategoryFilter(card.id);
                      setTemplateQuery('');
                      setWorkspaceView('templates');
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 text-start shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-stone-900 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.tintClass}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono-tabular text-[11px] font-semibold text-stone-400 group-hover:text-stone-700">
                        {count} {count === 1 ? 'preset' : 'presets'}
                      </span>
                    </div>

                    <div className="mt-3.5">
                      <h2 className="font-display-en text-sm sm:text-base font-bold text-stone-950 group-hover:text-amber-800 transition-colors">
                        {t.categories[card.id]}
                      </h2>
                      <p className="mt-1 text-xs text-stone-500 leading-relaxed line-clamp-2">
                        {uiLang === 'bn' ? card.descBn : card.descEn}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-amber-700 opacity-85 group-hover:opacity-100">
                      <span>{uiLang === 'bn' ? 'টেমপ্লেট দেখুন' : 'View templates'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* STEP 2: Visual Mini-Poster Template Picker */}
        {workspaceView === 'templates' && (
          <section id="templates" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-stone-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setWorkspaceView('purpose')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{t.actions.changePurpose}</span>
                </button>
                <div className="flex items-baseline gap-2.5">
                  <h2 className="font-display-en text-lg sm:text-xl font-bold tracking-tight text-stone-950">
                    {t.categories[categoryFilter]}
                  </h2>
                  <span className="font-mono-tabular text-xs font-medium text-stone-500">
                    {filteredTemplates.length} presets
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400" />
                  <input
                    type="search"
                    value={templateQuery}
                    onChange={(e) => setTemplateQuery(e.target.value)}
                    placeholder={t.actions.searchTemplatesPlaceholder}
                    className="w-full rounded-xl border border-stone-200 bg-stone-50 pl-8 pr-3 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleShuffleTemplate(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-stone-900 hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  <Shuffle className="h-3.5 w-3.5 text-amber-700" />
                  <span>{t.actions.shuffleTemplate}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-stone-200/80 bg-white p-1.5 w-full shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                {(['all', ...PURPOSE_CARDS.map((p) => p.id)] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      categoryFilter === cat
                        ? 'bg-stone-950 text-white shadow-sm'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                    }`}
                  >
                    {t.categories[cat]}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 rounded-2xl border border-stone-200/80 bg-white p-1.5 shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-x-auto">
                {(
                  [
                    {id: 'all', label: t.actions.filterAllStyles},
                    {id: 'motion', label: t.actions.filterMotionStyle},
                    {id: '3d', label: t.actions.filter3dStyle},
                    {id: 'static', label: t.actions.filterStaticStyle},
                  ] as Array<{id: TemplateRenderMode; label: string}>
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setRenderModeFilter(m.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      renderModeFilter === m.id
                        ? 'bg-amber-500 text-stone-950 shadow-sm'
                        : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredTemplates.map((tpl) => renderVisualTemplateCard(tpl, false))}
            </div>
          </section>
        )}

        {/* STEP 3: Focused Studio Workspace (with In-Editor Template Switcher & Theme Switcher) */}
        {workspaceView === 'editor' && (
          <>
            {/* Quick Studio Switch Header: Change Template, Change Purpose, or Shuffle anytime */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter(config.category);
                      setWorkspaceView('templates');
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-100 whitespace-nowrap cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>{t.actions.backToTemplates}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setWorkspaceView('purpose');
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.actions.changePurpose}</span>
                  </button>
                  <div className="hidden sm:flex items-center gap-2 border-s border-stone-200 ps-3 min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 shrink-0">
                      {t.categories[config.category]}
                    </span>
                    <span className="text-stone-300 shrink-0">·</span>
                    <span className="text-xs font-bold text-stone-900 break-words leading-snug">
                      {uiLang === 'bn' ? activePresetMeta.nameBn : activePresetMeta.nameEn}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditorTemplateSwitcherOpen((p) => !p)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                      editorTemplateSwitcherOpen
                        ? 'border-stone-950 bg-stone-950 text-white'
                        : 'border-stone-300 bg-white text-stone-900 hover:bg-stone-100'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5 text-amber-600" />
                    <span>{t.actions.switchTemplateBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShuffleTemplate(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-stone-900 hover:bg-amber-100 whitespace-nowrap cursor-pointer"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-amber-700" />
                    <span>{t.actions.shuffleTemplate}</span>
                  </button>
                </div>
              </div>

              {/* Instant In-Editor Visual Template Switcher Drawer */}
              {editorTemplateSwitcherOpen && (
                <div className="border-t border-stone-200/80 pt-3 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                      {(['all', ...PURPOSE_CARDS.map((p) => p.id)] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategoryFilter(cat)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            categoryFilter === cat
                              ? 'bg-stone-950 text-white'
                              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                          }`}
                        >
                          {t.categories[cat]}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {(
                        [
                          {id: 'all', label: t.actions.filterAllStyles},
                          {id: 'motion', label: t.actions.filterMotionStyle},
                          {id: '3d', label: t.actions.filter3dStyle},
                          {id: 'static', label: t.actions.filterStaticStyle},
                        ] as Array<{id: TemplateRenderMode; label: string}>
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setRenderModeFilter(m.id)}
                          className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            renderModeFilter === m.id
                              ? 'bg-amber-400 text-stone-950'
                              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                      <button
                        type="button"
                        aria-label="Close template switcher"
                        onClick={() => setEditorTemplateSwitcherOpen(false)}
                        className="rounded-lg p-1 text-stone-500 hover:bg-stone-100 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                    {filteredTemplates.map((tpl) => renderVisualTemplateCard(tpl, true))}
                  </div>
                </div>
              )}
            </div>

        {/* Studio Workbench: Sticky Live Stage + Customizer */}
        <section id="studio" className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left Stage: Poster/Banner Preview + Export + Shuffle + Rocket/Confetti Bursts */}
          <div className="xl:col-span-7 xl:sticky xl:top-20 space-y-3">
            {/* Clean Two-Tier Stage Toolbar */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-2.5">
              {/* Row 1: Output, Photo, Shuffle & Stage Display */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isExporting !== null}
                    onClick={() => handleExport('png')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-stone-950 px-3.5 py-2 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-60 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {isExporting === 'png' ? t.actions.exporting : t.actions.exportPng}
                  </button>
                  <button
                    type="button"
                    disabled={isExporting !== null}
                    onClick={() => handleExport('jpg')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 disabled:opacity-60 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {isExporting === 'jpg' ? t.actions.exporting : t.actions.exportJpg}
                  </button>
                  <button
                    type="button"
                    onClick={handleShuffleStudioLook}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-stone-900 hover:bg-amber-100 whitespace-nowrap cursor-pointer transition-colors"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-amber-700" />
                    <span>{t.actions.shuffleStyle}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {config.category === 'birthday' && (
                    <label className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-stone-950 hover:bg-amber-400 whitespace-nowrap cursor-pointer transition-colors">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{t.fields.addBirthdayPhoto}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleQuickPhotoUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                  <button
                    type="button"
                    onClick={handleAddToPlaylist}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-100 whitespace-nowrap cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {t.actions.addToPlaylist}
                  </button>
                  <button
                    type="button"
                    onClick={toggleStageFullscreen}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-stone-950 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 whitespace-nowrap cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5 text-amber-400" />
                    {t.actions.fullscreen}
                  </button>
                </div>
              </div>

              {/* Row 2: Design Style, Live Motion, Fireworks, Confetti & Music Controls */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-stone-100 pt-2">
                <select
                  aria-label={t.fields.designStyle}
                  value={
                    config.designStyle ||
                    THEMES[config.themeId]?.defaultDesign ||
                    'editorial_split'
                  }
                  onChange={(e) => {
                    const dsId = e.target.value as DesignStyleId;
                    setConfig((prev) => ({
                      ...prev,
                      designStyle: dsId,
                      photoLayout: dsId === 'magazine_cover_bleed' ? 'backdrop' : 'framed',
                    }));
                  }}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:border-stone-400 focus:outline-none cursor-pointer"
                >
                  {DESIGN_STYLES.map((ds) => (
                    <option key={ds.id} value={ds.id}>
                      {uiLang === 'bn' ? ds.nameBn : ds.nameEn}
                      {ds.isDynamic ? (uiLang === 'bn' ? ' ★' : ' (Dynamic)') : ''}
                    </option>
                  ))}
                </select>

                <select
                  aria-label={t.fields.motionGraphic}
                  value={config.motionPreset || 'none'}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      motionPreset: e.target.value as MotionGraphicId,
                    }))
                  }
                  className="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-semibold text-stone-800 hover:border-stone-400 focus:outline-none cursor-pointer"
                >
                  {MOTION_GRAPHICS.map((mg) => (
                    <option key={mg.id} value={mg.id}>
                      {uiLang === 'bn' ? mg.nameBn : mg.nameEn}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => fireworksRef.current?.launchRockets(6)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-2.5 py-1.5 text-xs font-semibold text-stone-950 hover:bg-amber-400 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Flame className="h-3.5 w-3.5" />
                  {t.actions.launchFireworks}
                </button>
                <button
                  type="button"
                  aria-pressed={autoRockets}
                  onClick={() => setAutoRockets((p) => !p)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                    autoRockets
                      ? 'border-amber-600 bg-amber-400 text-stone-950 ring-2 ring-amber-300'
                      : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-100'
                  }`}
                >
                  <Flame className="h-3.5 w-3.5" />
                  {t.actions.autoRockets}: {autoRockets ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => fireworksRef.current?.launchConfetti()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-100 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  {t.actions.launchConfetti}
                </button>
                <button
                  type="button"
                  aria-pressed={autoConfetti}
                  onClick={() => setAutoConfetti((p) => !p)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                    autoConfetti
                      ? 'border-rose-600 bg-rose-600 text-white ring-2 ring-rose-300'
                      : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-100'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.actions.autoConfetti}: {autoConfetti ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => fireworksRef.current?.launchGrandCelebration()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 whitespace-nowrap cursor-pointer transition-colors"
                >
                  {t.actions.grandBurst}
                </button>
                {config.musicMode !== 'none' && (
                  <button
                    type="button"
                    onClick={() => setIsMusicPlaying((p) => !p)}
                    aria-label="Toggle music"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-100 whitespace-nowrap cursor-pointer"
                  >
                    {isMusicPlaying ? (
                      <Pause className="h-3.5 w-3.5 text-amber-600" />
                    ) : (
                      <Play className="h-3.5 w-3.5 text-emerald-700" />
                    )}
                    <Music className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Live Cinema-Grade Stage Container */}
            <div
              ref={stageContainerRef}
              onMouseMove={bumpStageControls}
              onDoubleClick={(e) => {
                if (!isStageFullscreen) return;
                if ((e.target as HTMLElement)?.closest('button, select, input, a')) return;
                if (stageControlsVisible || stageThemeDrawerOpen) {
                  enableStageCleanDisplay();
                } else {
                  openStageControlsExplicitly();
                }
              }}
              onTouchStart={isStageFullscreen && !stageCleanLock ? bumpStageControls : undefined}
              className={
                isStageFullscreen
                  ? 'fixed inset-0 z-50 flex items-center justify-center bg-black p-0'
                  : 'relative flex min-h-[380px] sm:min-h-[520px] items-center justify-center rounded-2xl border border-stone-800/80 bg-stone-950 p-4 sm:p-7 overflow-hidden shadow-[0_24px_48px_-24px_rgba(28,25,23,0.45)]'
              }
            >
              {!isStageFullscreen && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    background: `radial-gradient(circle at 50% 45%, ${activeTheme.accent}35 0%, transparent 65%)`,
                  }}
                />
              )}

              {isStageFullscreen && (
                <>
                  {!stageControlsVisible && !stageThemeDrawerOpen && (
                    <div className="absolute top-3 right-3 z-50 flex items-center gap-1.5 opacity-0 hover:opacity-95 focus-within:opacity-95 transition-opacity duration-200 p-1">
                      <button
                        type="button"
                        onClick={openStageControlsExplicitly}
                        title={t.actions.showControls}
                        aria-label={t.actions.showControls}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-stone-950/75 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur-md shadow-lg cursor-pointer"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{t.actions.showControls}</span>
                      </button>
                      <button
                        type="button"
                        onClick={toggleStageFullscreen}
                        title={t.actions.exitFullscreen}
                        aria-label={t.actions.exitFullscreen}
                        className="rounded-full border border-white/20 bg-stone-950/75 p-1.5 text-white backdrop-blur-md shadow-lg cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <div
                    className={`absolute top-4 left-1/2 -translate-x-1/2 z-50 flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-stone-950/88 px-3 py-2 text-white backdrop-blur-md shadow-2xl transition-opacity duration-300 max-w-[96vw] ${
                      stageControlsVisible || stageThemeDrawerOpen
                        ? 'opacity-100'
                        : 'opacity-0 pointer-events-none'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={enableStageCleanDisplay}
                      title={t.actions.hideControls}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-medium text-amber-300 hover:bg-white/20 whitespace-nowrap cursor-pointer"
                    >
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>{t.actions.hideControls}</span>
                    </button>
                    {/* Live Theme Switcher inside Stage Fullscreen */}
                    <div className="flex items-center gap-1 rounded-xl bg-white/10 p-0.5">
                      <button
                        type="button"
                        title={t.actions.prevTheme}
                        aria-label={t.actions.prevTheme}
                        onClick={() => stepStageTheme(-1)}
                        className="rounded-lg p-1.5 hover:bg-white/15 cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setStageThemeDrawerOpen((p) => !p)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                          stageThemeDrawerOpen
                            ? 'bg-amber-400 text-stone-950'
                            : 'hover:bg-white/15 text-white'
                        }`}
                      >
                        <Palette className="h-3.5 w-3.5" />
                        <span className="max-w-[130px] truncate">
                          {uiLang === 'bn' ? activeTheme.nameBn : activeTheme.nameEn}
                        </span>
                      </button>
                      <button
                        type="button"
                        title={t.actions.nextTheme}
                        aria-label={t.actions.nextTheme}
                        onClick={() => stepStageTheme(1)}
                        className="rounded-lg p-1.5 hover:bg-white/15 cursor-pointer"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <select
                      aria-label={t.fields.motionGraphic}
                      value={config.motionPreset || 'none'}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          motionPreset: e.target.value as MotionGraphicId,
                        }))
                      }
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
                      className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        autoRockets
                          ? 'bg-amber-400 text-stone-950 ring-2 ring-amber-200'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <Flame className="h-3.5 w-3.5" />
                      {t.actions.autoRockets}: {autoRockets ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => fireworksRef.current?.launchConfetti()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 whitespace-nowrap cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {t.actions.launchConfetti}
                    </button>
                    <button
                      type="button"
                      aria-pressed={autoConfetti}
                      onClick={() => setAutoConfetti((p) => !p)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        autoConfetti
                          ? 'bg-rose-600 text-white ring-2 ring-rose-300'
                          : 'bg-white/10 text-white hover:bg-white/20'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {t.actions.autoConfetti}: {autoConfetti ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoFitFullscreen((p) => !p)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-white/20 whitespace-nowrap cursor-pointer"
                    >
                      <Monitor className="h-3.5 w-3.5 text-amber-400" />
                      {autoFitFullscreen ? t.actions.autoFitDisplay : t.actions.keepPosterRatio}
                    </button>
                    <button
                      type="button"
                      onClick={toggleStageFullscreen}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/25 whitespace-nowrap cursor-pointer"
                    >
                      <Minimize2 className="h-3.5 w-3.5" />
                      {t.actions.exitFullscreen}
                    </button>
                  </div>

                  {stageThemeDrawerOpen && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(95vw,1080px)] rounded-2xl border border-white/15 bg-stone-950/92 p-3.5 text-white backdrop-blur-xl shadow-2xl">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <Palette className="h-4 w-4 text-amber-400" />
                          <span className="text-xs font-semibold">
                            {t.actions.changeTheme} ({orderedStageThemes.length})
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <label className="inline-flex items-center gap-2 text-xs text-stone-300 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={stageMatchDesign}
                              onChange={(e) => setStageMatchDesign(e.target.checked)}
                              className="h-3.5 w-3.5 accent-amber-400"
                            />
                            <span>{t.actions.matchLayoutFont}</span>
                          </label>
                          <button
                            type="button"
                            aria-label="Close theme switcher"
                            onClick={() => setStageThemeDrawerOpen(false)}
                            className="rounded-lg bg-white/10 p-1 hover:bg-white/20 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 overflow-x-auto pb-1">
                        {orderedStageThemes.map((theme) => {
                          const isSelected =
                            config.themeId === theme.id && !config.useCustomColors;
                          return (
                            <button
                              key={theme.id}
                              type="button"
                              onClick={() => applyStageTheme(theme.id)}
                              className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all shrink-0 cursor-pointer ${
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
                                  {theme.artStyle && theme.artStyle !== 'standard'
                                    ? 'Illustrated'
                                    : theme.defaultDesign.replace(/_/g, ' ')}
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}

              <PosterCanvas
                ref={posterRef}
                config={config}
                currentPhotoIndex={currentPhotoIndex}
                tvMode={isStageFullscreen}
                autoMatchDisplay={autoFitFullscreen}
              />

              {!isStageFullscreen && config.category === 'birthday' && config.photos.length === 0 && (
                <label className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-xl border border-amber-300/60 bg-stone-950/90 px-3.5 py-2 text-xs font-semibold text-amber-300 shadow-xl backdrop-blur-md hover:bg-stone-900 cursor-pointer transition-colors">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{t.fields.addBirthdayPhoto}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleQuickPhotoUpload}
                    className="hidden"
                  />
                </label>
              )}

              <FireworksCanvas
                ref={fireworksRef}
                muteSound={shouldMuteStudioFireworks}
                autoRockets={autoRockets}
                autoConfetti={autoConfetti}
              />
              {isStageFullscreen && config.musicMode === 'youtube' && isMusicPlaying && (
                <div
                  className={`absolute left-5 z-50 transition-all ${
                    stageThemeDrawerOpen ? 'bottom-44' : 'bottom-5'
                  }`}
                >
                  <YouTubeAudioPlayer
                    youtubeUrl={config.youtubeUrl}
                    playing={isMusicPlaying}
                    compact={true}
                    onStop={() => setIsMusicPlaying(false)}
                  />
                </div>
              )}
            </div>

            {/* Live On-Screen Theme Switcher Strip right below the preview screen */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-amber-700" />
                  <span className="text-xs font-semibold text-stone-900">
                    {t.actions.changeTheme}
                  </span>
                  <span className="font-mono-tabular text-[11px] text-stone-500">
                    ({uiLang === 'bn' ? activeTheme.nameBn : activeTheme.nameEn})
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {config.photos.length > 0 && (
                    <select
                      aria-label={t.fields.frameStyle}
                      value={config.frameStyle}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          frameStyle: e.target.value as FrameStyle,
                        }))
                      }
                      className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-medium text-stone-800 cursor-pointer"
                    >
                      {FRAME_OPTIONS.map((fr) => (
                        <option key={fr.id} value={fr.id}>
                          {uiLang === 'bn' ? fr.labelBn : fr.labelEn}
                        </option>
                      ))}
                    </select>
                  )}

                  {config.photos.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPhotoIndex((prev) => (prev + 1) % config.photos.length)
                      }
                      className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-mono-tabular font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
                    >
                      Photo {(currentPhotoIndex % config.photos.length) + 1}/{config.photos.length}
                    </button>
                  )}

                  <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={stageMatchDesign}
                      onChange={(e) => setStageMatchDesign(e.target.checked)}
                      className="h-3.5 w-3.5 accent-stone-900"
                    />
                    <span>{t.actions.matchLayoutFont}</span>
                  </label>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title={t.actions.prevTheme}
                      aria-label={t.actions.prevTheme}
                      onClick={() => stepStageTheme(-1)}
                      className="rounded-lg border border-stone-200 p-1.5 text-stone-700 hover:bg-stone-100 cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title={t.actions.nextTheme}
                      aria-label={t.actions.nextTheme}
                      onClick={() => stepStageTheme(1)}
                      className="rounded-lg border border-stone-200 p-1.5 text-stone-700 hover:bg-stone-100 cursor-pointer"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {orderedStageThemes.map((theme) => {
                  const selected = config.themeId === theme.id && !config.useCustomColors;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => applyStageTheme(theme.id)}
                      className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left shrink-0 transition-all cursor-pointer ${
                        selected
                          ? 'border-stone-950 bg-stone-950 text-white shadow-sm'
                          : 'border-stone-200 bg-stone-50/70 text-stone-800 hover:border-stone-400 hover:bg-white'
                      }`}
                    >
                      <span
                        className="h-5 w-5 rounded-md border shrink-0 flex items-center justify-center"
                        style={{backgroundColor: theme.bg, borderColor: theme.accent}}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{backgroundColor: theme.accent}}
                        />
                      </span>
                      <span className="max-w-[108px] truncate text-[11px] font-medium">
                        {uiLang === 'bn' ? theme.nameBn : theme.nameEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {!isStageFullscreen && config.musicMode === 'youtube' && isMusicPlaying && (
              <YouTubeAudioPlayer
                youtubeUrl={config.youtubeUrl}
                playing={isMusicPlaying}
                onStop={() => setIsMusicPlaying(false)}
              />
            )}
          </div>

          {/* Right Column: Studio Customizer */}
          <div className="xl:col-span-5">
            <StudioSidebar
              uiLang={uiLang}
              config={config}
              onChange={setConfig}
              onLaunchRockets={() => fireworksRef.current?.launchRockets(6)}
              onLaunchConfetti={() => fireworksRef.current?.launchConfetti()}
              autoRockets={autoRockets}
              autoConfetti={autoConfetti}
              onToggleAutoRockets={() => setAutoRockets((p) => !p)}
              onToggleAutoConfetti={() => setAutoConfetti((p) => !p)}
              isMusicPlaying={isMusicPlaying}
              onSetMusicPlaying={setIsMusicPlaying}
            />
          </div>
        </section>

        {/* Digital Signage Playlist Mode Section */}
        <PlaylistPanel
          uiLang={uiLang}
          playlist={playlist}
          transitionStyle={transitionStyle}
          transitionSpeed={transitionSpeed}
          onChangeTransitionStyle={setTransitionStyle}
          onChangeTransitionSpeed={setTransitionSpeed}
          onAddCurrent={handleAddToPlaylist}
          onUpdatePlaylist={setPlaylist}
          onLoadSlide={(slideCfg) => {
            setConfig(JSON.parse(JSON.stringify(slideCfg)) as PosterConfig);
            setCurrentPhotoIndex(0);
          }}
          onRunPlaylistTv={() => handleLaunchDisplayMode(true)}
        />
          </>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-stone-200/80 bg-white py-6 px-4 sm:px-6 lg:px-8 mt-4">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <span className="font-medium text-stone-700">
            {t.brandName} · Digital Poster &amp; Banner Studio
          </span>
          <span>Election · Celebration · Commercial Banners · HD PNG/JPG Export</span>
        </div>
      </footer>

      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-stone-950 px-4 py-2.5 text-xs font-medium text-white shadow-xl border border-white/10">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
