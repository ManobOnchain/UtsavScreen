import type {Language, PosterCategory, PosterLanguage} from './types';

export interface Translations {
  brandName: string;
  navTemplates: string;
  navStudio: string;
  navPlaylist: string;
  launchTvBtn: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  categories: Record<'all' | PosterCategory, string>;
  studioTabs: {
    content: string;
    design: string;
    media: string;
    audio: string;
  };
  fields: {
    language: string;
    allLanguagesHint: string;
    textDirection: string;
    fillSample: string;
    kicker: string;
    headline: string;
    recipientName: string;
    message: string;
    eventDate: string;
    eventLocation: string;
    footerNote: string;
    offerBadge: string;
    symbolLabel: string;
    highlightsTitle: string;
    menuItems: string;
    addMenuItem: string;
    itemName: string;
    itemPrice: string;
    itemNote: string;
    theme: string;
    recommendedThemes: string;
    allThemes: string;
    designStyle: string;
    themeChangesDesign: string;
    customColors: string;
    bgColor: string;
    accentColor: string;
    fontStyle: string;
    sticker: string;
    frameStyle: string;
    aspectRatio: string;
    uploadPhotos: string;
    uploadHint: string;
    slideshowInterval: string;
    slideshowEffect: string;
    musicSource: string;
    musicNone: string;
    musicBuiltin: string;
    musicYoutube: string;
    builtinTrack: string;
    youtubeUrl: string;
    muteFireworksWithMusic: string;
    continuousBursts: string;
    motionGraphic: string;
    addBirthdayPhoto: string;
    offerSystemTitle: string;
    offerSummaryLabel: string;
    offerCodeLabel: string;
    applyDiscountBtn: string;
    clearOfferBtn: string;
    originalPricePlaceholder: string;
    itemOfferPlaceholder: string;
    motionAdvancedTitle: string;
    motionSpeedLabel: string;
    motionIntensityLabel: string;
    motionHeadlineAnimLabel: string;
    motionTickerLabel: string;
    customTickerLabel: string;
    customTickerPlaceholder: string;
    motionParticlesToggle: string;
    motionEdgeGlowToggle: string;
    motionTickerStyleLabel: string;
    motionPhotoAnimLabel: string;
    motionBgEffectLabel: string;
  };
  actions: {
    exportPng: string;
    exportJpg: string;
    exporting: string;
    launchFireworks: string;
    launchConfetti: string;
    grandBurst: string;
    autoRockets: string;
    autoConfetti: string;
    playMusic: string;
    pauseMusic: string;
    addToPlaylist: string;
    startPlaylistTv: string;
    exitTvMode: string;
    fullscreen: string;
    exitFullscreen: string;
    autoFitDisplay: string;
    keepPosterRatio: string;
    backToStudio: string;
    changeTheme: string;
    matchLayoutFont: string;
    prevTheme: string;
    nextTheme: string;
    shuffleStyle: string;
    shuffleTemplate: string;
    searchTemplatesPlaceholder: string;
    changePurpose: string;
    switchTemplateBtn: string;
    browseAllTemplates: string;
    resumeLastDraft: string;
    backToTemplates: string;
    purposeTitle: string;
    purposeSubtitle: string;
    stepPurpose: string;
    stepTemplate: string;
    stepCustomize: string;
    hideControls: string;
    showControls: string;
    cleanDisplayLock: string;
    pauseSlideshow: string;
    resumeSlideshow: string;
    filterAllStyles: string;
    filterMotionStyle: string;
    filter3dStyle: string;
    filterStaticStyle: string;
  };
  playlist: {
    title: string;
    subtitle: string;
    empty: string;
    durationSec: string;
    addCurrent: string;
    playSequence: string;
    transitionStyle: string;
    transitionSpeed: string;
  };
}

export const UI_LANGUAGE_OPTIONS: Array<{id: Language; label: string}> = [
  {id: 'en', label: 'English'},
  {id: 'bn', label: 'বাংলা'},
  {id: 'hi', label: 'हिन्दी'},
  {id: 'ar', label: 'العربية'},
  {id: 'es', label: 'Español'},
];

export const POSTER_LANGUAGE_OPTIONS: Array<{
  id: PosterLanguage;
  label: string;
  dir: 'ltr' | 'rtl';
}> = [
  {id: 'en', label: 'English', dir: 'ltr'},
  {id: 'bn', label: 'Bengali (বাংলা)', dir: 'ltr'},
  {id: 'hi', label: 'Hindi (हिन्दी)', dir: 'ltr'},
  {id: 'ar', label: 'Arabic (العربية)', dir: 'rtl'},
  {id: 'es', label: 'Spanish (Español)', dir: 'ltr'},
  {id: 'fr', label: 'French (Français)', dir: 'ltr'},
  {id: 'de', label: 'German (Deutsch)', dir: 'ltr'},
  {id: 'ja', label: 'Japanese (日本語)', dir: 'ltr'},
  {id: 'ko', label: 'Korean (한국어)', dir: 'ltr'},
  {id: 'zh', label: 'Chinese (中文)', dir: 'ltr'},
  {id: 'multilingual', label: 'Any / Multilingual Unicode', dir: 'ltr'},
];

const EN_DICT: Translations = {
  brandName: 'UtsavScreen',
  navTemplates: 'Templates',
  navStudio: 'Design Studio',
  navPlaylist: 'Signage Playlist',
  launchTvBtn: 'Fullscreen Display',
  heroEyebrow: 'Digital Poster & Banner Studio',
  heroTitle: 'Create Print-Grade Posters & Smart Banners for Every Occasion',
  heroSubtitle:
    'Design election posters, Employee of the Month awards, sports banners, wedding invites, hiring notices, birthday portraits, and store menus in any language. Export HD PNG/JPG or run continuous fireworks & confetti in fullscreen.',
  categories: {
    all: 'All Templates',
    election: 'Election & Campaign',
    employee_month: 'Employee of the Month',
    birthday: 'Birthday',
    anniversary: 'Anniversary',
    wedding_invite: 'Wedding & Invite',
    festival: 'Festival / Eid / Puja',
    sports_event: 'Sports & Match Day',
    graduation: 'Graduation',
    hiring_admission: 'Hiring & Admission',
    welcome: 'Welcome Screen',
    offer_menu: 'Shop Offers & Menu',
    company_ad: 'Company Ads',
    banner_notice: 'Banners & Notices',
    quote_motivation: 'Quotes & Awareness',
    live_schedule: 'Live Stream & Agenda',
    clinic_wellness: 'Clinic, Salon & Spa',
    gym_fitness: 'Gym & Coaching',
    real_estate: 'Property & Opening',
  },
  studioTabs: {
    content: 'Copy & Photo',
    design: 'Theme, Size & Frame',
    media: 'Slideshow Gallery',
    audio: 'Music & Burst FX',
  },
  fields: {
    language: 'Poster Language / Script',
    allLanguagesHint: 'Type or paste text in any language (English, বাংলা, हिन्दी, العربية, etc.)',
    textDirection: 'Text Direction',
    fillSample: 'Load Sample Text',
    kicker: 'Top Eyebrow / Campaign Line',
    headline: 'Primary Headline / Appeal',
    recipientName: 'Name / Honoree / Brand',
    message: 'Greeting / Bio / Description',
    eventDate: 'Date / Month / Timing',
    eventLocation: 'Venue / Department / Area',
    footerNote: 'Footer Appeal / Slogan',
    offerBadge: 'Highlight Seal (e.g. MVP / 25% OFF / Vote)',
    symbolLabel: 'Emblem / Symbol / Role Label',
    highlightsTitle: 'List Section Title (Achievements / Menu)',
    menuItems: 'Highlights / Pledges / Menu Items',
    addMenuItem: 'Add Row',
    itemName: 'Title / Achievement / Dish',
    itemPrice: 'Value / Tag / Price',
    itemNote: 'Details',
    theme: 'Color Palette & Theme',
    recommendedThemes: 'Curated Themes for This Category',
    allThemes: 'All Studio Themes',
    designStyle: 'Poster Design & Layout Architecture',
    themeChangesDesign: 'Switch full layout design when changing theme',
    customColors: 'Use Custom Colors',
    bgColor: 'Background Color',
    accentColor: 'Accent Color',
    fontStyle: 'Typography Style',
    sticker: 'Symbol / Sticker Emblem',
    frameStyle: 'Photo Frame Style',
    aspectRatio: 'Poster / Banner Format',
    uploadPhotos: 'Upload Poster / Slideshow Photos',
    uploadHint: 'Supports portraits, candidate/employee photos, and multi-photo slideshows',
    slideshowInterval: 'Slide Duration (Seconds)',
    slideshowEffect: 'Transition Style',
    musicSource: 'Background Music',
    musicNone: 'No Music',
    musicBuiltin: 'Built-in Ambient Music',
    musicYoutube: 'YouTube Link',
    builtinTrack: 'Select Track',
    youtubeUrl: 'Paste YouTube Video URL',
    muteFireworksWithMusic: 'Mute rocket sound when music is playing',
    continuousBursts: 'Continuous Loop Mode (stays ON until turned off)',
    motionGraphic: 'Motion Graphic Animation',
    addBirthdayPhoto: "Add Birthday Person's Photo",
    offerSystemTitle: 'Shop & Menu Offer System',
    offerSummaryLabel: 'Promo Deal Headline (Optional)',
    offerCodeLabel: 'Promo / Coupon Code',
    applyDiscountBtn: 'Apply % Discount to Prices',
    clearOfferBtn: 'Clear Offer',
    originalPricePlaceholder: 'Old Price (e.g. $20)',
    itemOfferPlaceholder: 'Deal Tag (e.g. 20% OFF)',
    motionAdvancedTitle: 'Advanced Motion Graphics Settings',
    motionSpeedLabel: 'Motion & Ticker Speed',
    motionIntensityLabel: 'Visual Intensity',
    motionHeadlineAnimLabel: 'Headline Text Animation',
    motionTickerLabel: 'Scrolling Bottom Ticker',
    customTickerLabel: 'Custom Scrolling Ticker Text',
    customTickerPlaceholder: 'Leave empty to use poster headline & offer details...',
    motionParticlesToggle: 'Floating Sparkles & Bokeh',
    motionEdgeGlowToggle: 'Kinetic Edge Light & Scanbar',
    motionTickerStyleLabel: 'Ticker Display Mode',
    motionPhotoAnimLabel: 'Portrait Photo Animation',
    motionBgEffectLabel: 'Background Ambient Motion',
  },
  actions: {
    exportPng: 'Export HD PNG',
    exportJpg: 'Export HD JPG',
    exporting: 'Exporting...',
    launchFireworks: 'Rocket Burst',
    launchConfetti: 'Confetti Burst',
    grandBurst: 'Grand Burst',
    autoRockets: 'Auto Rockets',
    autoConfetti: 'Auto Confetti',
    playMusic: 'Play Music',
    pauseMusic: 'Pause Music',
    addToPlaylist: 'Add to Playlist',
    startPlaylistTv: 'Play Signage Display',
    exitTvMode: 'Back to Studio',
    fullscreen: 'Fullscreen',
    exitFullscreen: 'Exit Fullscreen',
    autoFitDisplay: 'Auto-Fit Screen',
    keepPosterRatio: 'Keep Poster Ratio',
    backToStudio: 'Back to Studio',
    changeTheme: 'Change Theme',
    matchLayoutFont: 'Match Design & Font',
    prevTheme: 'Prev Theme',
    nextTheme: 'Next Theme',
    shuffleStyle: 'Shuffle Look',
    shuffleTemplate: 'Shuffle Template',
    searchTemplatesPlaceholder: 'Search templates (e.g. birthday, menu, clinic, gym, ad)...',
    changePurpose: 'Change Use Case',
    switchTemplateBtn: 'Switch Template',
    browseAllTemplates: 'Browse All Templates',
    resumeLastDraft: 'Resume Last Design',
    backToTemplates: 'All Templates',
    purposeTitle: 'What are you designing for today?',
    purposeSubtitle: 'Select how you will use this digital screen or banner. Next, pick a designer preset—you can change templates, themes, offers, and animations anytime.',
    stepPurpose: '1. Choose Purpose',
    stepTemplate: '2. Pick Template',
    stepCustomize: '3. Edit & Display',
    hideControls: 'Clean Display (H)',
    showControls: 'Controls',
    cleanDisplayLock: 'Clean Screen',
    pauseSlideshow: 'Pause Playlist',
    resumeSlideshow: 'Resume Playlist',
    filterAllStyles: 'All Styles',
    filterMotionStyle: 'Motion Graphic',
    filter3dStyle: '3D Showcase',
    filterStaticStyle: 'Static Print',
  },
  playlist: {
    title: 'Digital Signage & Banner Playlist',
    subtitle: 'Queue multiple posters and banners to auto-rotate seamlessly with smooth transitions on any display or Smart TV.',
    empty: 'No posters in your playlist yet. Add your current design to start.',
    durationSec: 'Duration (sec)',
    addCurrent: 'Add Current Design',
    playSequence: 'Launch Playlist Display',
    transitionStyle: 'Slide Transition',
    transitionSpeed: 'Transition Pace',
  },
};

const BN_DICT: Translations = {
  brandName: 'উৎসবস্ক্রিন',
  navTemplates: 'টেমপ্লেট',
  navStudio: 'ডিজাইন স্টুডিও',
  navPlaylist: 'প্লেলিস্ট',
  launchTvBtn: 'ফুলস্ক্রিন ডিসপ্লে',
  heroEyebrow: 'ডিজিটাল পোস্টার ও ব্যানার স্টুডিও',
  heroTitle: 'যেকোনো অনুষ্ঠান, পুরস্কার ও প্রচারণার জন্য প্রিন্ট-মানের পোস্টার ও ব্যানার তৈরি করুন',
  heroSubtitle:
    'নির্বাচন, এমপ্লয়ি অব দ্য মান্থ, খেলাধুলা, বিয়ের দাওয়াত, নিয়োগ ও ভর্তি বিজ্ঞপ্তি, জন্মদিন এবং দোকানের মেনু যেকোনো ভাষায় তৈরি করুন। রকেট ও কনফেটি অটো-লুপ চালান এবং HD PNG/JPG ডাউনলোড করুন।',
  categories: {
    all: 'সব টেমপ্লেট',
    election: 'নির্বাচন ও প্রচারণা',
    employee_month: 'এমপ্লয়ি অব দ্য মান্থ',
    birthday: 'জন্মদিন',
    anniversary: 'বিবাহবার্ষিকী',
    wedding_invite: 'বিয়ে ও আমন্ত্রণপত্র',
    festival: 'উৎসব / ঈদ / পূজা',
    sports_event: 'খেলাধুলা ও টুর্নামেন্ট',
    graduation: 'গ্র্যাজুয়েশন',
    hiring_admission: 'নিয়োগ ও ভর্তি বিজ্ঞপ্তি',
    welcome: 'ওয়েলকাম স্ক্রিন',
    offer_menu: 'অফার ও মেনু',
    company_ad: 'কোম্পানির বিজ্ঞাপন',
    banner_notice: 'ব্যানার ও বিজ্ঞপ্তি',
    quote_motivation: 'অনুপ্রেরণা ও সচেতনতা',
    live_schedule: 'লাইভ স্ট্রিম ও সময়সূচি',
    clinic_wellness: 'ক্লিনিক, স্যালন ও স্পা',
    gym_fitness: 'জিম, ফিটনেস ও কোচিং',
    real_estate: 'প্রোপার্টি ও গ্র্যান্ড ওপেনিং',
  },
  studioTabs: {
    content: 'লেখা ও ছবি',
    design: 'থিম, সাইজ ও ফ্রেম',
    media: 'স্লাইডশো গ্যালারি',
    audio: 'মিউজিক ও বার্স্ট',
  },
  fields: {
    language: 'পোস্টারের ভাষা / স্ক্রিপ্ট',
    allLanguagesHint: 'বাংলা, ইংরেজি, হিন্দি, আরবি সহ যেকোনো ভাষায় লিখতে পারবেন',
    textDirection: 'লেখার দিক',
    fillSample: 'নমুনা লেখা বসান',
    kicker: 'উপরের স্লোগান / শিরোনাম',
    headline: 'মূল শিরোনাম / আহ্বান',
    recipientName: 'নাম / সম্মানিত ব্যক্তি / প্রতিষ্ঠান',
    message: 'বার্তা / কৃতিত্ব / বিবরণ',
    eventDate: 'তারিখ / মাস / সময়',
    eventLocation: 'স্থান / বিভাগ / ঠিকানা',
    footerNote: 'নিচের বার্তা / স্লোগান',
    offerBadge: 'হাইলাইট সিল (যেমন MVP / ২৫% ছাড় / ভোট দিন)',
    symbolLabel: 'প্রতীক / পদবি / ব্যাজ নাম',
    highlightsTitle: 'তালিকার শিরোনাম (কৃতিত্ব / ইশতেহার / মেনু)',
    menuItems: 'কৃতিত্ব / অঙ্গীকার / মেনু তালিকা',
    addMenuItem: 'আইটেম যোগ করুন',
    itemName: 'শিরোনাম / অর্জন / ডিশ',
    itemPrice: 'মূল্য / ট্যাগ',
    itemNote: 'সংক্ষিপ্ত বিবরণ',
    theme: 'থিম ও কালার প্যালেট',
    recommendedThemes: 'এই ক্যাটাগরির সেরা থিমসমূহ',
    allThemes: 'সব স্টুডিও থিম',
    designStyle: 'পোস্টারের মূল ডিজাইন ও লেআউট স্টাইল',
    themeChangesDesign: 'থিম বদলালে পুরো ডিজাইন ও লেআউট পরিবর্তন হবে',
    customColors: 'নিজস্ব রঙ ব্যবহার করুন',
    bgColor: 'ব্যাকগ্রাউন্ড রঙ',
    accentColor: 'অ্যাক্সেন্ট রঙ',
    fontStyle: 'ফন্ট স্টাইল',
    sticker: 'প্রতীক / স্টিকার',
    frameStyle: 'ফটো ফ্রেম স্টাইল',
    aspectRatio: 'পোস্টার / ব্যানার সাইজ',
    uploadPhotos: 'ছবি / পোর্ট্রেট আপলোড করুন',
    uploadHint: 'জন্মদিন, এমপ্লয়ি, প্রার্থী ও স্লাইডশোর জন্য একাধিক ছবি যোগ করুন',
    slideshowInterval: 'স্লাইড পরিবর্তনের সময় (সেকেন্ড)',
    slideshowEffect: 'ট্রানজিশন স্টাইল',
    musicSource: 'ব্যাকগ্রাউন্ড মিউজিক',
    musicNone: 'মিউজিক বন্ধ',
    musicBuiltin: 'বিল্ট-ইন মিউজিক',
    musicYoutube: 'YouTube লিংক',
    builtinTrack: 'মিউজিক ট্র্যাক',
    youtubeUrl: 'YouTube ভিডিও লিংক দিন',
    muteFireworksWithMusic: 'গান চললে রকেট পটকার শব্দ মিউট রাখুন',
    continuousBursts: 'কন্টিনিউয়াস লুপ মোড (বন্ধ না করা পর্যন্ত চলতে থাকবে)',
    motionGraphic: 'মোশন গ্রাফিক্স অ্যানিমেশন',
    addBirthdayPhoto: 'যার জন্মদিন তার ছবি যোগ করুন',
    offerSystemTitle: 'মেনু ও শপ অফার / ডিসকাউন্ট সিস্টেম',
    offerSummaryLabel: 'অফার ঘোষণা (ঐচ্ছিক)',
    offerCodeLabel: 'প্রোমো / কুপন কোড',
    applyDiscountBtn: 'সব আইটেমে % ছাড় বসিয়ে দিন',
    clearOfferBtn: 'অফার মুছুন',
    originalPricePlaceholder: 'আগের দাম (যেমন ৳ ৫০০)',
    itemOfferPlaceholder: 'অফার ট্যাগ (যেমন ২০% ছাড়)',
    motionAdvancedTitle: 'মোশন গ্রাফিক্স অ্যাডভান্সড অপশন',
    motionSpeedLabel: 'অ্যানিমেশন ও শিরোনাম গতি',
    motionIntensityLabel: 'আলোর তীব্রতা (Intensity)',
    motionHeadlineAnimLabel: 'মূল শিরোনাম অ্যানিমেশন',
    motionTickerLabel: 'নিচের স্ক্রলিং টিকার বার',
    customTickerLabel: 'কাস্টম স্ক্রলিং শিরোনাম টেক্সট',
    customTickerPlaceholder: 'খালি রাখলে পোস্টারের শিরোনাম ও অফার দেখাবে...',
    motionParticlesToggle: 'ভাসমান তারকা ও বোকেহ আলো',
    motionEdgeGlowToggle: 'কাইনেটিক বর্ডার ও LED লাইটবার',
    motionTickerStyleLabel: 'শিরোনাম টিকার প্রদর্শন মোড',
    motionPhotoAnimLabel: 'ছবি / পোর্ট্রেট অ্যানিমেশন',
    motionBgEffectLabel: 'ব্যাকগ্রাউন্ড অ্যানিমেশন',
  },
  actions: {
    exportPng: 'HD PNG ডাউনলোড',
    exportJpg: 'HD JPG ডাউনলোড',
    exporting: 'তৈরি হচ্ছে...',
    launchFireworks: 'রকেট বার্স্ট',
    launchConfetti: 'কনফেটি বার্স্ট',
    grandBurst: 'গ্র্যান্ড বার্স্ট',
    autoRockets: 'অটো রকেট',
    autoConfetti: 'অটো কনফেটি',
    playMusic: 'মিউজিক চালান',
    pauseMusic: 'মিউজিক থামান',
    addToPlaylist: 'প্লেলিস্টে যোগ করুন',
    startPlaylistTv: 'প্লেলিস্ট ডিসপ্লে চালান',
    exitTvMode: 'স্টুডিওতে ফিরুন',
    fullscreen: 'ফুলস্ক্রিন',
    exitFullscreen: 'ফুলস্ক্রিন বন্ধ',
    autoFitDisplay: 'অটো-ফিট স্ক্রিন',
    keepPosterRatio: 'মূল অনুপাত রাখুন',
    backToStudio: 'স্টুডিওতে ফিরুন',
    changeTheme: 'থিম পরিবর্তন',
    matchLayoutFont: 'ডিজাইন ও ফন্টসহ বদলান',
    prevTheme: 'আগের থিম',
    nextTheme: 'পরের থিম',
    shuffleStyle: 'ডিজাইন শাফেল',
    shuffleTemplate: 'র‍্যান্ডম টেমপ্লেট',
    searchTemplatesPlaceholder: 'টেমপ্লেট খুঁজুন (যেমন: জন্মদিন, মেনু, ক্লিনিক, জিম, শপ)...',
    changePurpose: 'কাজের ধরন বদলান',
    switchTemplateBtn: 'টেমপ্লেট বদলান',
    browseAllTemplates: 'সব টেমপ্লেট দেখুন',
    resumeLastDraft: 'আগের ডিজাইন চালু করুন',
    backToTemplates: 'সব টেমপ্লেট',
    purposeTitle: 'আজ আপনি কী কাজের জন্য ডিজাইন করবেন?',
    purposeSubtitle: 'প্রথমে আপনার কাজের ধরন বেছে নিন, এরপর পছন্দের টেমপ্লেট ওপেন করুন—ওপেন করার পরও যেকোনো সময় টেমপ্লেট, থিম, অফার ও মোশন পরিবর্তন করতে পারবেন।',
    stepPurpose: '১. কাজের ধরন',
    stepTemplate: '২. টেমপ্লেট বাছাই',
    stepCustomize: '৩. এডিট ও ডিসপ্লে',
    hideControls: 'ক্লিন স্ক্রিন (H)',
    showControls: 'কন্ট্রোল',
    cleanDisplayLock: 'ক্লিন ডিসপ্লে',
    pauseSlideshow: 'বিরতি',
    resumeSlideshow: 'চালু করুন',
    filterAllStyles: 'সব ধরন',
    filterMotionStyle: 'মোশন গ্রাফিক',
    filter3dStyle: 'থ্রিডি (3D)',
    filterStaticStyle: 'স্ট্যাটিক প্রিন্ট',
  },
  playlist: {
    title: 'ডিজিটাল সাইনেজ ও ব্যানার প্লেলিস্ট',
    subtitle: 'একাধিক পোস্টার ও ব্যানার সুন্দর ট্রানজিশনসহ স্বয়ংক্রিয়ভাবে একটার পর আরেকটা চালান।',
    empty: 'এখনো কোনো পোস্টার প্লেলিস্টে যোগ করা হয়নি। বর্তমান ডিজাইনটি যোগ করুন।',
    durationSec: 'সময় (সেকেন্ড)',
    addCurrent: 'বর্তমান ডিজাইন যোগ করুন',
    playSequence: 'প্লেলিস্ট ডিসপ্লে চালান',
    transitionStyle: 'ট্রানজিশন স্টাইল',
    transitionSpeed: 'ট্রানজিশন গতি',
  },
};

export const DICTIONARY: Record<Language, Translations> = {
  en: EN_DICT,
  bn: BN_DICT,
  hi: {
    ...EN_DICT,
    navTemplates: 'टेम्पलेट्स',
    navStudio: 'डिज़ाइन स्टूडियो',
    navPlaylist: 'प्लेलिस्ट',
    launchTvBtn: 'फुलस्क्रीन डिस्प्ले',
    categories: {
      ...EN_DICT.categories,
      all: 'सभी टेम्पलेट्स',
      election: 'चुनाव व प्रचार',
      employee_month: 'एम्प्लॉई ऑफ द मंथ',
      birthday: 'जन्मदिन',
      anniversary: 'सालगिरह',
      wedding_invite: 'शादी और निमंत्रण',
      festival: 'त्योहार / ईद / पूजा',
      sports_event: 'खेल और टूर्नामेंट',
      graduation: 'ग्रेजुएशन',
      hiring_admission: 'भर्ती और प्रवेश',
      welcome: 'वेलकम स्क्रीन',
      offer_menu: 'ऑफ़र और मेनू',
      company_ad: 'कंपनी विज्ञापन',
      banner_notice: 'बैनर और सूचना',
      quote_motivation: 'प्रेरणा और उद्धरण',
      live_schedule: 'लाइव स्ट्रीम और शेड्यूल',
      clinic_wellness: 'क्लिनिक, सैलून और स्पा',
      gym_fitness: 'जिम और कोचिंग',
      real_estate: 'प्रॉपर्टी और ओपनिंग',
    },
    actions: {
      ...EN_DICT.actions,
      exportPng: 'HD PNG डाउनलोड',
      exportJpg: 'HD JPG डाउनलोड',
      launchFireworks: 'रॉकेट बर्स्ट',
      launchConfetti: 'कन्फ़ेटी बर्स्ट',
      autoRockets: 'ऑटो रॉकेट',
      autoConfetti: 'ऑटो कन्फ़ेटी',
      fullscreen: 'फुलस्क्रीन',
    },
  },
  ar: {
    ...EN_DICT,
    navTemplates: 'القوالب',
    navStudio: 'الاستوديو',
    navPlaylist: 'قائمة العرض',
    launchTvBtn: 'عرض ملء الشاشة',
    categories: {
      ...EN_DICT.categories,
      all: 'جميع القوالب',
      election: 'حملات وانتخابات',
      employee_month: 'موظف الشهر',
      birthday: 'عيد ميلاد',
      anniversary: 'ذكرى سنوية',
      wedding_invite: 'زفاف ودعوات',
      festival: 'أعياد ومناسبات',
      sports_event: 'رياضة وبطولات',
      graduation: 'تخرج',
      hiring_admission: 'توظيف وقبول',
      welcome: 'شاشة ترحيب',
      offer_menu: 'عروض وقائمة طعام',
      company_ad: 'إعلانات الشركات',
      banner_notice: 'لافتات وإعلانات',
      quote_motivation: 'اقتباسات وتحفيز',
      live_schedule: 'البث المباشر والجدول',
      clinic_wellness: 'العيادات والصالون',
      gym_fitness: 'النادي الرياضي والتدريب',
      real_estate: 'العقارات والافتتاح',
    },
    actions: {
      ...EN_DICT.actions,
      exportPng: 'تحميل HD PNG',
      exportJpg: 'تحميل HD JPG',
      launchFireworks: 'انطلاق الصواريخ',
      launchConfetti: 'قصاصات احتفال',
      autoRockets: 'صواريخ تلقائية',
      autoConfetti: 'قصاصات تلقائية',
      fullscreen: 'ملء الشاشة',
    },
  },
  es: {
    ...EN_DICT,
    navTemplates: 'Plantillas',
    navStudio: 'Estudio',
    navPlaylist: 'Lista',
    launchTvBtn: 'Pantalla Completa',
    categories: {
      ...EN_DICT.categories,
      all: 'Todas',
      election: 'Elecciones y Campaña',
      employee_month: 'Empleado del Mes',
      birthday: 'Cumpleaños',
      anniversary: 'Aniversario',
      wedding_invite: 'Bodas e Invitaciones',
      festival: 'Festivales',
      sports_event: 'Deportes y Torneos',
      graduation: 'Graduación',
      hiring_admission: 'Empleo y Admisiones',
      welcome: 'Bienvenida',
      offer_menu: 'Ofertas y Menú',
      company_ad: 'Anuncios de Empresa',
      banner_notice: 'Banners y Avisos',
      quote_motivation: 'Frases y Motivación',
      live_schedule: 'Stream y Agenda',
      clinic_wellness: 'Clínica, Salón y Spa',
      gym_fitness: 'Gimnasio y Clases',
      real_estate: 'Inmobiliaria y Apertura',
    },
    actions: {
      ...EN_DICT.actions,
      exportPng: 'Exportar PNG HD',
      exportJpg: 'Exportar JPG HD',
      launchFireworks: 'Cohetes',
      launchConfetti: 'Confeti',
      autoRockets: 'Auto Cohetes',
      autoConfetti: 'Auto Confeti',
      fullscreen: 'Pantalla Completa',
    },
  },
};
