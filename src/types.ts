export type Language = 'en' | 'bn' | 'hi' | 'ar' | 'es';

export type PosterLanguage =
  | 'en'
  | 'bn'
  | 'hi'
  | 'ar'
  | 'es'
  | 'fr'
  | 'de'
  | 'ja'
  | 'ko'
  | 'zh'
  | 'multilingual';

export type TextDirection = 'ltr' | 'rtl';

export type PosterCategory =
  | 'election'
  | 'employee_month'
  | 'birthday'
  | 'anniversary'
  | 'wedding_invite'
  | 'festival'
  | 'sports_event'
  | 'graduation'
  | 'hiring_admission'
  | 'welcome'
  | 'offer_menu'
  | 'company_ad'
  | 'banner_notice'
  | 'quote_motivation'
  | 'live_schedule'
  | 'clinic_wellness'
  | 'gym_fitness'
  | 'real_estate';

export type AspectRatioMode =
  | 'portrait'
  | 'tall_standee'
  | 'square'
  | 'landscape'
  | 'wide_banner';

export type FrameStyle =
  | 'none'
  | 'arch'
  | 'polaroid'
  | 'circle_halo'
  | 'editorial_rect'
  | 'ornate_double';

export type StickerId =
  | 'none'
  | 'trophy_award'
  | 'medal_star'
  | 'sports_ball'
  | 'wedding_rings'
  | 'briefcase_hire'
  | 'quote_spark'
  | 'vote_stamp'
  | 'rising_sun'
  | 'microphone'
  | 'handshake'
  | 'open_book'
  | 'torch'
  | 'cake'
  | 'crescent_lantern'
  | 'diya_lotus'
  | 'grad_cap'
  | 'crown'
  | 'bouquet'
  | 'coffee_plate'
  | 'starburst'
  | 'ribbon_gift';

export type FontStyleId =
  | 'modern_sans'
  | 'editorial_serif'
  | 'bengali_classic'
  | 'bengali_calligraphy'
  | 'condensed_bold'
  | 'gatsby_deco'
  | 'playful_round'
  | 'chalk_hand'
  | 'comic_pop'
  | 'script_luxe';

export type ThemeArtStyle =
  | 'standard'
  | 'gatsby_deco'
  | 'watercolor_whimsy'
  | 'watercolor_floral'
  | 'tropical_emerald'
  | 'tropical_palm'
  | 'chalkboard_sketch'
  | 'neon_night'
  | 'metallic_balloon'
  | 'confetti_sprinkles'
  | 'marble_rosegold'
  | 'rustic_burlap'
  | 'comic_pop'
  | 'minimalist_scandi'
  | 'cork_pinboard'
  | 'slate_pinboard'
  | 'birthday_pastel_pinboard'
  | 'kitchen_chalkboard'
  | 'cafe_pinboard'
  | 'shop_promo_burst'
  | 'bistro_grill'
  | 'aero_gloss_wave'
  | 'swiss_grid_atelier';

export type MotionGraphicId =
  | 'none'
  | 'birthday_gala'
  | 'aurora_shimmer'
  | 'kinetic_menu'
  | 'promo_pulse'
  | 'shop_flash_sale'
  | 'ad_billboard'
  | 'board_ticker'
  | 'cyber_laser_grid'
  | 'gold_dust_luxury'
  | 'rose_petal_romance'
  | 'holo_3d_rings'
  | 'stadium_spotlights'
  | 'festive_lantern_glow'
  | 'confetti_carnival_stream'
  | 'glitch_neon_pulse'
  | 'luxury_curtain_reveal'
  | 'minimal_swiss_kinetic'
  | 'sunset_horizon_wave'
  | 'emerald_nature_leaves'
  | 'cosmic_starfield_3d'
  | 'medical_pulse_clean'
  | 'real_estate_prism'
  | 'winter_frost_snow'
  | 'countdown_live_radar'
  | 'ribbon_award_crest';

export type TemplateRenderMode = 'all' | 'motion' | '3d' | 'static';

export type MotionSpeed = 'slow' | 'normal' | 'fast';
export type MotionIntensity = 'subtle' | 'medium' | 'vivid';
export type HeadlineAnimationId = 'none' | 'float' | 'shimmer_text' | 'pulse_glow' | 'reveal_up';
export type TickerVisibilityMode = 'auto' | 'on' | 'off';
export type TickerDisplayStyle = 'marquee' | 'static_wrap';
export type PhotoAnimationId = 'none' | 'gentle_float' | 'glow_pulse';
export type BgMotionEffectId = 'none' | 'aurora_drift' | 'spotlight_sweep' | 'starfield_glow';

export type DesignStyleId =
  | 'editorial_split'
  | 'royal_arch_crest'
  | 'swiss_diagonal_bold'
  | 'magazine_cover_bleed'
  | 'ribbon_certificate'
  | 'split_sidebar_poster'
  | 'bauhaus_modular'
  | 'gala_spotlight_frame'
  | 'pinboard_bulletin'
  | 'neon_cyber_stage'
  | 'aurora_glass_wave'
  | 'dynamic_billboard_pro'
  | 'luxury_kinetic_card'
  | 'prism_spectrum_motion'
  | 'cinema_curtain_gala'
  | 'perspective_3d_stage'
  | 'isometric_layered_cards'
  | 'kinetic_typography_poster'
  | 'minimal_gallery_museum'
  | 'billboard_split_screen';

export type ThemeId =
  | 'vintage_gold_gala'
  | 'watercolor_whimsy'
  | 'watercolor_floral'
  | 'tropical_emerald_botanical'
  | 'chalkboard_gala'
  | 'neon_night_out'
  | 'metallic_balloon_navy'
  | 'playful_confetti_sky'
  | 'marble_rose_gold'
  | 'rustic_wood_burlap'
  | 'tropical_palm_leaf'
  | 'comic_pop_art'
  | 'minimalist_scandi'
  | 'midnight_velvet'
  | 'royal_ivory'
  | 'emerald_crescent'
  | 'crimson_festive'
  | 'campaign_patriotic'
  | 'campaign_emerald'
  | 'campaign_saffron'
  | 'obsidian_gold'
  | 'slate_studio'
  | 'terracotta_warm'
  | 'daylight_minimal'
  | 'executive_cobalt'
  | 'platinum_onyx'
  | 'rose_champagne'
  | 'stadium_crimson'
  | 'turf_emerald'
  | 'forest_botanical'
  | 'bistro_espresso'
  | 'sapphire_corporate'
  | 'marigold_silk'
  | 'bauhaus_crimson'
  | 'nordic_mint'
  | 'tokyo_neon_synth'
  | 'royal_mughal_jade'
  | 'santorini_azure'
  | 'velvet_bordeaux'
  | 'champagne_mocha'
  | 'cyber_violet_glow'
  | 'monsoon_indigo'
  | 'coral_sunset_editorial'
  | 'cork_pinboard'
  | 'slate_fairylight_board'
  | 'birthday_pastel_pinboard'
  | 'birthday_fairylight_velvet'
  | 'kitchen_chalk_bistro'
  | 'cafe_espresso_pinboard'
  | 'shop_scarlet_flash'
  | 'shop_emerald_launch'
  | 'aero_sky_celebration'
  | 'swiss_obsidian_editorial'
  | 'bauhaus_studio_ivory'
  | 'ad_electric_cobalt'
  | 'bistro_motion_crimson';

export type SlideshowEffect = 'crossfade' | 'kenburns' | 'slide';

export type PlaylistTransitionId =
  | 'fade'
  | 'slide_left'
  | 'slide_up'
  | 'zoom_soft'
  | 'flip_card'
  | 'curtain_wipe';

export type PlaylistTransitionSpeed = 'fast' | 'gentle' | 'slow';

export type MusicMode = 'none' | 'builtin' | 'youtube';

export type BuiltinTrackId =
  | 'birthday_chime'
  | 'festive_lantern'
  | 'lounge_acoustic'
  | 'grand_fanfare';

export interface MenuOfferItem {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  itemOffer?: string;
  note: string;
}

export interface PosterPhoto {
  id: string;
  url: string;
  caption?: string;
}

export interface PosterConfig {
  id: string;
  category: PosterCategory;
  templateId: string;
  language: PosterLanguage;
  textDirection?: TextDirection;
  kicker: string;
  headline: string;
  recipientName: string;
  message: string;
  footerNote: string;
  eventDate: string;
  eventLocation: string;
  offerBadge: string;
  offerSummary?: string;
  offerCode?: string;
  symbolLabel: string;
  highlightsTitle: string;
  menuItems: MenuOfferItem[];
  themeId: ThemeId;
  designStyle?: DesignStyleId;
  motionPreset?: MotionGraphicId;
  motionSpeed?: MotionSpeed;
  motionIntensity?: MotionIntensity;
  motionHeadlineAnim?: HeadlineAnimationId;
  motionShowTicker?: TickerVisibilityMode;
  motionTickerStyle?: TickerDisplayStyle;
  motionPhotoAnim?: PhotoAnimationId;
  motionBgEffect?: BgMotionEffectId;
  motionShowParticles?: boolean;
  motionShowEdgeGlow?: boolean;
  customTickerText?: string;
  customBgColor: string;
  customAccentColor: string;
  useCustomColors: boolean;
  fontStyle: FontStyleId;
  stickerId: StickerId;
  frameStyle: FrameStyle;
  photoLayout: 'framed' | 'backdrop';
  aspectRatio: AspectRatioMode;
  photos: PosterPhoto[];
  slideshowIntervalSec: number;
  slideshowEffect: SlideshowEffect;
  musicMode: MusicMode;
  builtinTrackId: BuiltinTrackId;
  youtubeUrl: string;
  muteFireworksWithMusic: boolean;
}

export interface PlaylistSlide {
  id: string;
  title: string;
  durationSec: number;
  enabled: boolean;
  config: PosterConfig;
}
