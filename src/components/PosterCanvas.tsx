import {Image as ImageIcon} from 'lucide-react';
import {forwardRef, useEffect, useState} from 'react';
import {FONT_STYLES, THEMES} from '../data/presets';
import type {DesignStyleId, MotionGraphicId, PosterConfig, ThemeArtStyle} from '../types';
import {MotionGraphicLayer} from './MotionGraphicLayer';
import {OfferSealBadge, PosterOrnaments} from './PosterOrnaments';
import {StickerArt} from './StickerArt';
import {ThemeArtworkLayer} from './ThemeArtworkLayer';

interface PosterCanvasProps {
  config: PosterConfig;
  currentPhotoIndex: number;
  tvMode?: boolean;
  autoMatchDisplay?: boolean;
}

export const PosterCanvas = forwardRef<HTMLDivElement, PosterCanvasProps>(function PosterCanvas(
  {config, currentPhotoIndex, tvMode = false, autoMatchDisplay = true},
  ref,
) {
  const theme = THEMES[config.themeId] || THEMES.midnight_velvet;
  const bg = config.useCustomColors ? config.customBgColor : theme.bg;
  const accent = config.useCustomColors ? config.customAccentColor : theme.accent;
  const artStyle: ThemeArtStyle = theme.artStyle || 'standard';
  const designStyle: DesignStyleId = config.designStyle || theme.defaultDesign || 'editorial_split';
  const motionPreset: MotionGraphicId =
    config.motionPreset ??
    (config.category === 'birthday'
      ? 'birthday_gala'
      : config.category === 'anniversary' ||
          config.category === 'wedding_invite' ||
          config.category === 'welcome' ||
          config.category === 'graduation'
        ? 'aurora_shimmer'
        : config.category === 'offer_menu'
          ? 'kinetic_menu'
          : config.category === 'company_ad' || config.category === 'real_estate'
            ? 'ad_billboard'
            : config.category === 'gym_fitness'
              ? 'shop_flash_sale'
              : config.category === 'live_schedule' || config.category === 'clinic_wellness'
                ? 'board_ticker'
                : config.category === 'banner_notice'
                  ? designStyle === 'pinboard_bulletin'
                    ? 'board_ticker'
                    : 'shop_flash_sale'
                  : 'none');

  const textDir = config.textDirection || (config.language === 'ar' ? 'rtl' : 'ltr');
  const fontClass =
    FONT_STYLES.find((f) => f.id === config.fontStyle)?.className || 'font-display-en';

  const [brokenPhotoIds, setBrokenPhotoIds] = useState<Record<string, boolean>>({});
  const [viewportPortrait, setViewportPortrait] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false,
  );

  useEffect(() => {
    const onResize = () => {
      setViewportPortrait(window.innerHeight > window.innerWidth);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const photos = config.photos || [];
  const activePhoto = photos.length > 0 ? photos[currentPhotoIndex % photos.length] : null;
  const hasItems = config.menuItems.length > 0;
  const hasOfferCallout = Boolean(config.offerSummary?.trim() || config.offerCode?.trim());
  const isElection = config.category === 'election';
  const isOfferMenu = config.category === 'offer_menu';
  const isKineticMenu =
    motionPreset === 'kinetic_menu' ||
    motionPreset === 'board_ticker' ||
    motionPreset === 'shop_flash_sale';
  const isPromoPulse =
    motionPreset === 'promo_pulse' ||
    motionPreset === 'ad_billboard' ||
    motionPreset === 'shop_flash_sale';
  const presetHasBottomTicker =
    motionPreset === 'ad_billboard' ||
    motionPreset === 'board_ticker' ||
    motionPreset === 'shop_flash_sale' ||
    motionPreset === 'kinetic_menu' ||
    motionPreset === 'promo_pulse';
  const showTickerMode = config.motionShowTicker || 'auto';
  const hasBottomTicker =
    showTickerMode === 'on'
      ? true
      : showTickerMode === 'off'
        ? false
        : presetHasBottomTicker;

  const effectiveHeadlineAnim =
    config.motionHeadlineAnim ||
    (designStyle === 'neon_cyber_stage'
      ? 'pulse_glow'
      : designStyle === 'dynamic_billboard_pro' || designStyle === 'prism_spectrum_motion'
        ? 'shimmer_text'
        : designStyle === 'luxury_kinetic_card' ||
            designStyle === 'aurora_glass_wave' ||
            designStyle === 'cinema_curtain_gala'
          ? 'float'
          : 'none');

  const headlineAnimClass =
    effectiveHeadlineAnim === 'float'
      ? 'anim-headline-float'
      : effectiveHeadlineAnim === 'shimmer_text'
        ? 'anim-headline-shimmer'
        : effectiveHeadlineAnim === 'pulse_glow'
          ? 'anim-headline-glow'
          : effectiveHeadlineAnim === 'reveal_up'
            ? 'anim-headline-reveal'
            : '';

  const isLongHeadline = (config.headline || '').trim().length > 42;
  const isVeryLongHeadline = (config.headline || '').trim().length > 72;

  const hasSealBadge =
    isOfferMenu ||
    isElection ||
    config.category === 'company_ad' ||
    config.category === 'banner_notice' ||
    config.category === 'employee_month' ||
    config.category === 'sports_event' ||
    config.category === 'hiring_admission' ||
    config.category === 'clinic_wellness' ||
    config.category === 'gym_fitness' ||
    config.category === 'real_estate' ||
    config.category === 'live_schedule';

  const isWideBanner = !tvMode && config.aspectRatio === 'wide_banner';
  const isTallStandee = !tvMode && config.aspectRatio === 'tall_standee';
  const isPortraitRatio = !tvMode && (config.aspectRatio === 'portrait' || isTallStandee);
  const isSquare = !tvMode && config.aspectRatio === 'square';
  const isBackdropPhoto =
    (config.photoLayout === 'backdrop' || designStyle === 'magazine_cover_bleed') &&
    Boolean(activePhoto);

  const effectiveVertical = tvMode
    ? autoMatchDisplay
      ? viewportPortrait
      : config.aspectRatio === 'portrait' || config.aspectRatio === 'tall_standee'
    : isPortraitRatio || isSquare;

  const isCenteredPoster =
    !isWideBanner &&
    (designStyle === 'royal_arch_crest' ||
      designStyle === 'ribbon_certificate' ||
      designStyle === 'gala_spotlight_frame' ||
      designStyle === 'luxury_kinetic_card' ||
      designStyle === 'cinema_curtain_gala' ||
      designStyle === 'minimal_gallery_museum' ||
      effectiveVertical ||
      config.category === 'anniversary' ||
      config.category === 'festival' ||
      config.category === 'wedding_invite' ||
      config.category === 'quote_motivation');

  const containerSizeClass = (() => {
    if (tvMode && autoMatchDisplay) {
      return 'w-full h-full';
    }
    switch (config.aspectRatio) {
      case 'portrait':
        return 'aspect-[3/4] w-full max-w-[510px] max-h-[88vh]';
      case 'tall_standee':
        return 'aspect-[9/16] w-full max-w-[400px] max-h-[88vh]';
      case 'square':
        return 'aspect-square w-full max-w-[560px] max-h-[88vh]';
      case 'wide_banner':
        return 'min-h-[260px] sm:min-h-0 sm:aspect-[21/9] w-full max-w-[1040px] sm:max-h-[84vh]';
      case 'landscape':
      default:
        return 'min-h-[340px] sm:min-h-0 sm:aspect-[16/9] w-full max-w-[960px] sm:max-h-[86vh]';
    }
  })();

  const frameWrapperClass = (() => {
    switch (config.frameStyle) {
      case 'arch':
        return 'rounded-t-[999px] rounded-b-xl p-1.5 sm:p-2 border-2';
      case 'circle_halo':
        return 'rounded-full p-1.5 sm:p-2 border-2 aspect-square';
      case 'polaroid':
        return 'bg-white text-stone-900 p-2 sm:p-2.5 pb-6 sm:pb-7 rounded-sm shadow-2xl -rotate-1';
      case 'ornate_double':
        return 'rounded-xl p-1.5 sm:p-2 border-2 outline outline-1 outline-offset-4';
      case 'none':
        return 'rounded-xl overflow-hidden';
      case 'editorial_rect':
      default:
        return 'rounded-2xl p-1.5 border-2';
    }
  })();

  const innerImgClass = (() => {
    switch (config.frameStyle) {
      case 'arch':
        return 'rounded-t-[999px] rounded-b-lg';
      case 'circle_halo':
        return 'rounded-full';
      case 'polaroid':
        return 'rounded-xs';
      case 'none':
        return 'rounded-xl';
      default:
        return 'rounded-xl';
    }
  })();

  const slideshowAnimClass =
    config.slideshowEffect === 'kenburns'
      ? 'scale-[1.04] transition-transform duration-[4500ms] ease-out'
      : 'transition-all duration-700 ease-out';

  const photoMotionAnim = config.motionPhotoAnim || 'none';
  const photoMotionClass =
    photoMotionAnim === 'gentle_float'
      ? 'anim-card-float'
      : photoMotionAnim === 'glow_pulse'
        ? 'anim-cta-pulse'
        : '';

  const renderPhotoFrame = (compact = false) => {
    if (!activePhoto || isBackdropPhoto) return null;
    const sizeClass =
      config.frameStyle === 'circle_halo'
        ? isWideBanner
          ? 'w-24 h-24 sm:w-32 sm:h-32'
          : compact
            ? hasItems
              ? 'w-24 h-24 sm:w-30 sm:h-30'
              : 'w-32 h-32 sm:w-40 sm:h-40'
            : tvMode
              ? 'w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72'
              : 'w-36 h-36 sm:w-48 sm:h-48'
        : isWideBanner
          ? 'w-36 sm:w-52 aspect-[4/3]'
          : compact
            ? hasItems
              ? 'w-28 h-32 sm:w-36 sm:h-38'
              : 'w-36 h-40 sm:w-44 sm:h-48'
            : tvMode
              ? 'w-full max-w-[360px] lg:max-w-[440px] aspect-[4/4.6]'
              : 'w-full max-w-[240px] sm:max-w-[290px] aspect-[4/4.5]';

    return (
      <div className={`relative flex items-center justify-center shrink-0 ${photoMotionClass}`}>
        <div
          className={`pointer-events-none absolute -inset-5 rounded-full blur-2xl anim-glow-breathe ${
            photoMotionAnim === 'glow_pulse' ? 'opacity-65' : 'opacity-35'
          }`}
          style={{backgroundColor: accent}}
          aria-hidden="true"
        />
        <div
          className={`relative overflow-hidden shadow-2xl ${frameWrapperClass} ${sizeClass}`}
          style={{
            borderColor: accent,
            outlineColor: theme.border,
          }}
        >
          {brokenPhotoIds[activePhoto.id] ? (
            <div
              className={`flex h-full w-full flex-col items-center justify-center gap-2 ${innerImgClass}`}
              style={{backgroundColor: theme.surface}}
            >
              <ImageIcon className="h-7 w-7 opacity-50" />
              <span className="text-[11px] opacity-70 break-words leading-snug text-center px-2">
                {activePhoto.caption || config.recipientName}
              </span>
            </div>
          ) : (
            <img
              key={activePhoto.id}
              src={activePhoto.url}
              alt={activePhoto.caption || config.headline}
              referrerPolicy="no-referrer"
              onError={() => setBrokenPhotoIds((prev) => ({...prev, [activePhoto.id]: true}))}
              className={`h-full w-full object-cover anim-photo-fade ${innerImgClass} ${slideshowAnimClass}`}
            />
          )}

          {config.frameStyle === 'polaroid' && activePhoto.caption && (
            <p className="mt-1 text-center text-[11px] font-medium text-stone-700 break-words leading-snug">
              {activePhoto.caption}
            </p>
          )}

          {photos.length > 1 && (
            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/50 px-2 py-1 backdrop-blur-sm">
              {photos.map((p, idx) => (
                <span
                  key={p.id}
                  className="h-1.5 rounded-full transition-all"
                  style={{
                    width: idx === currentPhotoIndex % photos.length ? '12px' : '5px',
                    backgroundColor:
                      idx === currentPhotoIndex % photos.length ? accent : 'rgba(255,255,255,0.55)',
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderBadgeAndSticker = () => (
    <div className="flex items-center gap-2.5 shrink-0">
      {hasSealBadge && config.offerBadge ? (
        <div className={`relative ${isPromoPulse || isKineticMenu ? 'anim-cta-pulse' : ''}`}>
          {(isPromoPulse || isKineticMenu) && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-full border-2 opacity-60 anim-sonar-ring"
              style={{borderColor: accent}}
            />
          )}
          <OfferSealBadge
            label={config.offerBadge}
            accent={accent}
            accentText={theme.accentText}
            tvMode={tvMode}
          />
        </div>
      ) : (
        config.offerBadge && (
          <span
            className={`rounded-sm border px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase ${
              isPromoPulse ? 'anim-cta-pulse' : ''
            }`}
            style={{borderColor: accent, color: accent}}
          >
            {config.offerBadge}
          </span>
        )
      )}

      {config.stickerId !== 'none' && (
        <div className="flex flex-col items-center shrink-0 anim-sticker-bob" style={{color: theme.text}}>
          <StickerArt
            stickerId={config.stickerId}
            accentColor={accent}
            className={tvMode ? 'w-12 h-12 sm:w-14 sm:h-14 drop-shadow-md' : 'w-9 h-9 sm:w-11 sm:h-11 drop-shadow-sm'}
          />
          {config.symbolLabel && (
            <span
              className="mt-0.5 text-[9px] sm:text-[10px] font-bold tracking-wide text-center max-w-[116px] break-words leading-snug"
              style={{color: accent}}
            >
              {config.symbolLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );

  const renderItemsBlock = (variant: 'solid' | 'diagonal' | 'plaque' = 'solid') => {
    if (!hasItems && !hasOfferCallout) return null;
    return (
      <div
        className={`mt-3 w-full rounded-xl p-3 sm:p-3.5 backdrop-blur-sm text-start ${
          variant === 'diagonal'
            ? 'border-s-4 shadow-lg'
            : variant === 'plaque'
              ? 'border-2'
              : 'border'
        }`}
        style={{
          backgroundColor: `${theme.surface}E6`,
          borderColor: variant === 'diagonal' ? accent : theme.border,
        }}
      >
        {hasOfferCallout && (
          <div
            className={`relative overflow-hidden flex flex-wrap items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 ${
              hasItems || config.highlightsTitle ? 'mb-2.5' : ''
            } ${isPromoPulse || isKineticMenu ? 'anim-cta-pulse shadow-sm' : ''}`}
            style={{
              backgroundColor: `${accent}1E`,
              borderColor: accent,
            }}
          >
            {(isPromoPulse || isKineticMenu) && (
              <span
                aria-hidden="true"
                className="pointer-events-none anim-deal-shimmer absolute inset-y-0 left-0 w-1/4 opacity-50"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.48), transparent)',
                }}
              />
            )}
            {config.offerSummary && (
              <span
                className={`relative z-10 font-bold leading-snug ${
                  tvMode ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-xs'
                }`}
                style={{color: theme.text}}
              >
                {config.offerSummary}
              </span>
            )}
            {config.offerCode && (
              <span
                className={`relative z-10 ms-auto inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono-tabular font-extrabold tracking-wider uppercase border border-dashed shrink-0 ${
                  tvMode ? 'text-xs sm:text-sm' : 'text-[9px] sm:text-[11px]'
                }`}
                style={{
                  backgroundColor: accent,
                  color: theme.accentText,
                  borderColor: theme.accentText,
                }}
              >
                {config.offerCode}
              </span>
            )}
          </div>
        )}
        {config.highlightsTitle && hasItems && (
          <p
            className="mb-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-widest"
            style={{color: accent}}
          >
            {config.highlightsTitle}
          </p>
        )}
        {hasItems && (
          <div className="space-y-1.5">
            {config.menuItems.map((item, idx) => (
              <div
                key={item.id}
                className={
                  isKineticMenu || isPromoPulse
                    ? 'anim-menu-row-glow relative rounded-lg px-2 py-1 border border-transparent'
                    : ''
                }
                style={
                  isKineticMenu || isPromoPulse
                    ? {
                        animationDelay: `${idx * 0.45}s`,
                        backgroundColor: `${accent}12`,
                        borderColor: `${accent}2E`,
                      }
                    : undefined
                }
              >
                <div className="flex items-baseline gap-2">
                  {(isKineticMenu || isPromoPulse) && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full shrink-0 self-center"
                      style={{backgroundColor: accent}}
                    />
                  )}
                  <span
                    className={`font-semibold break-words leading-snug max-w-[58%] ${
                      tvMode ? 'text-sm sm:text-base' : 'text-[11px] sm:text-xs'
                    }`}
                  >
                    {item.name}
                  </span>
                  {item.itemOffer && (
                    <span
                      className={`rounded px-1.5 py-0.5 text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider shrink-0 self-center shadow-xs ${
                        isKineticMenu || isPromoPulse ? 'anim-price-pop' : ''
                      }`}
                      style={{
                        backgroundColor: accent,
                        color: theme.accentText,
                      }}
                    >
                      {item.itemOffer}
                    </span>
                  )}
                  <span
                    className="flex-1 border-b border-dotted opacity-40"
                    style={{borderColor: theme.muted}}
                  />
                  {item.originalPrice && (
                    <span
                      className={`font-mono-tabular shrink-0 line-through opacity-60 ${
                        tvMode ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-[11px]'
                      }`}
                      style={{color: theme.muted}}
                    >
                      {item.originalPrice}
                    </span>
                  )}
                  <span
                    className={`font-mono-tabular shrink-0 font-bold ${
                      tvMode ? 'text-sm sm:text-base' : 'text-[11px] sm:text-xs'
                    }`}
                    style={{color: accent}}
                  >
                    {item.price}
                  </span>
                </div>
                {item.note && (
                  <p className="text-[10px] opacity-75 break-words leading-snug" style={{color: theme.muted}}>
                    {item.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderFooterRule = () => {
    const hasMeta = Boolean(config.eventDate || config.eventLocation);
    const hasFooter = Boolean(config.footerNote);
    if (!hasMeta && !hasFooter) return null;

    return (
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 sm:pt-3 text-[10px] sm:text-xs tracking-wide"
        style={{borderColor: theme.border, color: theme.muted}}
      >
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {config.eventDate && <span className="font-semibold">{config.eventDate}</span>}
          {config.eventDate && config.eventLocation && <span aria-hidden="true">◆</span>}
          {config.eventLocation && <span className="break-words">{config.eventLocation}</span>}
        </div>
        {config.footerNote && (
          <span className="font-semibold break-words leading-snug" style={{color: accent}}>
            {config.footerNote}
          </span>
        )}
      </div>
    );
  };

  // Dual-Panel Studio Layout (distinct structural sidebar + canvas)
  const renderDualPanelLayout = () => (
    <div className="relative z-10 flex h-full flex-col md:flex-row">
      {/* Accent Structural Sidebar Column */}
      <div
        className={`flex flex-col items-center justify-between gap-3 p-5 sm:p-6 ${
          isWideBanner
            ? 'md:w-72 border-b md:border-b-0 md:border-e'
            : effectiveVertical
              ? 'border-b pb-4'
              : 'md:w-[37%] border-b md:border-b-0 md:border-e'
        }`}
        style={{
          backgroundColor: theme.surface,
          borderColor: theme.border,
        }}
      >
        <div className="flex w-full items-center justify-between gap-2">
          {hasSealBadge && config.offerBadge ? (
            <div className={`relative ${isPromoPulse || isKineticMenu ? 'anim-cta-pulse' : ''}`}>
              {(isPromoPulse || isKineticMenu) && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1.5 rounded-full border-2 opacity-60 anim-sonar-ring"
                  style={{borderColor: accent}}
                />
              )}
              <OfferSealBadge
                label={config.offerBadge}
                accent={accent}
                accentText={theme.accentText}
                tvMode={tvMode}
              />
            </div>
          ) : (
            config.offerBadge && (
              <span
                className="rounded-md px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                style={{backgroundColor: accent, color: theme.accentText}}
              >
                {config.offerBadge}
              </span>
            )
          )}
          {config.stickerId !== 'none' && (
            <div className="flex items-center gap-1.5 anim-sticker-bob" style={{color: theme.text}}>
              <StickerArt
                stickerId={config.stickerId}
                accentColor={accent}
                className={tvMode ? 'w-11 h-11' : 'w-8 h-8 sm:w-9 sm:h-9'}
              />
            </div>
          )}
        </div>

        {activePhoto && !isBackdropPhoto && (
          <div className="my-auto py-1">{renderPhotoFrame(true)}</div>
        )}

        <div className="w-full space-y-1 text-center md:text-start border-t pt-2.5" style={{borderColor: theme.border}}>
          {config.symbolLabel && (
            <p className="text-[11px] font-bold uppercase tracking-wider" style={{color: accent}}>
              {config.symbolLabel}
            </p>
          )}
          {config.eventDate && (
            <p className="text-[11px] sm:text-xs font-semibold">{config.eventDate}</p>
          )}
          {config.eventLocation && (
            <p className="text-[10px] sm:text-xs break-words leading-snug" style={{color: theme.muted}}>
              {config.eventLocation}
            </p>
          )}
        </div>
      </div>

      {/* Main Content Canvas */}
      <div
        className={`flex flex-1 flex-col justify-between p-5 sm:p-8 min-w-0 ${
          hasBottomTicker
            ? config.motionTickerStyle === 'static_wrap'
              ? 'pb-14 sm:pb-16'
              : 'pb-10 sm:pb-12'
            : ''
        }`}
      >
        {config.kicker && (
          <div className="flex items-start gap-2">
            <span className="h-2 w-2 rounded-full shrink-0 mt-1.5" style={{backgroundColor: accent}} />
            <span
              className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] break-words leading-snug"
              style={{color: accent}}
            >
              {config.kicker}
            </span>
          </div>
        )}

        <div className="my-auto py-2">
          <h1
            className={`${fontClass} ${headlineAnimClass} font-bold tracking-tight leading-[1.08] break-words ${
              tvMode
                ? isVeryLongHeadline
                  ? 'text-2xl sm:text-4xl'
                  : 'text-3xl sm:text-5xl'
                : isWideBanner
                  ? isLongHeadline
                    ? 'text-lg sm:text-2xl'
                    : 'text-xl sm:text-3xl'
                  : isVeryLongHeadline
                    ? 'text-lg sm:text-2xl'
                    : isLongHeadline
                      ? 'text-xl sm:text-2xl lg:text-3xl'
                      : 'text-2xl sm:text-3xl lg:text-4xl'
            }`}
            style={{textWrap: 'balance'}}
          >
            {config.headline || 'Digital Poster'}
          </h1>

          {config.recipientName && (
            <p
              className={`${fontClass} mt-2 font-bold ${
                tvMode ? 'text-xl sm:text-3xl' : 'text-base sm:text-xl'
              }`}
              style={{color: accent}}
            >
              {config.recipientName}
            </p>
          )}

          {config.message && (
            <p
              className={`mt-2 leading-relaxed max-w-xl ${
                tvMode ? 'text-base sm:text-xl' : 'text-xs sm:text-sm'
              }`}
              style={{color: isBackdropPhoto ? theme.text : theme.muted}}
            >
              {config.message}
            </p>
          )}

          {renderItemsBlock('solid')}
        </div>

        {config.footerNote && (
          <div
            className="flex items-center justify-between gap-2 border-t pt-2.5 text-[10px] sm:text-xs"
            style={{borderColor: theme.border, color: theme.muted}}
          >
            <span className="font-semibold break-words leading-snug" style={{color: accent}}>
              {config.footerNote}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  // Prestige Award & Certificate Plaque Layout
  const renderRibbonCertificateLayout = () => (
    <div
      className={`relative z-10 flex h-full flex-col justify-between ${
        tvMode ? 'p-8 sm:p-12 lg:p-16' : 'p-6 sm:p-9'
      } ${
        hasBottomTicker
          ? config.motionTickerStyle === 'static_wrap'
            ? 'pb-14 sm:pb-16'
            : 'pb-10 sm:pb-12'
          : ''
      }`}
    >
      {/* Top Ceremonial Ribbon Header */}
      <div className="flex flex-col items-center text-center gap-2">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="hidden sm:flex items-center gap-1.5">
            {config.stickerId !== 'none' && (
              <StickerArt
                stickerId={config.stickerId}
                accentColor={accent}
                className={tvMode ? 'w-12 h-12' : 'w-9 h-9'}
              />
            )}
          </div>
          {config.kicker && (
            <div
              className="mx-auto inline-flex items-center gap-2 rounded-sm px-4 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] shadow-sm"
              style={{backgroundColor: accent, color: theme.accentText}}
            >
              <span>{config.kicker}</span>
            </div>
          )}
          <div className="shrink-0">
            {hasSealBadge && config.offerBadge && (
              <OfferSealBadge
                label={config.offerBadge}
                accent={accent}
                accentText={theme.accentText}
                tvMode={tvMode}
              />
            )}
          </div>
        </div>
      </div>

      {/* Centered Prestige Plaque Stage */}
      <div className="my-auto flex flex-col items-center text-center py-2 max-w-2xl mx-auto w-full">
        {activePhoto && !isBackdropPhoto && <div className="mb-3">{renderPhotoFrame(true)}</div>}

        <h1
          className={`${fontClass} ${headlineAnimClass} font-bold tracking-tight leading-[1.06] ${
            tvMode ? 'text-3xl sm:text-5xl' : isWideBanner ? 'text-xl sm:text-3xl' : 'text-2xl sm:text-4xl'
          }`}
          style={{textWrap: 'balance'}}
        >
          {config.headline || 'Digital Poster'}
        </h1>

        {config.recipientName && (
          <div
            className="mt-2.5 w-full max-w-md border-y py-1.5 px-4"
            style={{borderColor: accent, backgroundColor: `${theme.surface}AA`}}
          >
            <p
              className={`${fontClass} font-bold tracking-wide ${
                tvMode ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-2xl'
              }`}
              style={{color: accent}}
            >
              {config.recipientName}
            </p>
          </div>
        )}

        {config.message && (
          <p
            className={`mt-2.5 leading-relaxed max-w-xl ${
              tvMode ? 'text-base sm:text-xl' : 'text-xs sm:text-sm'
            }`}
            style={{color: isBackdropPhoto ? theme.text : theme.muted}}
          >
            {config.message}
          </p>
        )}

        {renderItemsBlock('plaque')}
      </div>

      {/* Ceremonial Endorsement Footer */}
      <div className="grid grid-cols-3 items-end gap-3 border-t pt-2.5 text-[10px] sm:text-xs" style={{borderColor: theme.border}}>
        <div className="text-start">
          <span className="font-semibold block break-words" style={{color: theme.text}}>
            {config.eventDate}
          </span>
        </div>
        <div className="text-center">
          <span className="font-semibold break-words" style={{color: accent}}>
            {config.footerNote}
          </span>
        </div>
        <div className="text-end">
          <span className="break-words block" style={{color: theme.muted}}>
            {config.eventLocation}
          </span>
        </div>
      </div>
    </div>
  );

  // Full-Bleed Magazine Editorial Layout
  const renderMagazineBleedLayout = () => (
    <div
      className={`relative z-10 flex h-full flex-col justify-between ${
        tvMode ? 'p-7 sm:p-12 lg:p-16' : isWideBanner ? 'p-5 sm:p-7' : 'p-6 sm:p-9'
      } ${
        hasBottomTicker
          ? config.motionTickerStyle === 'static_wrap'
            ? 'pb-14 sm:pb-16'
            : 'pb-10 sm:pb-12'
          : ''
      }`}
    >
      {/* Masthead Top Row */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 border-b pb-2" style={{borderColor: accent}}>
          {config.kicker && (
            <span
              className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] break-words block"
              style={{color: accent}}
            >
              {config.kicker}
            </span>
          )}
          <h1
            className={`${fontClass} ${headlineAnimClass} mt-1 font-bold tracking-tight leading-[1.04] ${
              tvMode
                ? 'text-3xl sm:text-5xl lg:text-6xl'
                : isWideBanner
                  ? 'text-xl sm:text-3xl'
                  : 'text-2xl sm:text-4xl'
            }`}
            style={{textWrap: 'balance'}}
          >
            {config.headline || 'Digital Poster'}
          </h1>
        </div>
        {renderBadgeAndSticker()}
      </div>

      {/* Anchored Editorial Floating Card at Bottom */}
      <div
        className="mt-auto rounded-2xl border p-4 sm:p-5 backdrop-blur-md shadow-2xl"
        style={{
          backgroundColor: `${bg}D9`,
          borderColor: accent,
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {config.recipientName && (
            <p
              className={`${fontClass} font-bold ${
                tvMode ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-2xl'
              }`}
              style={{color: accent}}
            >
              {config.recipientName}
            </p>
          )}
          <div className="flex items-center gap-2 text-[10px] sm:text-xs" style={{color: theme.muted}}>
            {config.eventDate && <span className="font-semibold">{config.eventDate}</span>}
            {config.eventDate && config.eventLocation && <span>◆</span>}
            {config.eventLocation && <span>{config.eventLocation}</span>}
          </div>
        </div>

        {config.message && (
          <p
            className={`mt-1.5 leading-relaxed ${
              tvMode ? 'text-base sm:text-xl' : 'text-xs sm:text-sm'
            }`}
            style={{color: theme.text}}
          >
            {config.message}
          </p>
        )}

        {renderItemsBlock('solid')}

        {config.footerNote && (
          <div className="mt-2.5 flex items-center justify-between border-t pt-2 text-[10px] sm:text-xs" style={{borderColor: theme.border}}>
            <span className="font-semibold" style={{color: accent}}>
              {config.footerNote}
            </span>
          </div>
        )}
      </div>
    </div>
  );

  // Pinboard & Bulletin Notice Board Layout (Pinned Paper Notes + Pushpins + Multi-Photo Polaroid Stack)
  const renderPinboardLayout = () => {
    const secondPhoto = photos.length > 1 ? photos[(currentPhotoIndex + 1) % photos.length] : null;
    return (
      <div
        className={`relative z-10 flex h-full flex-col justify-between gap-3 ${
          tvMode ? 'p-8 sm:p-12 lg:p-14' : isWideBanner ? 'p-5 sm:p-6' : 'p-5 sm:p-8'
        } ${
          hasBottomTicker
            ? config.motionTickerStyle === 'static_wrap'
              ? 'pb-14 sm:pb-16'
              : 'pb-9 sm:pb-11'
            : ''
        }`}
      >
        {/* Top Pinned Header Banner Strip */}
        <div className="flex items-center justify-between gap-3">
          {config.kicker && (
            <div
              className="relative inline-flex items-center gap-2 rounded-md border px-3.5 py-1.5 shadow-md -rotate-1 anim-pin-sway max-w-full"
              style={{backgroundColor: '#FEF3C7', color: '#451A03', borderColor: '#F59E0B'}}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-rose-600 shadow-sm ring-1 ring-white shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] break-words leading-snug">
                {config.kicker}
              </span>
            </div>
          )}
          {renderBadgeAndSticker()}
        </div>

        {/* Main Pinned Notice Sheets Grid */}
        <div
          className={`my-auto grid gap-5 items-center ${
            activePhoto && !isBackdropPhoto && !effectiveVertical
              ? 'grid-cols-1 md:grid-cols-12'
              : 'grid-cols-1'
          }`}
        >
          {/* Pinned Main Notice Paper Card */}
          <div
            className={`relative rounded-xl border p-4 sm:p-6 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.48)] anim-pin-sway ${
              activePhoto && !isBackdropPhoto && !effectiveVertical ? 'md:col-span-7' : ''
            }`}
            style={{
              backgroundColor: theme.surface,
              color: theme.text,
              borderColor: theme.border,
            }}
          >
            {/* Corner Masking/Washi Tape Strips */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 h-4 w-10 -rotate-45 bg-amber-200/75 shadow-xs"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 h-4 w-10 rotate-45 bg-amber-200/75 shadow-xs"
            />
            {/* Red Pushpin at top-center */}
            <span
              aria-hidden="true"
              className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-5 rounded-full bg-rose-600 border-2 border-white shadow-md"
            />

            <h1
              className={`${fontClass} ${headlineAnimClass} font-bold tracking-tight leading-[1.06] ${
                tvMode ? 'text-2xl sm:text-4xl lg:text-5xl' : 'text-xl sm:text-3xl'
              }`}
              style={{textWrap: 'balance'}}
            >
              {config.headline || 'Bulletin Board'}
            </h1>

            {config.recipientName && (
              <p
                className={`${fontClass} mt-1.5 font-bold ${
                  tvMode ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                }`}
                style={{color: accent}}
              >
                {config.recipientName}
              </p>
            )}

            {config.message && (
              <p
                className={`mt-2 leading-relaxed ${tvMode ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'}`}
                style={{color: theme.muted}}
              >
                {config.message}
              </p>
            )}

            {renderItemsBlock('solid')}
          </div>

          {/* Pinned Polaroid Photo Stack on Pinboard */}
          {activePhoto && !isBackdropPhoto && (
            <div
              className={`relative flex justify-center ${
                effectiveVertical ? 'mt-1' : 'md:col-span-5'
              }`}
            >
              {/* Peeking Secondary Photo in Stack */}
              {secondPhoto && (
                <div className="hidden sm:block absolute translate-x-5 translate-y-2 -rotate-6 bg-white p-1.5 pb-5 rounded-sm shadow-lg border border-stone-200 opacity-90">
                  <img
                    src={secondPhoto.url}
                    alt={secondPhoto.caption || 'Memory'}
                    referrerPolicy="no-referrer"
                    className={
                      tvMode ? 'w-44 aspect-[4/4.3] object-cover' : 'w-32 sm:w-40 aspect-[4/4.3] object-cover'
                    }
                  />
                </div>
              )}

              <div className="relative anim-polaroid-sway bg-white p-2 pb-6 rounded-sm shadow-[0_20px_36px_-12px_rgba(0,0,0,0.5)] border border-stone-200">
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-4.5 w-4.5 rounded-full bg-amber-500 border-2 border-white shadow-md z-10"
                />
                <img
                  src={activePhoto.url}
                  alt={activePhoto.caption || config.headline}
                  referrerPolicy="no-referrer"
                  className={
                    isWideBanner
                      ? 'w-32 sm:w-44 aspect-[4/3] object-cover'
                      : tvMode
                        ? 'w-52 sm:w-64 aspect-[4/4.3] object-cover'
                        : 'w-36 sm:w-48 aspect-[4/4.3] object-cover'
                  }
                />
                {(activePhoto.caption || config.recipientName) && (
                  <p className="mt-1.5 text-center text-[11px] font-semibold text-stone-700 break-words leading-snug max-w-[190px] mx-auto">
                    {activePhoto.caption || config.recipientName}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Pinned Note Slip */}
        {(config.eventDate || config.eventLocation || config.footerNote) && (
          <div
            className="relative flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-[10px] sm:text-xs shadow-md rotate-[0.4deg]"
            style={{
              backgroundColor: '#FEF9C3',
              color: '#422006',
              borderColor: '#FDE047',
            }}
          >
            <span
              aria-hidden="true"
              className="absolute -top-2 left-6 h-3.5 w-3.5 rounded-full bg-teal-600 border border-white shadow"
            />
            <div className="flex flex-wrap items-center gap-2 font-semibold">
              {config.eventDate && <span>{config.eventDate}</span>}
              {config.eventDate && config.eventLocation && <span>◆</span>}
              {config.eventLocation && <span>{config.eventLocation}</span>}
            </div>
            {config.footerNote && <span className="font-bold break-words">{config.footerNote}</span>}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={ref}
      dir={textDir}
      style={{
        backgroundColor: bg,
        color: theme.text,
        borderColor: theme.border,
      }}
      className={`relative overflow-hidden select-none shadow-2xl transition-colors duration-500 ${
        tvMode && autoMatchDisplay ? 'rounded-none' : 'rounded-2xl border'
      } ${containerSizeClass} flex flex-col justify-between`}
    >
      {/* Full-bleed Backdrop Photo Mode (or Magazine Cover Bleed) */}
      {isBackdropPhoto && activePhoto && !brokenPhotoIds[activePhoto.id] && (
        <>
          <img
            key={activePhoto.id}
            src={activePhoto.url}
            alt={activePhoto.caption || config.headline}
            referrerPolicy="no-referrer"
            onError={() => setBrokenPhotoIds((prev) => ({...prev, [activePhoto.id]: true}))}
            className={`absolute inset-0 h-full w-full object-cover ${slideshowAnimClass}`}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                designStyle === 'magazine_cover_bleed'
                  ? `linear-gradient(180deg, ${bg}D9 0%, ${bg}33 42%, ${bg}E6 100%)`
                  : `linear-gradient(180deg, ${bg}CC 0%, ${bg}80 45%, ${bg}EB 100%)`,
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* Atmospheric Spotlight & Print Vignette (with subtle stage drift) */}
      <div
        className={`pointer-events-none absolute -inset-4 ${
          theme.pattern !== 'grid' ? 'anim-spotlight-drift' : ''
        }`}
        style={{
          backgroundImage:
            theme.pattern === 'campaign'
              ? `radial-gradient(circle at 22% 20%, ${accent}33 0%, transparent 48%), linear-gradient(135deg, ${accent}16 0%, transparent 60%)`
              : theme.pattern === 'radial'
                ? `radial-gradient(circle at 75% 28%, ${accent}2E 0%, transparent 52%), radial-gradient(circle at 20% 80%, ${accent}1E 0%, transparent 50%)`
                : theme.pattern === 'arch'
                  ? `radial-gradient(ellipse at 50% 18%, ${accent}28 0%, transparent 65%)`
                  : theme.pattern === 'grid'
                    ? `linear-gradient(to right, ${theme.border} 1px, transparent 1px), linear-gradient(to bottom, ${theme.border} 1px, transparent 1px)`
                    : `radial-gradient(circle at 50% 35%, ${accent}1C 0%, transparent 60%)`,
          backgroundSize: theme.pattern === 'grid' ? '44px 44px' : 'auto',
          opacity: theme.pattern === 'grid' ? 0.28 : 1,
        }}
        aria-hidden="true"
      />

      {/* Subtle Tactile Print Grain Depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `radial-gradient(${theme.text} 0.75px, transparent 0.75px)`,
          backgroundSize: '12px 12px',
        }}
        aria-hidden="true"
      />

      {/* Illustrated Theme Artwork Layer (Gatsby, Watercolor, Tropical, Chalkboard, Neon, Comic Pop, etc.) */}
      <ThemeArtworkLayer
        artStyle={artStyle}
        bg={bg}
        surface={theme.surface}
        accent={accent}
        text={theme.text}
        tvMode={tvMode}
      />

      {/* Bespoke Graphic Poster Borders & Design-Specific Ornaments */}
      <PosterOrnaments
        category={config.category}
        designStyle={designStyle}
        artStyle={artStyle}
        accent={accent}
        border={theme.border}
        tvMode={tvMode}
      />

      {/* Dynamic Motion Graphics Overlay (Restaurant Kinetic Menu, Company Billboard, Live Ticker) */}
      <MotionGraphicLayer
        motionPreset={motionPreset}
        accent={accent}
        accentText={theme.accentText}
        motionSpeed={config.motionSpeed || 'normal'}
        motionIntensity={config.motionIntensity || 'medium'}
        showTickerOverride={showTickerMode}
        tickerStyle={config.motionTickerStyle || 'marquee'}
        bgMotionEffect={config.motionBgEffect || 'none'}
        showParticles={config.motionShowParticles ?? true}
        showEdgeGlow={config.motionShowEdgeGlow ?? true}
        tickerText={
          config.customTickerText?.trim() ||
          [
            config.headline,
            config.offerSummary,
            config.offerCode ? `CODE: ${config.offerCode}` : '',
            config.footerNote,
          ]
            .filter(Boolean)
            .join('   ◆   ') ||
          config.offerBadge
        }
      />

      {/* Switch Between All 20 Distinct Professional, 3D & Animated Poster Architectures */}
      {designStyle === 'pinboard_bulletin' ? (
        renderPinboardLayout()
      ) : designStyle === 'split_sidebar_poster' ? (
        renderDualPanelLayout()
      ) : designStyle === 'ribbon_certificate' && !isWideBanner ? (
        renderRibbonCertificateLayout()
      ) : designStyle === 'magazine_cover_bleed' ? (
        renderMagazineBleedLayout()
      ) : (
        /* Editorial, 3D Perspective, Isometric, Minimal Museum, Dynamic Animated Stages */
        <div
          className={`relative z-10 flex h-full flex-col justify-between ${
            tvMode
              ? 'p-7 sm:p-12 lg:p-16'
              : isWideBanner
                ? 'p-5 sm:p-7'
                : designStyle === 'minimal_gallery_museum'
                  ? 'p-8 sm:p-12'
                  : isTallStandee
                    ? 'p-6 sm:p-8'
                    : 'p-6 sm:p-9'
          } ${
            designStyle === 'bauhaus_modular' || designStyle === 'kinetic_typography_poster'
              ? 'ps-8 sm:ps-12'
              : ''
          } ${
            hasBottomTicker
              ? config.motionTickerStyle === 'static_wrap'
                ? 'pb-14 sm:pb-16'
                : 'pb-10 sm:pb-12'
              : ''
          }`}
        >
          {/* Top Crest / Campaign Sash / Highlight Seal */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              {config.kicker && (
                <div
                  className={`inline-flex items-center gap-2 max-w-full ${
                    designStyle === 'swiss_diagonal_bold' ||
                    designStyle === 'bauhaus_modular' ||
                    designStyle === 'dynamic_billboard_pro' ||
                    designStyle === 'kinetic_typography_poster' ||
                    designStyle === 'billboard_split_screen'
                      ? 'rounded-sm px-2.5 py-1'
                      : designStyle === 'aurora_glass_wave' ||
                          designStyle === 'neon_cyber_stage' ||
                          designStyle === 'prism_spectrum_motion' ||
                          designStyle === 'cinema_curtain_gala' ||
                          designStyle === 'perspective_3d_stage' ||
                          designStyle === 'isometric_layered_cards'
                        ? 'rounded-full border px-3 py-1 backdrop-blur-md'
                        : ''
                  }`}
                  style={
                    designStyle === 'swiss_diagonal_bold' ||
                    designStyle === 'bauhaus_modular' ||
                    designStyle === 'dynamic_billboard_pro' ||
                    designStyle === 'kinetic_typography_poster' ||
                    designStyle === 'billboard_split_screen'
                      ? {backgroundColor: accent, color: theme.accentText}
                      : designStyle === 'aurora_glass_wave' ||
                          designStyle === 'neon_cyber_stage' ||
                          designStyle === 'prism_spectrum_motion' ||
                          designStyle === 'cinema_curtain_gala' ||
                          designStyle === 'perspective_3d_stage' ||
                          designStyle === 'isometric_layered_cards'
                        ? {backgroundColor: `${theme.surface}CC`, borderColor: accent}
                        : undefined
                  }
                >
                  {designStyle !== 'swiss_diagonal_bold' &&
                    designStyle !== 'bauhaus_modular' &&
                    designStyle !== 'dynamic_billboard_pro' &&
                    designStyle !== 'kinetic_typography_poster' &&
                    designStyle !== 'billboard_split_screen' && (
                      <span className="h-px w-5 sm:w-7 shrink-0" style={{backgroundColor: accent}} />
                    )}
                  <span
                    className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] break-words leading-snug"
                    style={
                      designStyle === 'swiss_diagonal_bold' ||
                      designStyle === 'bauhaus_modular' ||
                      designStyle === 'dynamic_billboard_pro' ||
                      designStyle === 'kinetic_typography_poster' ||
                      designStyle === 'billboard_split_screen'
                        ? undefined
                        : {color: accent}
                    }
                  >
                    {config.kicker}
                  </span>
                  {designStyle !== 'swiss_diagonal_bold' &&
                    designStyle !== 'bauhaus_modular' &&
                    designStyle !== 'dynamic_billboard_pro' &&
                    designStyle !== 'kinetic_typography_poster' &&
                    designStyle !== 'billboard_split_screen' && (
                      <span className="h-px w-5 sm:w-7 shrink-0" style={{backgroundColor: accent}} />
                    )}
                </div>
              )}
            </div>
            {renderBadgeAndSticker()}
          </div>

          {/* Main Graphic Poster Stage */}
          {isWideBanner ? (
            <div className="my-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-7 py-2">
              {activePhoto && !isBackdropPhoto && renderPhotoFrame(true)}
              <div className="min-w-0 flex-1 text-center sm:text-start">
                <h1
                  className={`${fontClass} ${headlineAnimClass} font-bold tracking-tight leading-[1.1] break-words ${
                    isVeryLongHeadline
                      ? 'text-lg sm:text-xl lg:text-2xl'
                      : isLongHeadline
                        ? 'text-xl sm:text-2xl lg:text-3xl'
                        : 'text-xl sm:text-3xl lg:text-4xl'
                  }`}
                  style={{textWrap: 'balance'}}
                >
                  {config.headline || 'Digital Banner'}
                </h1>
                {config.recipientName && (
                  <p
                    className={`${fontClass} mt-1.5 font-semibold text-base sm:text-xl lg:text-2xl`}
                    style={{color: accent}}
                  >
                    {config.recipientName}
                  </p>
                )}
                {config.message && (
                  <p
                    className="mt-1.5 text-xs sm:text-sm leading-snug max-w-2xl"
                    style={{color: isBackdropPhoto ? theme.text : theme.muted}}
                  >
                    {config.message}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div
              className={`my-auto grid gap-4 sm:gap-7 py-2 ${
                designStyle === 'aurora_glass_wave' || designStyle === 'prism_spectrum_motion'
                  ? 'rounded-3xl border p-5 sm:p-7 backdrop-blur-md shadow-2xl'
                  : designStyle === 'luxury_kinetic_card' || designStyle === 'cinema_curtain_gala'
                    ? 'anim-card-float rounded-3xl border-2 p-5 sm:p-7 backdrop-blur-md shadow-[0_24px_48px_-14px_rgba(0,0,0,0.45)]'
                    : designStyle === 'perspective_3d_stage'
                      ? 'anim-3d-float rounded-3xl border-2 p-5 sm:p-7 backdrop-blur-md shadow-[0_28px_60px_-14px_rgba(0,0,0,0.62)]'
                      : designStyle === 'isometric_layered_cards'
                        ? 'rounded-2xl border-2 p-5 sm:p-7 shadow-[10px_10px_0px_rgba(0,0,0,0.32)]'
                        : designStyle === 'neon_cyber_stage'
                          ? 'rounded-2xl border p-4 sm:p-6 backdrop-blur-sm shadow-[0_0_32px_rgba(0,0,0,0.35)]'
                          : ''
              } ${
                isCenteredPoster || isBackdropPhoto
                  ? 'grid-cols-1 justify-items-center text-center'
                  : activePhoto || hasItems
                    ? 'grid-cols-1 md:grid-cols-12 items-center'
                    : 'grid-cols-1 justify-items-center text-center'
              }`}
              style={
                designStyle === 'aurora_glass_wave' ||
                designStyle === 'luxury_kinetic_card' ||
                designStyle === 'neon_cyber_stage' ||
                designStyle === 'prism_spectrum_motion' ||
                designStyle === 'cinema_curtain_gala' ||
                designStyle === 'perspective_3d_stage' ||
                designStyle === 'isometric_layered_cards'
                  ? {
                      backgroundColor: `${theme.surface}C2`,
                      borderColor:
                        designStyle === 'neon_cyber_stage' ||
                        designStyle === 'prism_spectrum_motion' ||
                        designStyle === 'perspective_3d_stage' ||
                        designStyle === 'isometric_layered_cards'
                          ? accent
                          : theme.border,
                    }
                  : undefined
              }
            >
              {(isCenteredPoster || isBackdropPhoto) && activePhoto && !isBackdropPhoto && (
                <div className="mb-1">{renderPhotoFrame(true)}</div>
              )}

              <div
                className={`flex flex-col justify-center ${
                  isCenteredPoster || isBackdropPhoto
                    ? 'items-center text-center max-w-2xl'
                    : activePhoto || hasItems
                      ? 'md:col-span-7 text-start'
                      : 'items-center text-center max-w-3xl'
                }`}
              >
                <h1
                  className={`${fontClass} ${headlineAnimClass} font-bold tracking-tight leading-[1.08] break-words ${
                    tvMode
                      ? isVeryLongHeadline
                        ? 'text-2xl sm:text-4xl lg:text-[2.75rem]'
                        : isLongHeadline
                          ? 'text-2xl sm:text-4xl lg:text-5xl'
                          : 'text-3xl sm:text-5xl lg:text-6xl'
                      : isTallStandee || isPortraitRatio
                        ? isVeryLongHeadline
                          ? 'text-lg sm:text-xl'
                          : isLongHeadline
                            ? 'text-xl sm:text-2xl'
                            : 'text-2xl sm:text-3xl'
                        : isVeryLongHeadline
                          ? 'text-lg sm:text-2xl lg:text-3xl'
                          : isLongHeadline
                            ? 'text-xl sm:text-3xl lg:text-[2.1rem]'
                            : 'text-2xl sm:text-4xl lg:text-[2.75rem]'
                  }`}
                  style={{
                    textWrap: 'balance',
                    textShadow:
                      artStyle === 'neon_night' || designStyle === 'neon_cyber_stage'
                        ? `0 0 18px ${accent}99, 0 0 34px ${accent}55`
                        : artStyle === 'comic_pop'
                          ? '2px 2px 0px #FACC15'
                          : artStyle === 'chalkboard_sketch'
                            ? '0 2px 8px rgba(0,0,0,0.6)'
                            : undefined,
                  }}
                >
                  {config.headline || 'Digital Poster'}
                </h1>

                {config.recipientName && (
                  <div className="mt-2 sm:mt-3 flex items-center gap-2.5 sm:gap-3.5">
                    {designStyle !== 'swiss_diagonal_bold' && (
                      <span className="hidden sm:inline-flex items-center gap-1.5 opacity-80">
                        <span className="h-[1.5px] w-6" style={{backgroundColor: accent}} />
                        <span className="text-[10px]" style={{color: accent}} aria-hidden="true">
                          ◆
                        </span>
                      </span>
                    )}
                    <p
                      className={`${fontClass} font-bold tracking-wide ${
                        designStyle === 'swiss_diagonal_bold'
                          ? 'border-b-2 pb-0.5'
                          : ''
                      } ${tvMode ? 'text-xl sm:text-3xl lg:text-4xl' : 'text-base sm:text-xl'}`}
                      style={{
                        color: accent,
                        borderColor: accent,
                        textShadow:
                          artStyle === 'neon_night'
                            ? '0 0 16px rgba(255,46,147,0.85), 0 0 28px rgba(255,46,147,0.5)'
                            : artStyle === 'comic_pop'
                              ? '1.5px 1.5px 0px #111827'
                              : undefined,
                      }}
                    >
                      {config.recipientName}
                    </p>
                    {designStyle !== 'swiss_diagonal_bold' && (
                      <span className="hidden sm:inline-flex items-center gap-1.5 opacity-80">
                        <span className="text-[10px]" style={{color: accent}} aria-hidden="true">
                          ◆
                        </span>
                        <span className="h-[1.5px] w-6" style={{backgroundColor: accent}} />
                      </span>
                    )}
                  </div>
                )}

                {config.message && (
                  <p
                    className={`mt-2 sm:mt-3 leading-relaxed max-w-xl ${
                      tvMode ? 'text-base sm:text-xl lg:text-2xl' : 'text-xs sm:text-sm'
                    }`}
                    style={{color: isBackdropPhoto ? theme.text : theme.muted}}
                  >
                    {config.message}
                  </p>
                )}

                {renderItemsBlock(designStyle === 'swiss_diagonal_bold' ? 'diagonal' : 'solid')}
              </div>

              {!isCenteredPoster && !isBackdropPhoto && activePhoto && (
                <div className="md:col-span-5 flex items-center justify-center">
                  {renderPhotoFrame(false)}
                </div>
              )}
            </div>
          )}

          {renderFooterRule()}
        </div>
      )}
    </div>
  );
});
