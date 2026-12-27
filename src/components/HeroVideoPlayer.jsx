import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function HeroVideoPlayer({ src, poster }) {
  const videoRef = useRef(null);
  const isInViewRef = useRef(false);
  const userWantsMutedRef = useRef(false);
  const gateStateRef = useRef('checking');
  const attemptIdRef = useRef(0);

  // 'checking' = testing browser autoplay permission
  // 'locked'   = browser blocked unmuted autoplay; show clean entry screen
  // 'open'     = inside portfolio (sound ON by default)
  const [gateState, setGateState] = useState('checking');
  const [isMuted, setIsMuted] = useState(false);

  const setGate = useCallback((next) => {
    gateStateRef.current = next;
    setGateState(next);
  }, []);

  // Lock background scroll only while the entry screen is visible
  useEffect(() => {
    if (gateState === 'open') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [gateState]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    let hasSeenVisibility = false;

    const silenceAndPause = () => {
      attemptIdRef.current += 1;
      video.muted = true;
      video.pause();
    };

    const tryPlayUnmuted = async () => {
      if (cancelled || document.hidden || !isInViewRef.current) return;

      const id = ++attemptIdRef.current;
      video.volume = 1;

      if (userWantsMutedRef.current) {
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
        } catch {
          // ignored
        }
        return;
      }

      video.muted = false;
      try {
        await video.play();
        if (cancelled || id !== attemptIdRef.current) return;
        setIsMuted(false);
        if (gateStateRef.current !== 'open') {
          setGate('open');
        }
      } catch (err) {
        if (cancelled || id !== attemptIdRef.current) return;
        if (err?.name === 'NotAllowedError') {
          // Browser blocked unmuted autoplay on this device — hold on entry screen
          // so one click starts the video from 0:00 with voice guaranteed ON.
          video.pause();
          video.currentTime = 0;
          if (gateStateRef.current !== 'open') {
            setGate('locked');
          } else {
            // Safety fallback if already inside portfolio
            video.muted = true;
            setIsMuted(true);
            try {
              await video.play();
            } catch {
              // ignored
            }
          }
        } else if (err?.name !== 'AbortError' && gateStateRef.current === 'checking') {
          // Never trap the user on the checking state if media fails to load
          setGate('open');
        }
      }
    };

    // Fallback so slow connections never stall on 'checking' without showing the button
    const checkTimeout = window.setTimeout(() => {
      if (!cancelled && gateStateRef.current === 'checking' && !document.hidden) {
        setGate('locked');
      }
    }, 800);

    const handleVolumeChange = () => {
      if (cancelled) return;
      if (gateStateRef.current === 'open') {
        setIsMuted(video.muted);
      }
    };
    video.addEventListener('volumechange', handleVolumeChange);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        if (hasSeenVisibility && visible === isInViewRef.current) return;
        hasSeenVisibility = true;
        isInViewRef.current = visible;

        if (visible) {
          if (gateStateRef.current !== 'locked') {
            tryPlayUnmuted();
          }
        } else {
          // If the page loaded already scrolled past Hero, don't trap the user behind the overlay
          if (gateStateRef.current === 'checking') {
            setGate('open');
          }
          silenceAndPause();
        }
      },
      { threshold: [0, 0.35, 0.6] }
    );
    observer.observe(video);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        silenceAndPause();
      } else if (isInViewRef.current && gateStateRef.current !== 'locked') {
        tryPlayUnmuted();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      attemptIdRef.current += 1;
      window.clearTimeout(checkTimeout);
      observer.disconnect();
      video.removeEventListener('volumechange', handleVolumeChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      silenceAndPause();
    };
  }, [src, setGate]);

  // Guaranteed unmuted playback on every browser/OS inside the trusted user gesture
  const handleEnterWithSound = useCallback(() => {
    const video = videoRef.current;
    userWantsMutedRef.current = false;
    setIsMuted(false);
    setGate('open');

    if (video) {
      attemptIdRef.current += 1;
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Fallback only if browser still refuses playback
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => {});
        });
      }
    }
  }, [setGate]);

  const handleEnterMuted = useCallback(() => {
    const video = videoRef.current;
    userWantsMutedRef.current = true;
    setIsMuted(true);
    setGate('open');

    if (video) {
      attemptIdRef.current += 1;
      video.currentTime = 0;
      video.muted = true;
      video.play().catch(() => {});
    }
  }, [setGate]);

  // Allow Enter / Space to enter with sound from the entry screen
  useEffect(() => {
    if (gateState !== 'locked') return;
    const onKeyDown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleEnterWithSound();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gateState, handleEnterWithSound]);

  const toggleSound = async (event) => {
    event?.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.muted) {
      attemptIdRef.current += 1;
      userWantsMutedRef.current = false;
      video.muted = false;
      video.volume = 1;
      setIsMuted(false);
      try {
        await video.play();
      } catch {
        video.muted = true;
        setIsMuted(true);
      }
    } else {
      userWantsMutedRef.current = true;
      video.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full flex justify-center lg:justify-start select-none"
      >
        {/* Centered balanced 16:9 video on mobile; extends cleanly RIGHT on desktop without overlapping text/icons */}
        <div className="relative w-full max-w-[540px] mx-auto lg:max-w-none lg:mx-0 lg:w-[110%] xl:w-[114%] lg:-mr-[10%] xl:-mr-[14%] aspect-video hero-video-merge overflow-hidden shrink-0 rounded-2xl lg:rounded-none">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay
            loop
            playsInline
            preload="auto"
            onClick={toggleSound}
            aria-label="Animated hero video of Bharat Sharma"
            className="w-full h-full object-cover object-center cursor-pointer block [filter:brightness(1.06)_contrast(1.05)_saturate(1.12)_hue-rotate(-4deg)]"
          />

          {/* Left-edge terracotta feather only on desktop where video meets text column */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-[16%]"
            style={{
              background:
                'linear-gradient(90deg, rgba(181,84,47,0.55) 0%, rgba(181,84,47,0.18) 50%, rgba(181,84,47,0) 100%)',
            }}
          />
        </div>

        {/* Minimal corner toggle so user can manually mute/unmute anytime */}
        {gateState === 'open' && (
          <button
            type="button"
            onClick={toggleSound}
            aria-label={isMuted ? 'Unmute hero video' : 'Mute hero video'}
            title={isMuted ? 'Turn sound on' : 'Mute sound'}
            className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-[#241C18]/45 hover:bg-[#241C18]/70 border border-white/25 backdrop-blur-md text-[#FAF7F2]/90 hover:text-[#FAF7F2] opacity-85 hover:opacity-100 transition-all duration-300"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 shrink-0" />
            )}
          </button>
        )}
      </motion.div>

      {/* Auto-skipping terracotta entry screen — only stays visible when browser blocks autoplay */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {gateState !== 'open' && (
              <motion.div
                key="audio-entry-gate"
                role="dialog"
                aria-modal="true"
                aria-label="Enter portfolio"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center text-[#FAF7F2] overflow-hidden"
                style={{
                  background:
                    'linear-gradient(180deg, #B5542F 0%, #B85732 45%, #BA5A35 100%)',
                }}
              >
                {/* Matching warm radial depth blooms */}
                <div className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#E59268]/24 blur-[110px]" />
                <div className="pointer-events-none absolute bottom-0 right-[12%] h-[360px] w-[360px] rounded-full bg-[#F5B996]/16 blur-[110px]" />

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col items-center max-w-[560px]"
                >
                  <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/12 border border-white/25 backdrop-blur-md shadow-sm mb-6 sm:mb-7 max-w-full">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8F169] opacity-80" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8F169]" />
                    </span>
                    <span className="font-mono text-[9.5px] sm:text-[11px] font-medium tracking-[0.12em] sm:tracking-[0.18em] uppercase text-[#FAF7F2]">
                      {profile.role}
                    </span>
                    <span className="text-white/35">·</span>
                    <span className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.14em] uppercase text-[#FFE5D6]">
                      {profile.shortLocation}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4 gap-y-1">
                    <h1 className="font-serif font-normal text-[50px] sm:text-[80px] leading-[0.94] tracking-[-0.032em] text-[#FAF7F2]">
                      {profile.firstName}
                    </h1>
                    <span className="font-serif italic font-light text-[26px] sm:text-[42px] text-[#FFE3D3]/90 tracking-[-0.02em]">
                      {profile.lastName}
                    </span>
                  </div>

                  <div className="h-[1.5px] w-16 bg-gradient-to-r from-transparent via-[#FFE3D3] to-transparent my-7" />

                  <div className="min-h-[96px] flex flex-col items-center justify-start">
                    {gateState === 'locked' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col items-center gap-4"
                      >
                        <button
                          type="button"
                          onClick={handleEnterWithSound}
                          autoFocus
                          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF7F2] hover:bg-[#FFE8DA] text-[#9E4121] font-mono text-[11px] font-bold tracking-[0.16em] uppercase shadow-[0_14px_34px_-10px_rgba(70,22,8,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all group"
                        >
                          <Volume2 className="w-4 h-4 shrink-0" />
                          <span>Enter Portfolio</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </button>

                        <button
                          type="button"
                          onClick={handleEnterMuted}
                          className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#FAF7F2]/60 hover:text-[#FAF7F2]/95 transition-colors"
                        >
                          Continue without sound
                        </button>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
