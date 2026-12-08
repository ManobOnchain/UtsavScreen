import {ArrowDown, ArrowUp, Play, Plus, Sparkles, Trash2, Tv} from 'lucide-react';
import {PLAYLIST_TRANSITIONS, THEMES} from '../data/presets';
import {DICTIONARY} from '../i18n';
import type {
  Language,
  PlaylistSlide,
  PlaylistTransitionId,
  PlaylistTransitionSpeed,
  PosterConfig,
} from '../types';

interface PlaylistPanelProps {
  uiLang: Language;
  playlist: PlaylistSlide[];
  transitionStyle: PlaylistTransitionId;
  transitionSpeed: PlaylistTransitionSpeed;
  onChangeTransitionStyle: (style: PlaylistTransitionId) => void;
  onChangeTransitionSpeed: (speed: PlaylistTransitionSpeed) => void;
  onAddCurrent: () => void;
  onUpdatePlaylist: (next: PlaylistSlide[]) => void;
  onLoadSlide: (config: PosterConfig) => void;
  onRunPlaylistTv: () => void;
}

export function PlaylistPanel({
  uiLang,
  playlist,
  transitionStyle,
  transitionSpeed,
  onChangeTransitionStyle,
  onChangeTransitionSpeed,
  onAddCurrent,
  onUpdatePlaylist,
  onLoadSlide,
  onRunPlaylistTv,
}: PlaylistPanelProps) {
  const t = DICTIONARY[uiLang] || DICTIONARY.en;

  const moveSlide = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= playlist.length) return;
    const copy = [...playlist];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    onUpdatePlaylist(copy);
  };

  return (
    <section
      id="playlist"
      className="rounded-3xl border border-stone-200/90 bg-white p-5 sm:p-7 space-y-5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/80 pb-4">
        <div>
          <h2 className="font-display-en text-xl font-bold tracking-tight text-stone-950">
            {t.playlist.title}
          </h2>
          <p className="mt-1 text-sm text-stone-600">{t.playlist.subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onAddCurrent}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-stone-900 hover:bg-stone-100 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Plus className="h-4 w-4" />
            {t.playlist.addCurrent}
          </button>
          <button
            type="button"
            disabled={playlist.filter((s) => s.enabled).length === 0}
            onClick={onRunPlaylistTv}
            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-950 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-40 whitespace-nowrap cursor-pointer transition-colors shadow-sm"
          >
            <Tv className="h-4 w-4 text-amber-400" />
            {t.playlist.playSequence}
          </button>
        </div>
      </div>

      {/* Smooth Playlist Transition & Pace Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 rounded-xl border border-stone-200 bg-stone-50 p-3.5">
        <div className="md:col-span-7">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-stone-800 mb-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            <span>{t.playlist.transitionStyle}</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PLAYLIST_TRANSITIONS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => onChangeTransitionStyle(tr.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  transitionStyle === tr.id
                    ? 'border-stone-900 bg-stone-900 text-white'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                }`}
              >
                {uiLang === 'bn' ? tr.nameBn : tr.nameEn}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-5">
          <label className="block text-xs font-semibold text-stone-800 mb-1.5">
            {t.playlist.transitionSpeed}
          </label>
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-stone-200/70 p-1">
            {(
              [
                {id: 'fast', labelEn: 'Crisp (0.6s)', labelBn: 'দ্রুত (০.৬s)'},
                {id: 'gentle', labelEn: 'Gentle (1.2s)', labelBn: 'মসৃণ (১.২s)'},
                {id: 'slow', labelEn: 'Cinema (2.0s)', labelBn: 'ধীর (২.০s)'},
              ] as Array<{id: PlaylistTransitionSpeed; labelEn: string; labelBn: string}>
            ).map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => onChangeTransitionSpeed(sp.id)}
                className={`rounded-md py-1.5 px-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  transitionSpeed === sp.id
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {uiLang === 'bn' ? sp.labelBn : sp.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {playlist.length === 0 ? (
        <div className="py-10 text-center space-y-3">
          <p className="text-sm text-stone-500">{t.playlist.empty}</p>
          <button
            type="button"
            onClick={onAddCurrent}
            className="inline-flex items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {t.playlist.addCurrent}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-stone-200">
          {playlist.map((slide, idx) => {
            const theme = THEMES[slide.config.themeId] || THEMES.midnight_velvet;
            return (
              <div
                key={slide.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 px-2 -mx-2 rounded-xl hover:bg-stone-50/80 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="checkbox"
                    checked={slide.enabled}
                    onChange={(e) => {
                      const next = [...playlist];
                      next[idx] = {...slide, enabled: e.target.checked};
                      onUpdatePlaylist(next);
                    }}
                    className="h-4 w-4 accent-stone-900 shrink-0"
                  />
                  <span
                    className="h-9 w-12 rounded-lg border border-black/10 shrink-0 flex items-center justify-center text-[10px] font-mono-tabular font-bold"
                    style={{backgroundColor: theme.bg, color: theme.accent}}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onLoadSlide(slide.config)}
                      className="text-sm font-semibold text-stone-900 hover:underline break-words leading-snug block text-start cursor-pointer"
                    >
                      {slide.title || slide.config.headline}
                    </button>
                    <p className="text-xs text-stone-500 break-words leading-snug">
                      {slide.config.recipientName || slide.config.kicker} · {slide.config.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label className="flex items-center gap-1.5 text-xs text-stone-600">
                    <span>{t.playlist.durationSec}:</span>
                    <input
                      type="number"
                      min={3}
                      max={120}
                      value={slide.durationSec}
                      onChange={(e) => {
                        const next = [...playlist];
                        next[idx] = {
                          ...slide,
                          durationSec: Math.max(3, Number(e.target.value) || 10),
                        };
                        onUpdatePlaylist(next);
                      }}
                      className="w-16 rounded-lg border border-stone-200 px-2 py-1 text-xs font-mono-tabular"
                    />
                  </label>

                  <button
                    type="button"
                    aria-label="Move up"
                    onClick={() => moveSlide(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    onClick={() => moveSlide(idx, 1)}
                    disabled={idx === playlist.length - 1}
                    className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100 disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Load in studio"
                    onClick={() => onLoadSlide(slide.config)}
                    className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Remove slide"
                    onClick={() => onUpdatePlaylist(playlist.filter((s) => s.id !== slide.id))}
                    className="rounded-lg border border-stone-200 p-1.5 text-stone-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
