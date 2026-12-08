import {Music, X} from 'lucide-react';
import {extractYoutubeVideoId} from '../utils/audioEngine';

interface YouTubeAudioPlayerProps {
  youtubeUrl: string;
  playing: boolean;
  compact?: boolean;
  onStop?: () => void;
}

export function YouTubeAudioPlayer({
  youtubeUrl,
  playing,
  compact = false,
  onStop,
}: YouTubeAudioPlayerProps) {
  const videoId = extractYoutubeVideoId(youtubeUrl);
  if (!videoId || !playing) return null;

  const embedSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}&controls=1&rel=0&playsinline=1&enablejsapi=1`;

  return (
    <div
      className={`overflow-hidden rounded-xl border border-stone-700/70 bg-stone-950/95 text-white shadow-2xl backdrop-blur-md ${
        compact ? 'w-60' : 'w-full max-w-md'
      }`}
    >
      <div className="flex items-center justify-between gap-2 px-3 py-1.5 text-xs text-stone-200 border-b border-stone-800">
        <div className="flex items-center gap-2 min-w-0">
          <Music className="h-3.5 w-3.5 text-amber-400 shrink-0" />
          <span className="truncate font-medium">YouTube Music Player</span>
        </div>
        {onStop && (
          <button
            type="button"
            aria-label="Stop YouTube music"
            onClick={onStop}
            className="rounded p-0.5 text-stone-400 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      <div className="aspect-video w-full">
        <iframe
          key={videoId}
          title="Background Music Player"
          src={embedSrc}
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  );
}
