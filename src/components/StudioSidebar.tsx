import {
  CheckCircle2,
  Flame,
  ImagePlus,
  Music,
  Palette,
  Pause,
  Percent,
  Play,
  Plus,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import {useState, type ChangeEvent} from 'react';
import {
  BUILTIN_TRACKS,
  DESIGN_STYLES,
  FONT_STYLES,
  FRAME_OPTIONS,
  MOTION_GRAPHICS,
  STICKER_OPTIONS,
  THEMES,
  getLocalizedSampleOverrides,
} from '../data/presets';
import {DICTIONARY, POSTER_LANGUAGE_OPTIONS} from '../i18n';
import type {
  AspectRatioMode,
  BgMotionEffectId,
  BuiltinTrackId,
  DesignStyleId,
  FontStyleId,
  FrameStyle,
  HeadlineAnimationId,
  Language,
  MenuOfferItem,
  MotionGraphicId,
  MotionIntensity,
  MotionSpeed,
  MusicMode,
  PhotoAnimationId,
  PosterConfig,
  PosterLanguage,
  PosterPhoto,
  SlideshowEffect,
  StickerId,
  TextDirection,
  ThemeId,
  TickerDisplayStyle,
  TickerVisibilityMode,
} from '../types';

import {extractYoutubeVideoId} from '../utils/audioEngine';

type StudioTab = 'content' | 'design' | 'media' | 'audio';

interface StudioSidebarProps {
  uiLang: Language;
  config: PosterConfig;
  onChange: (updater: (prev: PosterConfig) => PosterConfig) => void;
  onLaunchRockets: () => void;
  onLaunchConfetti: () => void;
  autoRockets: boolean;
  autoConfetti: boolean;
  onToggleAutoRockets: () => void;
  onToggleAutoConfetti: () => void;
  isMusicPlaying: boolean;
  onSetMusicPlaying: (playing: boolean) => void;
}

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        let {width, height} = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Image decode failed'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsDataURL(file);
  });
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

interface ParsedPriceToken {
  amount: number;
  isBengali: boolean;
  hasDecimal: boolean;
  prefix: string;
  suffix: string;
}

function toAsciiDigits(str: string): string {
  return str.replace(/[০-৯]/g, (ch) => {
    const idx = BN_DIGITS.indexOf(ch);
    return idx >= 0 ? String(idx) : ch;
  });
}

function toBengaliDigits(str: string): string {
  return str.replace(/[0-9]/g, (ch) => BN_DIGITS[Number(ch)] ?? ch);
}

function parsePriceToken(raw: string): ParsedPriceToken | null {
  const match = raw.match(/([0-9০-৯][0-9০-৯,.]*)/);
  if (!match || match.index === undefined) return null;
  const numStr = match[1];
  const asciiNum = toAsciiDigits(numStr).replace(/,/g, '');
  const amount = Number.parseFloat(asciiNum);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return {
    amount,
    isBengali: /[০-৯]/.test(numStr),
    hasDecimal: numStr.includes('.'),
    prefix: raw.slice(0, match.index),
    suffix: raw.slice(match.index + numStr.length),
  };
}

function formatDiscountedPrice(amount: number, parsed: ParsedPriceToken): string {
  const formatted = parsed.hasDecimal
    ? amount.toFixed(2)
    : Math.round(amount).toLocaleString('en-US');
  const localized = parsed.isBengali ? toBengaliDigits(formatted) : formatted;
  return `${parsed.prefix}${localized}${parsed.suffix}`;
}

export function StudioSidebar({
  uiLang,
  config,
  onChange,
  onLaunchRockets,
  onLaunchConfetti,
  autoRockets,
  autoConfetti,
  onToggleAutoRockets,
  onToggleAutoConfetti,
  isMusicPlaying,
  onSetMusicPlaying,
}: StudioSidebarProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('content');
  const [themeChangesDesign, setThemeChangesDesign] = useState(true);
  const t = DICTIONARY[uiLang] || DICTIONARY.en;

  const updateField = <K extends keyof PosterConfig>(key: K, value: PosterConfig[K]) => {
    onChange((prev) => ({...prev, [key]: value}));
  };

  const applyTheme = (themeId: ThemeId) => {
    const theme = THEMES[themeId];
    onChange((prev) => ({
      ...prev,
      themeId,
      useCustomColors: false,
      ...(themeChangesDesign && theme
        ? {
            designStyle: theme.defaultDesign,
            fontStyle: theme.recommendedFont,
            frameStyle: theme.recommendedFrame,
            photoLayout: theme.defaultDesign === 'magazine_cover_bleed' ? 'backdrop' : 'framed',
          }
        : {}),
    }));
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 10);
    if (files.length === 0) return;
    const uploaded: PosterPhoto[] = [];
    for (const file of files) {
      try {
        const dataUrl = await compressImageFile(file);
        uploaded.push({
          id: `up-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: dataUrl,
          caption: file.name.replace(/\.[^.]+$/, ''),
        });
      } catch {
        // Skip unreadable image file
      }
    }
    if (uploaded.length > 0) {
      onChange((prev) => ({
        ...prev,
        photos: [...prev.photos, ...uploaded].slice(0, 16),
      }));
    }
    e.target.value = '';
  };

  const handleAddMenuItem = () => {
    const newItem: MenuOfferItem = {
      id: `m-${Date.now()}`,
      name:
        config.category === 'election'
          ? 'Community Pledge Item'
          : config.category === 'employee_month'
            ? 'Achievement Highlight'
            : uiLang === 'bn'
              ? 'নতুন স্পেশাল আইটেম'
              : 'New Special Item',
      price:
        config.category === 'election'
          ? `Pledge 0${config.menuItems.length + 1}`
          : config.category === 'employee_month'
            ? '100%'
            : uiLang === 'bn'
              ? '৳ ৪৫০'
              : '$14.00',
      note: '',
    };
    updateField('menuItems', [...config.menuItems, newItem]);
  };

  const applyPercentOffer = (percent: number) => {
    const isBn = config.language === 'bn' || uiLang === 'bn';
    const pctLabel = isBn ? toBengaliDigits(String(percent)) : String(percent);
    const badge = isBn ? `${pctLabel}% ছাড়` : `${percent}% OFF`;
    const summary = isBn
      ? `আজকের স্পেশাল অফার — সকল আইটেমে ${pctLabel}% ফ্ল্যাট ছাড়!`
      : `Limited-Time Shop Offer — Flat ${percent}% OFF Selected Items!`;
    onChange((prev) => ({
      ...prev,
      offerBadge: badge,
      offerSummary: summary,
      offerCode: prev.offerCode || `SAVE${percent}`,
      menuItems: prev.menuItems.map((item) => {
        const baseStr = item.originalPrice?.trim() || item.price;
        const parsed = parsePriceToken(baseStr);
        if (!parsed) {
          return {...item, itemOffer: badge};
        }
        const discounted = Math.max(0.01, parsed.amount * (1 - percent / 100));
        return {
          ...item,
          originalPrice: baseStr,
          price: formatDiscountedPrice(discounted, parsed),
          itemOffer: badge,
        };
      }),
    }));
  };

  const applyFlatDealOffer = (mode: 'bogo' | 'free_delivery' | 'combo') => {
    const isBn = config.language === 'bn' || uiLang === 'bn';
    const badge =
      mode === 'bogo'
        ? isBn
          ? 'বাই ১ গেট ১'
          : 'BUY 1 GET 1'
        : mode === 'free_delivery'
          ? isBn
            ? 'ফ্রি ডেলিভারি'
            : 'FREE DELIVERY'
          : isBn
            ? 'কম্বো ডিল'
            : 'COMBO DEAL';
    const summary =
      mode === 'bogo'
        ? isBn
          ? 'স্পেশাল অফার: ১টি কিনলেই ১টি ফ্রি — আজকের জন্য!'
          : 'Buy 1 Get 1 Free on Highlighted Items Today!'
        : mode === 'free_delivery'
          ? isBn
            ? 'সব অনলাইন ও ফোন অর্ডারে ফ্রি হোম ডেলিভারি!'
            : 'Complimentary Express Delivery on All Orders Today!'
          : isBn
            ? 'স্পেশাল কম্বো প্যাকেজে অতিরিক্ত সাশ্রয়!'
            : 'Exclusive Bundle & Combo Savings Available Now!';
    const tag = mode === 'bogo' ? 'BOGO' : mode === 'free_delivery' ? 'FREE SHIP' : 'COMBO';
    onChange((prev) => ({
      ...prev,
      offerBadge: badge,
      offerSummary: summary,
      menuItems: prev.menuItems.map((item) => ({
        ...item,
        itemOffer: item.itemOffer || tag,
      })),
    }));
  };

  const handleClearOffer = () => {
    onChange((prev) => ({
      ...prev,
      offerBadge: '',
      offerSummary: '',
      offerCode: '',
      menuItems: prev.menuItems.map((item) => ({
        ...item,
        price: item.originalPrice?.trim() ? item.originalPrice : item.price,
        originalPrice: '',
        itemOffer: '',
      })),
    }));
  };

  const isOfferCapableCategory =
    config.category === 'offer_menu' ||
    config.category === 'company_ad' ||
    config.category === 'banner_notice' ||
    config.category === 'clinic_wellness' ||
    config.category === 'gym_fitness' ||
    config.category === 'real_estate' ||
    config.menuItems.length > 0;

  const tabs: Array<{id: StudioTab; label: string; icon: typeof Type}> = [
    {id: 'content', label: t.studioTabs.content, icon: Type},
    {id: 'design', label: t.studioTabs.design, icon: Palette},
    {id: 'media', label: t.studioTabs.media, icon: ImagePlus},
    {id: 'audio', label: t.studioTabs.audio, icon: Music},
  ];

  const photoSectionTitle =
    config.category === 'election'
      ? 'Candidate Portrait / Campaign Photos'
      : config.category === 'employee_month'
        ? 'Employee Portrait / Team Award Photo'
        : config.category === 'birthday'
          ? t.fields.addBirthdayPhoto
          : config.category === 'company_ad' || config.category === 'real_estate'
            ? 'Brand Product / Property Visuals'
            : 'Poster Photo / Banner Visual';

  const allThemesList = Object.values(THEMES);
  const recommendedThemes = allThemesList.filter((th) =>
    th.recommendedFor.includes(config.category),
  );
  const otherThemes = allThemesList.filter((th) => !th.recommendedFor.includes(config.category));

  return (
    <div className="flex flex-col rounded-2xl border border-stone-200/90 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Segmented Studio Tab Switcher */}
      <div className="flex flex-wrap gap-1.5 border-b border-stone-200/80 p-2.5 bg-stone-50/80 rounded-t-2xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-stone-950 text-white shadow-sm'
                  : 'text-stone-600 hover:bg-stone-200/60 hover:text-stone-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5 space-y-4 max-h-[680px] xl:max-h-[calc(100vh-140px)] overflow-y-auto">
        {activeTab === 'content' && (
          <>
            <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold text-stone-800">
                  {t.fields.language}
                </label>
                <div className="flex items-center gap-1 rounded-lg bg-stone-200/70 p-0.5">
                  {(['ltr', 'rtl'] as TextDirection[]).map((dirOption) => (
                    <button
                      key={dirOption}
                      type="button"
                      onClick={() => updateField('textDirection', dirOption)}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-medium uppercase cursor-pointer ${
                        (config.textDirection || 'ltr') === dirOption
                          ? 'bg-white text-stone-900 shadow-sm'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {dirOption}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={config.language}
                  onChange={(e) => {
                    const nextLang = e.target.value as PosterLanguage;
                    const opt = POSTER_LANGUAGE_OPTIONS.find((o) => o.id === nextLang);
                    onChange((prev) => ({
                      ...prev,
                      language: nextLang,
                      textDirection: opt?.dir || 'ltr',
                    }));
                  }}
                  className="flex-1 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                >
                  {POSTER_LANGUAGE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    const sample = getLocalizedSampleOverrides(
                      config.category,
                      config.language,
                      config.templateId,
                    );
                    onChange((prev) => ({
                      ...prev,
                      kicker: sample.kicker ?? prev.kicker,
                      headline: sample.headline ?? prev.headline,
                      recipientName: sample.recipientName ?? prev.recipientName,
                      message: sample.message ?? prev.message,
                      eventDate: sample.eventDate ?? prev.eventDate,
                      eventLocation: sample.eventLocation ?? prev.eventLocation,
                      footerNote: sample.footerNote ?? prev.footerNote,
                      offerBadge: sample.offerBadge ?? prev.offerBadge,
                      offerSummary: sample.offerSummary ?? prev.offerSummary ?? '',
                      offerCode: sample.offerCode ?? prev.offerCode ?? '',
                      symbolLabel: sample.symbolLabel ?? prev.symbolLabel,
                      highlightsTitle: sample.highlightsTitle ?? prev.highlightsTitle,
                      menuItems: sample.menuItems
                        ? sample.menuItems.map((m) => ({...m}))
                        : prev.menuItems,
                    }));
                  }}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-800 hover:bg-stone-100 whitespace-nowrap cursor-pointer"
                >
                  {t.fields.fillSample}
                </button>
              </div>
              <p className="text-[11px] text-stone-500">{t.fields.allLanguagesHint}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.kicker}
                </label>
                <textarea
                  rows={2}
                  dir={config.textDirection || 'ltr'}
                  value={config.kicker}
                  onChange={(e) => updateField('kicker', e.target.value)}
                  className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none resize-y leading-snug"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.offerBadge}
                </label>
                <input
                  type="text"
                  dir={config.textDirection || 'ltr'}
                  value={config.offerBadge}
                  onChange={(e) => updateField('offerBadge', e.target.value)}
                  className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                {t.fields.headline}
              </label>
              <textarea
                rows={2}
                dir={config.textDirection || 'ltr'}
                value={config.headline}
                onChange={(e) => updateField('headline', e.target.value)}
                className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm font-medium text-stone-900 focus:border-stone-900 focus:outline-none resize-y leading-snug"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.recipientName}
                </label>
                <input
                  type="text"
                  dir={config.textDirection || 'ltr'}
                  value={config.recipientName}
                  onChange={(e) => updateField('recipientName', e.target.value)}
                  className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.symbolLabel}
                </label>
                <input
                  type="text"
                  dir={config.textDirection || 'ltr'}
                  value={config.symbolLabel}
                  placeholder={config.category === 'election' ? 'e.g. Symbol: Rising Sun' : 'Optional emblem label'}
                  onChange={(e) => updateField('symbolLabel', e.target.value)}
                  className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
            </div>

            {/* Quick Poster / Birthday / Candidate Photo Upload */}
            <div
              className={`rounded-xl border p-3 space-y-2.5 ${
                config.category === 'birthday'
                  ? 'border-amber-300 bg-amber-50/70'
                  : 'border-stone-200 bg-stone-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-stone-900">{photoSectionTitle}</span>
                <label className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer shrink-0">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{config.category === 'birthday' ? 'Upload Photo' : 'Add Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>
              {config.photos.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {config.photos.map((photo, idx) => (
                    <div key={photo.id} className="relative shrink-0">
                      <img
                        src={photo.url}
                        alt={photo.caption || `Photo ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-lg object-cover border border-stone-200"
                      />
                      <button
                        type="button"
                        aria-label="Remove photo"
                        onClick={() =>
                          updateField(
                            'photos',
                            config.photos.filter((p) => p.id !== photo.id),
                          )
                        }
                        className="absolute -top-1.5 -right-1.5 rounded-full bg-stone-900 p-1 text-white shadow hover:bg-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-2.5 w-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-stone-200/70 p-1">
                {(['framed', 'backdrop'] as const).map((layoutMode) => (
                  <button
                    key={layoutMode}
                    type="button"
                    onClick={() => updateField('photoLayout', layoutMode)}
                    className={`rounded-md py-1 text-[11px] font-medium cursor-pointer ${
                      (config.photoLayout || 'framed') === layoutMode
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {layoutMode === 'framed' ? 'Framed Portrait' : 'Full-Bleed Backdrop'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                {t.fields.message}
              </label>
              <textarea
                rows={3}
                dir={config.textDirection || 'ltr'}
                value={config.message}
                onChange={(e) => updateField('message', e.target.value)}
                className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.eventDate}
                </label>
                <input
                  type="text"
                  dir={config.textDirection || 'ltr'}
                  value={config.eventDate}
                  onChange={(e) => updateField('eventDate', e.target.value)}
                  className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.eventLocation}
                </label>
                <input
                  type="text"
                  dir={config.textDirection || 'ltr'}
                  value={config.eventLocation}
                  onChange={(e) => updateField('eventLocation', e.target.value)}
                  className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                {t.fields.footerNote}
              </label>
              <input
                type="text"
                dir={config.textDirection || 'ltr'}
                value={config.footerNote}
                onChange={(e) => updateField('footerNote', e.target.value)}
                className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
              />
            </div>

            {/* Shop & Menu Offer / Discount System */}
            {isOfferCapableCategory && (
              <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900">
                    <Tag className="h-3.5 w-3.5 text-amber-700" />
                    {t.fields.offerSystemTitle}
                  </span>
                  {(config.offerSummary || config.offerCode || config.offerBadge) && (
                    <button
                      type="button"
                      onClick={handleClearOffer}
                      className="rounded-md border border-stone-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer whitespace-nowrap"
                    >
                      {t.fields.clearOfferBtn}
                    </button>
                  )}
                </div>

                {/* Quick Discount & Promo Presets */}
                <div className="flex flex-wrap gap-1.5">
                  {[10, 20, 25, 30, 50].map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => applyPercentOffer(pct)}
                      className="inline-flex items-center gap-0.5 rounded-lg border border-amber-300 bg-white px-2 py-1 text-[11px] font-semibold text-stone-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                    >
                      <Percent className="h-2.5 w-2.5 text-amber-700" />
                      <span>{pct}% OFF</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => applyFlatDealOffer('bogo')}
                    className="rounded-lg border border-amber-300 bg-white px-2 py-1 text-[11px] font-semibold text-stone-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                  >
                    BUY 1 GET 1
                  </button>
                  <button
                    type="button"
                    onClick={() => applyFlatDealOffer('combo')}
                    className="rounded-lg border border-amber-300 bg-white px-2 py-1 text-[11px] font-semibold text-stone-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                  >
                    COMBO DEAL
                  </button>
                  <button
                    type="button"
                    onClick={() => applyFlatDealOffer('free_delivery')}
                    className="rounded-lg border border-amber-300 bg-white px-2 py-1 text-[11px] font-semibold text-stone-900 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
                  >
                    FREE DELIVERY
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">
                      {t.fields.offerSummaryLabel}
                    </label>
                    <input
                      type="text"
                      dir={config.textDirection || 'ltr'}
                      value={config.offerSummary || ''}
                      placeholder="e.g. Flat 25% OFF All Combos Today!"
                      onChange={(e) => updateField('offerSummary', e.target.value)}
                      className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">
                      {t.fields.offerCodeLabel}
                    </label>
                    <input
                      type="text"
                      value={config.offerCode || ''}
                      placeholder="SAVE25"
                      onChange={(e) => updateField('offerCode', e.target.value.toUpperCase())}
                      className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-mono-tabular font-bold uppercase text-stone-900 focus:border-stone-900 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Pledges / Menu / Highlights List Editor */}
            <div className="pt-2 border-t border-stone-200 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-800">{t.fields.menuItems}</span>
                <button
                  type="button"
                  onClick={handleAddMenuItem}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {t.fields.addMenuItem}
                </button>
              </div>
              {config.menuItems.length > 0 && (
                <>
                  <input
                    type="text"
                    dir={config.textDirection || 'ltr'}
                    value={config.highlightsTitle}
                    placeholder={t.fields.highlightsTitle}
                    onChange={(e) => updateField('highlightsTitle', e.target.value)}
                    className="w-full rounded-lg border border-stone-200 px-3 py-1.5 text-xs text-stone-800"
                  />
                  <div className="space-y-2">
                    {config.menuItems.map((item, idx) => (
                      <div
                        key={item.id}
                        className="space-y-1.5 rounded-lg border border-stone-200 p-2 bg-stone-50"
                      >
                        <div className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            dir={config.textDirection || 'ltr'}
                            value={item.name}
                            placeholder={t.fields.itemName}
                            onChange={(e) => {
                              const next = [...config.menuItems];
                              next[idx] = {...item, name: e.target.value};
                              updateField('menuItems', next);
                            }}
                            className="col-span-5 rounded border border-stone-200 bg-white px-2 py-1 text-xs"
                          />
                          <input
                            type="text"
                            dir={config.textDirection || 'ltr'}
                            value={item.price}
                            placeholder={t.fields.itemPrice}
                            onChange={(e) => {
                              const next = [...config.menuItems];
                              next[idx] = {...item, price: e.target.value};
                              updateField('menuItems', next);
                            }}
                            className="col-span-3 rounded border border-stone-200 bg-white px-2 py-1 text-xs font-mono-tabular"
                          />
                          <input
                            type="text"
                            dir={config.textDirection || 'ltr'}
                            value={item.note}
                            placeholder={t.fields.itemNote}
                            onChange={(e) => {
                              const next = [...config.menuItems];
                              next[idx] = {...item, note: e.target.value};
                              updateField('menuItems', next);
                            }}
                            className="col-span-3 rounded border border-stone-200 bg-white px-2 py-1 text-xs"
                          />
                          <button
                            type="button"
                            aria-label="Remove item"
                            onClick={() =>
                              updateField(
                                'menuItems',
                                config.menuItems.filter((m) => m.id !== item.id),
                              )
                            }
                            className="col-span-1 flex justify-center text-stone-400 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        {isOfferCapableCategory && (
                          <div className="grid grid-cols-12 gap-2 items-center">
                            <input
                              type="text"
                              dir={config.textDirection || 'ltr'}
                              value={item.originalPrice || ''}
                              placeholder={t.fields.originalPricePlaceholder}
                              onChange={(e) => {
                                const next = [...config.menuItems];
                                next[idx] = {...item, originalPrice: e.target.value};
                                updateField('menuItems', next);
                              }}
                              className="col-span-6 rounded border border-stone-200 bg-white px-2 py-1 text-[11px] font-mono-tabular text-stone-600"
                            />
                            <input
                              type="text"
                              dir={config.textDirection || 'ltr'}
                              value={item.itemOffer || ''}
                              placeholder={t.fields.itemOfferPlaceholder}
                              onChange={(e) => {
                                const next = [...config.menuItems];
                                next[idx] = {...item, itemOffer: e.target.value};
                                updateField('menuItems', next);
                              }}
                              className="col-span-6 rounded border border-stone-200 bg-white px-2 py-1 text-[11px] font-semibold text-amber-800"
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {activeTab === 'design' && (
          <>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-2">
                {t.fields.aspectRatio}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 rounded-xl bg-stone-100 p-1.5">
                {(
                  [
                    {id: 'portrait', label: '3:4 Print Poster'},
                    {id: 'tall_standee', label: '9:16 Standee'},
                    {id: 'square', label: '1:1 Square'},
                    {id: 'landscape', label: '16:9 TV Display'},
                    {id: 'wide_banner', label: '21:9 Wide Banner'},
                  ] as Array<{id: AspectRatioMode; label: string}>
                ).map((ratio) => (
                  <button
                    key={ratio.id}
                    type="button"
                    onClick={() => updateField('aspectRatio', ratio.id)}
                    className={`rounded-lg py-1.5 px-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      config.aspectRatio === ratio.id
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {ratio.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 20 Distinct Full-Poster Design Architectures with Live Miniature Animated Previews */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-stone-800">
                  {t.fields.designStyle}
                </label>
                <span className="font-mono-tabular text-[10px] font-medium text-stone-400">
                  {DESIGN_STYLES.length} styles
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[340px] overflow-y-auto pr-1">
                {DESIGN_STYLES.map((ds) => {
                  const activeDesign: DesignStyleId =
                    config.designStyle ||
                    THEMES[config.themeId]?.defaultDesign ||
                    'editorial_split';
                  const isSelected = activeDesign === ds.id;
                  const activeTheme = THEMES[config.themeId];
                  const thumbBg = config.useCustomColors
                    ? config.customBgColor
                    : activeTheme?.bg || '#1C1917';
                  const thumbAccent = config.useCustomColors
                    ? config.customAccentColor
                    : activeTheme?.accent || '#F59E0B';
                  const thumbSurface = activeTheme?.surface || '#292524';
                  return (
                    <button
                      key={ds.id}
                      type="button"
                      onClick={() =>
                        onChange((prev) => ({
                          ...prev,
                          designStyle: ds.id,
                          photoLayout: ds.id === 'magazine_cover_bleed' ? 'backdrop' : 'framed',
                        }))
                      }
                      className={`flex flex-col items-start rounded-xl border p-2.5 text-start transition-all cursor-pointer ${
                        isSelected
                          ? 'border-stone-900 bg-stone-900 text-white shadow-sm'
                          : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-50'
                      }`}
                    >
                      {/* Miniature Animated Structure Thumbnail */}
                      <div
                        className="relative mb-2 h-11 w-full overflow-hidden rounded-lg border flex items-center justify-between px-2"
                        style={{
                          backgroundColor: thumbBg,
                          borderColor: ds.isDynamic ? thumbAccent : 'rgba(255,255,255,0.16)',
                        }}
                      >
                        {ds.id === 'neon_cyber_stage' && (
                          <>
                            <span
                              className="pointer-events-none absolute inset-1 rounded border opacity-85 anim-cta-pulse"
                              style={{
                                borderColor: thumbAccent,
                                boxShadow: `0 0 10px ${thumbAccent}`,
                              }}
                            />
                            <span className="relative z-10 h-1.5 w-10 rounded-full" style={{backgroundColor: thumbAccent}} />
                            <span className="relative z-10 h-5 w-5 rounded border" style={{borderColor: thumbAccent}} />
                          </>
                        )}
                        {ds.id === 'aurora_glass_wave' && (
                          <>
                            <span
                              className="pointer-events-none absolute -left-3 -top-3 h-12 w-20 rounded-full blur-md opacity-75 anim-aurora-wave"
                              style={{backgroundColor: thumbAccent}}
                            />
                            <span
                              className="relative z-10 mx-auto h-7 w-[82%] rounded-md border backdrop-blur-sm flex items-center px-1.5"
                              style={{backgroundColor: `${thumbSurface}CC`, borderColor: 'rgba(255,255,255,0.28)'}}
                            >
                              <span className="h-1.5 w-8 rounded-full" style={{backgroundColor: thumbAccent}} />
                            </span>
                          </>
                        )}
                        {ds.id === 'dynamic_billboard_pro' && (
                          <>
                            <span
                              className="pointer-events-none anim-deal-shimmer absolute inset-y-0 left-0 w-1/3 opacity-45"
                              style={{backgroundImage: 'linear-gradient(90deg, transparent, #ffffff, transparent)'}}
                            />
                            <span className="relative z-10 h-2 w-12 rounded-sm" style={{backgroundColor: thumbAccent}} />
                            <span className="relative z-10 h-5 w-5 rounded-full anim-sonar-ring border" style={{borderColor: thumbAccent}} />
                            <span
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-2 opacity-85"
                              style={{backgroundColor: thumbAccent}}
                            />
                          </>
                        )}
                        {ds.id === 'luxury_kinetic_card' && (
                          <span
                            className="relative z-10 mx-auto h-7 w-[76%] rounded-lg border anim-card-float flex flex-col items-center justify-center gap-1"
                            style={{backgroundColor: thumbSurface, borderColor: thumbAccent}}
                          >
                            <span className="h-1 w-9 rounded-full" style={{backgroundColor: thumbAccent}} />
                            <span className="h-1 w-5 rounded-full bg-white/40" />
                          </span>
                        )}
                        {ds.id === 'prism_spectrum_motion' && (
                          <>
                            <span
                              className="pointer-events-none absolute inset-0 opacity-45 anim-aurora-wave"
                              style={{
                                backgroundImage: `linear-gradient(125deg, ${thumbAccent}, #38BDF8, #C084FC)`,
                              }}
                            />
                            <span
                              className="relative z-10 mx-auto h-6 w-6 rotate-45 border-2 anim-glow-breathe"
                              style={{borderColor: thumbAccent}}
                            />
                          </>
                        )}
                        {ds.id === 'cinema_curtain_gala' && (
                          <>
                            <span
                              className="pointer-events-none absolute inset-y-0 left-0 w-3 opacity-85"
                              style={{backgroundColor: thumbAccent}}
                            />
                            <span
                              className="pointer-events-none absolute inset-y-0 right-0 w-3 opacity-85"
                              style={{backgroundColor: thumbAccent}}
                            />
                            <span
                              className="relative z-10 mx-auto h-6 w-12 rounded-t-full border-t-2 anim-glow-breathe"
                              style={{borderColor: thumbAccent}}
                            />
                          </>
                        )}
                        {ds.id === 'perspective_3d_stage' && (
                          <>
                            <span
                              className="pointer-events-none absolute inset-x-1 bottom-0.5 h-3 opacity-40"
                              style={{
                                backgroundImage: `linear-gradient(to top, ${thumbAccent}, transparent)`,
                              }}
                            />
                            <span
                              className="relative z-10 mx-auto h-7 w-[78%] rounded-lg border anim-3d-float flex items-center justify-between px-1.5"
                              style={{
                                backgroundColor: thumbSurface,
                                borderColor: thumbAccent,
                                boxShadow: `0 6px 12px -4px ${thumbAccent}66`,
                              }}
                            >
                              <span className="h-1.5 w-8 rounded-full" style={{backgroundColor: thumbAccent}} />
                              <span className="h-3.5 w-3.5 rounded-sm bg-white/25" />
                            </span>
                          </>
                        )}
                        {ds.id === 'isometric_layered_cards' && (
                          <>
                            <span
                              className="pointer-events-none absolute left-3 top-2 h-7 w-16 rounded-md border opacity-45"
                              style={{borderColor: thumbAccent, transform: 'rotate(-6deg)'}}
                            />
                            <span
                              className="relative z-10 mx-auto h-7 w-16 rounded-md border flex items-center px-1.5"
                              style={{backgroundColor: thumbSurface, borderColor: thumbAccent}}
                            >
                              <span className="h-1.5 w-7 rounded-full" style={{backgroundColor: thumbAccent}} />
                            </span>
                          </>
                        )}
                        {ds.id === 'kinetic_typography_poster' && (
                          <>
                            <span className="pointer-events-none absolute inset-x-2 top-2 h-px opacity-55" style={{backgroundColor: thumbAccent}} />
                            <span className="relative z-10 text-[9px] font-black tracking-tighter" style={{color: thumbAccent}}>
                              TYPE · 26
                            </span>
                            <span className="relative z-10 h-1.5 w-8 rounded-full bg-white/50" />
                          </>
                        )}
                        {ds.id === 'minimal_gallery_museum' && (
                          <span
                            className="mx-auto h-7 w-[74%] border flex flex-col items-center justify-center gap-1"
                            style={{borderColor: 'rgba(255,255,255,0.4)'}}
                          >
                            <span className="h-1 w-7 rounded-full" style={{backgroundColor: thumbAccent}} />
                            <span className="h-1 w-4 rounded-full bg-white/35" />
                          </span>
                        )}
                        {ds.id === 'billboard_split_screen' && (
                          <>
                            <span
                              className="pointer-events-none absolute inset-y-0 right-0 w-[44%] opacity-85"
                              style={{backgroundColor: thumbAccent}}
                            />
                            <span className="relative z-10 h-1.5 w-9 rounded-full" style={{backgroundColor: thumbAccent}} />
                            <span className="relative z-10 h-4 w-4 rounded-sm bg-black/30" />
                          </>
                        )}
                        {ds.id === 'editorial_split' && (
                          <>
                            <span className="space-y-1">
                              <span className="block h-1.5 w-10 rounded-full" style={{backgroundColor: thumbAccent}} />
                              <span className="block h-1 w-7 rounded-full bg-white/45" />
                            </span>
                            <span className="h-6 w-6 rounded border" style={{borderColor: thumbAccent}} />
                          </>
                        )}
                        {ds.id === 'split_sidebar_poster' && (
                          <>
                            <span
                              className="pointer-events-none absolute inset-y-0 left-0 w-1/3"
                              style={{backgroundColor: thumbSurface}}
                            />
                            <span className="relative z-10 h-4 w-4 rounded-full" style={{backgroundColor: thumbAccent}} />
                            <span className="relative z-10 h-1.5 w-10 rounded-full bg-white/60" />
                          </>
                        )}
                        {ds.id === 'royal_arch_crest' && (
                          <span
                            className="mx-auto mt-1 h-8 w-12 rounded-t-full border flex items-center justify-center"
                            style={{borderColor: thumbAccent}}
                          >
                            <span className="h-2 w-2 rounded-full" style={{backgroundColor: thumbAccent}} />
                          </span>
                        )}
                        {ds.id === 'swiss_diagonal_bold' && (
                          <>
                            <span
                              className="pointer-events-none absolute -right-2 -top-2 h-10 w-10 rotate-12 opacity-65"
                              style={{backgroundColor: thumbAccent}}
                            />
                            <span className="relative z-10 h-2 w-12 rounded-xs" style={{backgroundColor: thumbAccent}} />
                          </>
                        )}
                        {ds.id === 'bauhaus_modular' && (
                          <>
                            <span
                              className="pointer-events-none absolute inset-y-0 left-0 w-2"
                              style={{backgroundColor: thumbAccent}}
                            />
                            <span className="ms-3 h-5 w-5 rounded-full border-2" style={{borderColor: thumbAccent}} />
                            <span className="h-4 w-8 rounded-xs bg-white/35" />
                          </>
                        )}
                        {ds.id === 'gala_spotlight_frame' && (
                          <span
                            className="mx-auto h-7 w-7 rounded-full border border-dashed flex items-center justify-center"
                            style={{borderColor: thumbAccent}}
                          >
                            <span className="h-3 w-3 rounded-full" style={{backgroundColor: thumbAccent}} />
                          </span>
                        )}
                        {ds.id === 'ribbon_certificate' && (
                          <span
                            className="mx-auto h-7 w-[82%] border-2 flex flex-col items-center justify-center gap-1"
                            style={{borderColor: thumbAccent}}
                          >
                            <span className="h-1.5 w-8 rounded-sm" style={{backgroundColor: thumbAccent}} />
                            <span className="h-1 w-10 bg-white/40" />
                          </span>
                        )}
                        {ds.id === 'magazine_cover_bleed' && (
                          <>
                            <span className="self-start mt-1 h-1.5 w-11 rounded-full" style={{backgroundColor: thumbAccent}} />
                            <span
                              className="pointer-events-none absolute inset-x-1 bottom-1 h-3.5 rounded border"
                              style={{backgroundColor: `${thumbBg}DD`, borderColor: thumbAccent}}
                            />
                          </>
                        )}
                        {ds.id === 'pinboard_bulletin' && (
                          <>
                            <span className="h-6 w-12 rounded-xs bg-amber-100/90 border border-amber-400 rotate-[-2deg]" />
                            <span className="h-6 w-6 rounded-xs bg-white border border-stone-300 rotate-3" />
                          </>
                        )}
                      </div>

                      <span className="flex items-start gap-1.5 w-full justify-between text-xs font-semibold">
                        <span className="break-words leading-snug">
                          {uiLang === 'bn' ? ds.nameBn : ds.nameEn}
                        </span>
                        {ds.isDynamic && (
                          <span
                            className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0 ${
                              isSelected
                                ? 'bg-amber-400 text-stone-950'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            <Sparkles className="h-2.5 w-2.5" />
                            {uiLang === 'bn' ? 'অ্যানিমেটেড' : 'Dynamic'}
                          </span>
                        )}
                      </span>
                      <span
                        className={`mt-0.5 text-[10px] leading-snug ${
                          isSelected ? 'text-stone-300' : 'text-stone-500'
                        }`}
                      >
                        {uiLang === 'bn' ? ds.descBn : ds.descEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Motion Graphic Animation Mode + Advanced Motion Controls */}
            <div className="border-t border-stone-200 pt-3 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-stone-800">
                  {t.fields.motionGraphic}
                </label>
                <span className="font-mono-tabular text-[10px] font-medium text-stone-400">
                  {MOTION_GRAPHICS.length} presets
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[340px] overflow-y-auto pr-1">
                {MOTION_GRAPHICS.map((mg) => {
                  const activeMotion: MotionGraphicId = config.motionPreset || 'none';
                  const isSelected = activeMotion === mg.id;
                  return (
                    <button
                      key={mg.id}
                      type="button"
                      onClick={() => updateField('motionPreset', mg.id)}
                      className={`flex flex-col items-start rounded-xl border p-2.5 text-start transition-all cursor-pointer ${
                        isSelected
                          ? 'border-amber-600 bg-amber-50 text-stone-950 ring-1 ring-amber-500'
                          : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-50'
                      }`}
                    >
                      <span className="text-xs font-semibold">
                        {uiLang === 'bn' ? mg.nameBn : mg.nameEn}
                      </span>
                      <span className="mt-0.5 text-[10px] leading-snug text-stone-500">
                        {uiLang === 'bn' ? mg.descBn : mg.descEn}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Advanced Motion Graphics Controls */}
              <div className="rounded-xl border border-stone-200 bg-stone-50/80 p-3 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-900">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-amber-700" />
                  <span>{t.fields.motionAdvancedTitle}</span>
                </div>

                {/* Headline Text Animation */}
                <div>
                  <label className="block text-[11px] font-medium text-stone-700 mb-1">
                    {t.fields.motionHeadlineAnimLabel}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1 rounded-lg bg-stone-200/70 p-1">
                    {(
                      [
                        {id: 'none', en: 'Static', bn: 'সাধারণ'},
                        {id: 'float', en: 'Float', bn: 'ফ্লোট'},
                        {id: 'shimmer_text', en: 'Shimmer', bn: 'গ্লো শাইন'},
                        {id: 'pulse_glow', en: 'Neon Glow', bn: 'নিয়ন পালস'},
                        {id: 'reveal_up', en: 'Reveal', bn: 'রিভিল'},
                      ] as Array<{id: HeadlineAnimationId; en: string; bn: string}>
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('motionHeadlineAnim', opt.id)}
                        className={`rounded-md py-1 px-1.5 text-[11px] font-medium cursor-pointer transition-colors ${
                          (config.motionHeadlineAnim || 'none') === opt.id
                            ? 'bg-white text-stone-900 shadow-sm'
                            : 'text-stone-600 hover:text-stone-900'
                        }`}
                      >
                        {uiLang === 'bn' ? opt.bn : opt.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Portrait Photo Motion + Background Ambient Effect */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">
                      {t.fields.motionPhotoAnimLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/70 p-1">
                      {(
                        [
                          {id: 'none', en: 'Static', bn: 'সাধারণ'},
                          {id: 'gentle_float', en: 'Float', bn: 'ভাসমান'},
                          {id: 'glow_pulse', en: 'Glow', bn: 'গ্লো'},
                        ] as Array<{id: PhotoAnimationId; en: string; bn: string}>
                      ).map((pm) => (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => updateField('motionPhotoAnim', pm.id)}
                          className={`rounded-md py-1 text-[11px] font-medium cursor-pointer ${
                            (config.motionPhotoAnim || 'none') === pm.id
                              ? 'bg-white text-stone-900 shadow-sm'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {uiLang === 'bn' ? pm.bn : pm.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">
                      {t.fields.motionBgEffectLabel}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-lg bg-stone-200/70 p-1">
                      {(
                        [
                          {id: 'none', en: 'Off', bn: 'বন্ধ'},
                          {id: 'aurora_drift', en: 'Aurora', bn: 'অরোরা'},
                          {id: 'spotlight_sweep', en: 'Sweep', bn: 'লাইট'},
                          {id: 'starfield_glow', en: 'Stars', bn: 'তারা'},
                        ] as Array<{id: BgMotionEffectId; en: string; bn: string}>
                      ).map((bgEf) => (
                        <button
                          key={bgEf.id}
                          type="button"
                          onClick={() => updateField('motionBgEffect', bgEf.id)}
                          className={`rounded-md py-1 text-[10px] font-medium cursor-pointer ${
                            (config.motionBgEffect || 'none') === bgEf.id
                              ? 'bg-white text-stone-900 shadow-sm'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {uiLang === 'bn' ? bgEf.bn : bgEf.en}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Ticker & Animation Speed + Intensity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">
                      {t.fields.motionSpeedLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/70 p-1">
                      {(
                        [
                          {id: 'slow', en: 'Slow', bn: 'ধীরে'},
                          {id: 'normal', en: 'Normal', bn: 'সহজ পাঠ্য'},
                          {id: 'fast', en: 'Fast', bn: 'দ্রুত'},
                        ] as Array<{id: MotionSpeed; en: string; bn: string}>
                      ).map((sp) => (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => updateField('motionSpeed', sp.id)}
                          className={`rounded-md py-1 text-[11px] font-medium cursor-pointer ${
                            (config.motionSpeed || 'normal') === sp.id
                              ? 'bg-white text-stone-900 shadow-sm'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {uiLang === 'bn' ? sp.bn : sp.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">
                      {t.fields.motionIntensityLabel}
                    </label>
                    <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/70 p-1">
                      {(
                        [
                          {id: 'subtle', en: 'Subtle', bn: 'হালকা'},
                          {id: 'medium', en: 'Balanced', bn: 'সুষম'},
                          {id: 'vivid', en: 'Vivid', bn: 'উজ্জ্বল'},
                        ] as Array<{id: MotionIntensity; en: string; bn: string}>
                      ).map((it) => (
                        <button
                          key={it.id}
                          type="button"
                          onClick={() => updateField('motionIntensity', it.id)}
                          className={`rounded-md py-1 text-[11px] font-medium cursor-pointer ${
                            (config.motionIntensity || 'medium') === it.id
                              ? 'bg-white text-stone-900 shadow-sm'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {uiLang === 'bn' ? it.bn : it.en}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Scrolling Ticker Override, Display Mode (Slow Scroll vs Static Full Wrap) & Custom Ticker Text */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-[11px] font-medium text-stone-700">
                      {t.fields.motionTickerLabel}
                    </label>
                    <div className="inline-flex gap-1 rounded-lg bg-stone-200/70 p-0.5">
                      {(
                        [
                          {id: 'auto', en: 'Auto', bn: 'অটো'},
                          {id: 'on', en: 'Always ON', bn: 'চালু'},
                          {id: 'off', en: 'OFF', bn: 'বন্ধ'},
                        ] as Array<{id: TickerVisibilityMode; en: string; bn: string}>
                      ).map((tk) => (
                        <button
                          key={tk.id}
                          type="button"
                          onClick={() => updateField('motionShowTicker', tk.id)}
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
                            (config.motionShowTicker || 'auto') === tk.id
                              ? 'bg-white text-stone-900 shadow-sm'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {uiLang === 'bn' ? tk.bn : tk.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-[11px] font-medium text-stone-700">
                      {t.fields.motionTickerStyleLabel}
                    </label>
                    <div className="inline-flex gap-1 rounded-lg bg-stone-200/70 p-0.5">
                      {(
                        [
                          {id: 'marquee', en: 'Slow Scroll', bn: 'ধীরে স্ক্রল'},
                          {id: 'static_wrap', en: 'Full Static Bar', bn: 'স্থির সম্পূর্ণ শিরোনাম'},
                        ] as Array<{id: TickerDisplayStyle; en: string; bn: string}>
                      ).map((ts) => (
                        <button
                          key={ts.id}
                          type="button"
                          onClick={() => updateField('motionTickerStyle', ts.id)}
                          className={`rounded-md px-2 py-0.5 text-[10px] font-semibold cursor-pointer ${
                            (config.motionTickerStyle || 'marquee') === ts.id
                              ? 'bg-white text-stone-900 shadow-sm'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          {uiLang === 'bn' ? ts.bn : ts.en}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-stone-700 mb-1">
                      {t.fields.customTickerLabel}
                    </label>
                    <textarea
                      rows={2}
                      dir={config.textDirection || 'ltr'}
                      value={config.customTickerText || ''}
                      placeholder={t.fields.customTickerPlaceholder}
                      onChange={(e) => updateField('customTickerText', e.target.value)}
                      className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:outline-none resize-y leading-snug"
                    />
                  </div>
                </div>

                {/* Granular Particle & Edge Glow Toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                  <label className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-stone-700 cursor-pointer">
                    <span>{t.fields.motionParticlesToggle}</span>
                    <input
                      type="checkbox"
                      checked={config.motionShowParticles ?? true}
                      onChange={(e) => updateField('motionShowParticles', e.target.checked)}
                      className="h-3.5 w-3.5 accent-stone-900 shrink-0"
                    />
                  </label>
                  <label className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-stone-700 cursor-pointer">
                    <span>{t.fields.motionEdgeGlowToggle}</span>
                    <input
                      type="checkbox"
                      checked={config.motionShowEdgeGlow ?? true}
                      onChange={(e) => updateField('motionShowEdgeGlow', e.target.checked)}
                      className="h-3.5 w-3.5 accent-stone-900 shrink-0"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-stone-200 pt-3">
              <label className="flex items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-medium text-stone-800 cursor-pointer">
                <span>{t.fields.themeChangesDesign}</span>
                <input
                  type="checkbox"
                  checked={themeChangesDesign}
                  onChange={(e) => setThemeChangesDesign(e.target.checked)}
                  className="h-4 w-4 accent-stone-900 shrink-0"
                />
              </label>

              <div className="flex items-center justify-between gap-2">
                <label className="block text-xs font-semibold text-stone-800">
                  {t.fields.recommendedThemes} ({recommendedThemes.length})
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const pool = recommendedThemes.length > 1 ? recommendedThemes : allThemesList;
                    const candidates = pool.filter((th) => th.id !== config.themeId);
                    const pick =
                      candidates.length > 0
                        ? candidates[Math.floor(Math.random() * candidates.length)]
                        : pool[0];
                    if (pick) applyTheme(pick.id as ThemeId);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-800 hover:bg-stone-100 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Shuffle className="h-3 w-3 text-amber-700" />
                  <span>{t.actions.shuffleStyle}</span>
                </button>
              </div>
              <div>
                <div className="grid grid-cols-2 gap-2">
                  {recommendedThemes.map((theme) => {
                    const selected = config.themeId === theme.id && !config.useCustomColors;
                    const isArt = theme.artStyle && theme.artStyle !== 'standard';
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => applyTheme(theme.id as ThemeId)}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-stone-900 ring-1 ring-stone-900 bg-stone-50'
                            : 'border-stone-200 hover:border-stone-400 hover:bg-stone-50'
                        }`}
                      >
                        <span
                          className="relative h-7 w-7 rounded-md border shrink-0 flex items-center justify-center overflow-hidden"
                          style={{
                            backgroundColor: theme.bg,
                            borderColor: theme.accent,
                          }}
                        >
                          {isArt && (
                            <span
                              className="absolute inset-0.5 rounded-xs border opacity-80"
                              style={{borderColor: theme.accent}}
                            />
                          )}
                          <span
                            className="h-2.5 w-2.5 rounded-full relative z-10"
                            style={{backgroundColor: theme.accent}}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-medium text-stone-800 truncate">
                            {uiLang === 'bn' ? theme.nameBn : theme.nameEn}
                          </span>
                          <span className="block text-[10px] text-stone-500 truncate">
                            {isArt
                              ? 'Illustrated Style'
                              : themeChangesDesign
                                ? DESIGN_STYLES.find((d) => d.id === theme.defaultDesign)?.nameEn
                                : ''}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {otherThemes.length > 0 && (
                <div>
                  <label className="block text-xs font-medium text-stone-600 mb-2">
                    {t.fields.allThemes} ({otherThemes.length})
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {otherThemes.map((theme) => {
                      const selected = config.themeId === theme.id && !config.useCustomColors;
                      const isArt = theme.artStyle && theme.artStyle !== 'standard';
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => applyTheme(theme.id as ThemeId)}
                          className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all cursor-pointer ${
                            selected
                              ? 'border-stone-900 ring-1 ring-stone-900 bg-stone-50'
                              : 'border-stone-200 hover:border-stone-400 hover:bg-stone-50'
                          }`}
                        >
                          <span
                            className="relative h-6 w-6 rounded-md border shrink-0 flex items-center justify-center overflow-hidden"
                            style={{backgroundColor: theme.bg, borderColor: theme.accent}}
                          >
                            {isArt && (
                              <span
                                className="absolute inset-0.5 rounded-xs border opacity-75"
                                style={{borderColor: theme.accent}}
                              />
                            )}
                            <span
                              className="h-2 w-2 rounded-full relative z-10"
                              style={{backgroundColor: theme.accent}}
                            />
                          </span>
                          <span className="text-[11px] font-medium text-stone-700 truncate">
                            {uiLang === 'bn' ? theme.nameBn : theme.nameEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-stone-200 p-3 space-y-2.5">
              <label className="flex items-center justify-between text-xs font-medium text-stone-700 cursor-pointer">
                <span>{t.fields.customColors}</span>
                <input
                  type="checkbox"
                  checked={config.useCustomColors}
                  onChange={(e) => updateField('useCustomColors', e.target.checked)}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
              {config.useCustomColors && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] text-stone-500 mb-1">
                      {t.fields.bgColor}
                    </label>
                    <input
                      type="color"
                      value={config.customBgColor}
                      onChange={(e) => updateField('customBgColor', e.target.value)}
                      className="h-9 w-full rounded border border-stone-200 cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-500 mb-1">
                      {t.fields.accentColor}
                    </label>
                    <input
                      type="color"
                      value={config.customAccentColor}
                      onChange={(e) => updateField('customAccentColor', e.target.value)}
                      className="h-9 w-full rounded border border-stone-200 cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.fields.fontStyle}
              </label>
              <select
                value={config.fontStyle}
                onChange={(e) => updateField('fontStyle', e.target.value as FontStyleId)}
                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
              >
                {FONT_STYLES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {uiLang === 'bn' ? f.labelBn : f.labelEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  {t.fields.sticker}
                </label>
                <select
                  value={config.stickerId}
                  onChange={(e) => updateField('stickerId', e.target.value as StickerId)}
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                >
                  {STICKER_OPTIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {uiLang === 'bn' ? s.labelBn : s.labelEn}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  {t.fields.frameStyle}
                </label>
                <select
                  value={config.frameStyle}
                  onChange={(e) => updateField('frameStyle', e.target.value as FrameStyle)}
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                >
                  {FRAME_OPTIONS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {uiLang === 'bn' ? f.labelBn : f.labelEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        {activeTab === 'media' && (
          <>
            <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 px-4 py-6 text-center hover:border-stone-400 cursor-pointer transition-colors">
              <Upload className="h-6 w-6 text-stone-600 mb-2" />
              <span className="text-sm font-medium text-stone-900">{t.fields.uploadPhotos}</span>
              <span className="text-xs text-stone-500 mt-1">{t.fields.uploadHint}</span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>

            {config.photos.length > 0 && (
              <div className="space-y-2">
                {config.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="flex items-center gap-3 rounded-xl border border-stone-200 p-2 bg-white"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption || `Slide ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="h-12 w-16 rounded-lg object-cover shrink-0 bg-stone-100"
                    />
                    <input
                      type="text"
                      value={photo.caption || ''}
                      placeholder="Caption"
                      onChange={(e) => {
                        const next = [...config.photos];
                        next[idx] = {...photo, caption: e.target.value};
                        updateField('photos', next);
                      }}
                      className="flex-1 min-w-0 rounded border border-stone-200 px-2 py-1 text-xs"
                    />
                    <button
                      type="button"
                      aria-label="Remove photo"
                      onClick={() =>
                        updateField(
                          'photos',
                          config.photos.filter((p) => p.id !== photo.id),
                        )
                      }
                      className="p-1.5 text-stone-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.slideshowInterval}
                </label>
                <input
                  type="number"
                  min={2}
                  max={60}
                  value={config.slideshowIntervalSec}
                  onChange={(e) =>
                    updateField('slideshowIntervalSec', Math.max(2, Number(e.target.value) || 5))
                  }
                  className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1">
                  {t.fields.slideshowEffect}
                </label>
                <select
                  value={config.slideshowEffect}
                  onChange={(e) => updateField('slideshowEffect', e.target.value as SlideshowEffect)}
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm"
                >
                  <option value="crossfade">Crossfade</option>
                  <option value="kenburns">Ken Burns Zoom</option>
                  <option value="slide">Editorial Slide</option>
                </select>
              </div>
            </div>
          </>
        )}

        {activeTab === 'audio' && (
          <>
            {/* Rocket & Confetti Burst Controls (Instant + Continuous Loop Toggles) */}
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-3.5 space-y-3">
              <span className="block text-xs font-semibold text-stone-800">
                Celebration Rocket &amp; Confetti Bursts
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onLaunchRockets}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-stone-950 hover:bg-amber-400 cursor-pointer"
                >
                  <Flame className="h-4 w-4" />
                  <span>{t.actions.launchFireworks}</span>
                </button>
                <button
                  type="button"
                  onClick={onLaunchConfetti}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-900 hover:bg-stone-100 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-amber-600" />
                  <span>{t.actions.launchConfetti}</span>
                </button>
              </div>

              <div className="border-t border-stone-200 pt-2.5 space-y-2">
                <span className="block text-[11px] font-medium text-stone-600">
                  {t.fields.continuousBursts}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    aria-pressed={autoRockets}
                    onClick={onToggleAutoRockets}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      autoRockets
                        ? 'border-amber-600 bg-amber-500 text-stone-950 shadow-sm'
                        : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <Flame className="h-3.5 w-3.5" />
                    <span>
                      {t.actions.autoRockets}: {autoRockets ? 'ON' : 'OFF'}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={autoConfetti}
                    onClick={onToggleAutoConfetti}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      autoConfetti
                        ? 'border-rose-600 bg-rose-600 text-white shadow-sm'
                        : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {t.actions.autoConfetti}: {autoConfetti ? 'ON' : 'OFF'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Motion Graphic Style Picker */}
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.fields.motionGraphic}
              </label>
              <select
                value={config.motionPreset || 'none'}
                onChange={(e) => updateField('motionPreset', e.target.value as MotionGraphicId)}
                className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900"
              >
                {MOTION_GRAPHICS.map((mg) => (
                  <option key={mg.id} value={mg.id}>
                    {uiLang === 'bn' ? mg.nameBn : mg.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                {t.fields.musicSource}
              </label>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-stone-100 p-1">
                {(
                  [
                    {id: 'none', label: t.fields.musicNone},
                    {id: 'builtin', label: t.fields.musicBuiltin},
                    {id: 'youtube', label: t.fields.musicYoutube},
                  ] as Array<{id: MusicMode; label: string}>
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => updateField('musicMode', mode.id)}
                    className={`rounded-md py-1.5 px-2 text-xs font-medium transition-colors cursor-pointer truncate ${
                      config.musicMode === mode.id
                        ? 'bg-white text-stone-900 shadow-sm'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {config.musicMode === 'builtin' && (
              <div className="space-y-2.5">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    {t.fields.builtinTrack}
                  </label>
                  <select
                    value={config.builtinTrackId}
                    onChange={(e) => updateField('builtinTrackId', e.target.value as BuiltinTrackId)}
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm"
                  >
                    {BUILTIN_TRACKS.map((tr) => (
                      <option key={tr.id} value={tr.id}>
                        {uiLang === 'bn' ? tr.labelBn : tr.labelEn}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => onSetMusicPlaying(!isMusicPlaying)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isMusicPlaying
                      ? 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                      : 'bg-stone-900 text-white hover:bg-stone-800'
                  }`}
                >
                  {isMusicPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isMusicPlaying ? t.actions.pauseMusic : t.actions.playMusic}</span>
                </button>
              </div>
            )}

            {config.musicMode === 'youtube' && (
              <div className="space-y-2.5 rounded-xl border border-stone-200 bg-stone-50 p-3">
                <label className="block text-xs font-semibold text-stone-800">
                  {t.fields.youtubeUrl}
                </label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  value={config.youtubeUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    updateField('youtubeUrl', val);
                    if (extractYoutubeVideoId(val)) {
                      onSetMusicPlaying(true);
                    }
                  }}
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900"
                />
                {config.youtubeUrl.trim() && (
                  <div className="flex items-center justify-between gap-2 pt-1">
                    {extractYoutubeVideoId(config.youtubeUrl) ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>YouTube track detected</span>
                      </span>
                    ) : (
                      <span className="text-xs text-rose-600">
                        Paste a valid youtube.com / youtu.be song link
                      </span>
                    )}
                    {extractYoutubeVideoId(config.youtubeUrl) && (
                      <button
                        type="button"
                        onClick={() => onSetMusicPlaying(!isMusicPlaying)}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                          isMusicPlaying
                            ? 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                            : 'bg-stone-900 text-white hover:bg-stone-800'
                        }`}
                      >
                        {isMusicPlaying ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                        <span>{isMusicPlaying ? t.actions.pauseMusic : t.actions.playMusic}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            <label className="flex items-center justify-between rounded-xl border border-stone-200 p-3 cursor-pointer">
              <span className="text-xs font-medium text-stone-700">
                {t.fields.muteFireworksWithMusic}
              </span>
              <input
                type="checkbox"
                checked={config.muteFireworksWithMusic}
                onChange={(e) => updateField('muteFireworksWithMusic', e.target.checked)}
                className="h-4 w-4 accent-stone-900"
              />
            </label>
          </>
        )}
      </div>
    </div>
  );
}
