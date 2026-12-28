import {useCallback, useEffect, useRef, useState} from 'react';
import {ExternalLink, Pause, Play} from 'lucide-react';

const YOUTUBE_VIDEO_ID = 'vBy7FaapGRo';
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
const YOUTUBE_API_SRC = 'https://www.youtube.com/iframe_api';
const DEFAULT_VOLUME = 50;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  mute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTPlayerEvent {
  target: YTPlayer;
  data: number;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YTPlayerEvent) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: (event: YTPlayerEvent) => void;
      };
    },
  ) => YTPlayer;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function BackgroundMusic() {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const userPausedRef = useRef(false);
  const isPlayingRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);
  const [hasError, setHasError] = useState(false);

  const attemptPlay = useCallback(() => {
    const player = playerRef.current;
    if (!player || userPausedRef.current) return;

    try {
      player.unMute();
      player.setVolume(DEFAULT_VOLUME);
      player.playVideo();
    } catch {
      setNeedsTap(true);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    let fallbackTimer: number | null = null;

    const initPlayer = () => {
      if (!isMounted || !containerRef.current || !window.YT?.Player || playerRef.current) {
        return;
      }

      const mountEl = document.createElement('div');
      containerRef.current.innerHTML = '';
      containerRef.current.appendChild(mountEl);

      const playerVars: Record<string, string | number> = {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        modestbranding: 1,
        playsinline: 1,
        playlist: YOUTUBE_VIDEO_ID,
        rel: 0,
      };

      if (window.location.origin && window.location.origin.startsWith('http')) {
        playerVars.origin = window.location.origin;
      }

      playerRef.current = new window.YT.Player(mountEl, {
        width: 200,
        height: 200,
        videoId: YOUTUBE_VIDEO_ID,
        playerVars,
        events: {
          onReady: (event) => {
            if (!isMounted) return;
            setIsReady(true);

            const iframe = containerRef.current?.querySelector('iframe');
            if (iframe) {
              iframe.setAttribute('allow', 'autoplay; encrypted-media');
              iframe.setAttribute('title', 'Daniel Caesar - Best Part (feat. H.E.R.)');
              iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            }

            if (!userPausedRef.current) {
              try {
                event.target.unMute();
                event.target.setVolume(DEFAULT_VOLUME);
                event.target.playVideo();
              } catch {
                setNeedsTap(true);
              }
            }

            // If autoplay was blocked by browser policy, prompt a gentle tap
            fallbackTimer = window.setTimeout(() => {
              if (isMounted && !isPlayingRef.current && !userPausedRef.current) {
                setNeedsTap(true);
              }
            }, 900);
          },
          onStateChange: (event) => {
            if (!isMounted) return;
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;

            if (event.data === playingState) {
              isPlayingRef.current = true;
              setIsPlaying(true);
              setNeedsTap(false);
            } else if (event.data === endedState) {
              if (!userPausedRef.current) {
                try {
                  event.target.playVideo();
                } catch {
                  // Ignore replay errors
                }
              }
            } else if (event.data === 2) {
              isPlayingRef.current = false;
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (!isMounted) return;
            setHasError(true);
            setIsPlaying(false);
            isPlayingRef.current = false;
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        initPlayer();
      };

      const existingScript = document.querySelector(`script[src="${YOUTUBE_API_SRC}"]`);
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = YOUTUBE_API_SRC;
        script.async = true;
        script.onerror = () => {
          if (isMounted) setHasError(true);
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      isMounted = false;
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore teardown errors
        }
        playerRef.current = null;
      }
    };
  }, []);

  // Unlock autoplay on the first user interaction anywhere on the page
  useEffect(() => {
    const handleFirstGesture = (event: Event) => {
      if (isPlayingRef.current || userPausedRef.current || hasError) return;

      const target = event.target;
      if (target instanceof Element && target.closest('[data-music-control]')) {
        return;
      }

      attemptPlay();
    };

    window.addEventListener('pointerdown', handleFirstGesture, {passive: true});
    window.addEventListener('touchstart', handleFirstGesture, {passive: true});
    window.addEventListener('click', handleFirstGesture, {passive: true});
    window.addEventListener('keydown', handleFirstGesture, {passive: true});

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [attemptPlay, hasError]);

  const handleToggle = () => {
    const player = playerRef.current;

    if (isPlaying) {
      userPausedRef.current = true;
      isPlayingRef.current = false;
      setIsPlaying(false);
      setNeedsTap(false);
      try {
        player?.pauseVideo();
      } catch {
        // Ignore pause error
      }
      return;
    }

    userPausedRef.current = false;
    setNeedsTap(false);
    if (player && isReady) {
      try {
        player.unMute();
        player.setVolume(DEFAULT_VOLUME);
        player.playVideo();
      } catch {
        setHasError(true);
      }
    }
  };

  return (
    <div className="flex items-center shrink-0" data-music-control>
      {/* Kept tiny & off-screen rather than display:none so mobile browsers allow playback */}
      <div
        ref={containerRef}
        aria-hidden="true"
        className="fixed -left-[9999px] top-0 w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden"
      />

      {hasError ? (
        <a
          href={YOUTUBE_WATCH_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-[13px] font-medium text-[#5A606B] hover:text-[#181A1F] hover:bg-[#EAEBEF] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3263E]"
        >
          <span>Best Part</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying
              ? 'Pause Best Part by Daniel Caesar'
              : 'Play Best Part by Daniel Caesar'
          }
          className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A3263E] ${
            needsTap && !isPlaying
              ? 'bg-[#A3263E] text-white hover:bg-[#8D1F34]'
              : 'text-[#4D525D] hover:text-[#181A1F] hover:bg-[#EAEBEF]'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
          )}
          <span>{needsTap && !isPlaying ? 'Play song' : 'Best Part'}</span>
        </button>
      )}
    </div>
  );
}
