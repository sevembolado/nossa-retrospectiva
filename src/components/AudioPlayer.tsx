/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from "react";
import { Heart, Music, Pause, Play, Volume2, VolumeX } from "lucide-react";

interface AudioPlayerProps {
  musicUrl: string;
  musicTitle?: string;
  musicArtist?: string;
  isStarted: boolean;
}

export default function AudioPlayer({ musicUrl, musicTitle, musicArtist, isStarted }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const isSoundCloud = musicUrl.includes("soundcloud.com");

  // Keep a ref to the latest isStarted value so async callbacks can read it correctly
  const isStartedRef = useRef(isStarted);
  useEffect(() => {
    isStartedRef.current = isStarted;
  }, [isStarted]);

  // Keep a reference to SoundCloud widget state and bind events
  useEffect(() => {
    if (isSoundCloud && iframeRef.current) {
      const win = window as any;
      let widget: any = null;

      const initWidget = () => {
        if (win.SC && win.SC.Widget) {
          widget = win.SC.Widget(iframeRef.current);
          if (widget) {
            // Bind status events from the SoundCloud native iframe player
            widget.bind(win.SC.Widget.Events.PLAY, () => {
              setIsPlaying(true);
            });
            widget.bind(win.SC.Widget.Events.PAUSE, () => {
              setIsPlaying(false);
            });
            widget.bind(win.SC.Widget.Events.FINISH, () => {
              setIsPlaying(false);
            });
            widget.bind(win.SC.Widget.Events.READY, () => {
              console.log("SoundCloud Widget API is ready.");
              if (isStartedRef.current) {
                widget.play();
                setIsPlaying(true);
              }
            });

            // Attempt play if started
            if (isStartedRef.current) {
              widget.play();
              setIsPlaying(true);
            }
          }
        } else {
          // Retry in case script is loading
          setTimeout(initWidget, 500);
        }
      };

      initWidget();

      return () => {
        if (widget && win.SC && win.SC.Widget) {
          try {
            widget.unbind(win.SC.Widget.Events.PLAY);
            widget.unbind(win.SC.Widget.Events.PAUSE);
            widget.unbind(win.SC.Widget.Events.FINISH);
            widget.unbind(win.SC.Widget.Events.READY);
          } catch (e) {
            console.warn("SoundCloud unbind failed", e);
          }
        }
      };
    }
  }, [isSoundCloud, musicUrl]);

  // Handle play transitions when isStarted changes to true
  useEffect(() => {
    if (isStarted) {
      if (isSoundCloud && iframeRef.current) {
        const win = window as any;
        if (win.SC && win.SC.Widget) {
          const widget = win.SC.Widget(iframeRef.current);
          if (widget) {
            widget.play();
            setIsPlaying(true);
          }
        }
      } else if (!isSoundCloud && audioRef.current) {
        audioRef.current.volume = isMuted ? 0 : 0.8;
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.warn("Direct HTML Audio play failed:", err);
            setIsPlaying(false);
          });
      }
    }
  }, [isStarted, isSoundCloud]);

  const togglePlay = () => {
    if (isSoundCloud && iframeRef.current) {
      const win = window as any;
      if (win.SC && win.SC.Widget) {
        const widget = win.SC.Widget(iframeRef.current);
        if (widget) {
          if (isPlaying) {
            widget.pause();
          } else {
            widget.play();
          }
        }
      }
    } else if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => console.error("Audio playback error:", err));
      }
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);

    if (isSoundCloud && iframeRef.current) {
      const win = window as any;
      if (win.SC && win.SC.Widget) {
        const widget = win.SC.Widget(iframeRef.current);
        if (widget) {
          widget.setVolume(nextMute ? 0 : 80);
        }
      }
    } else if (audioRef.current) {
      audioRef.current.volume = nextMute ? 0 : 0.8;
    }
  };

  // Generate clean embed player source URL for SoundCloud Widget
  const soundCloudEmbedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(
    musicUrl
  )}&color=%235c0f18&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=false`;

  return (
    <>
      {/* Background hidden iframe or audio container — kept constantly mounted off-screen vertically to avoid DOM recreation and media suspension */}
      <div 
        className="pointer-events-none select-none overflow-hidden" 
        style={{ width: "200px", height: "100px", position: "fixed", bottom: "-200px", left: "0", opacity: 0.01, zIndex: -100 }} 
        aria-hidden="true"
      >
        {isSoundCloud ? (
          <iframe
            id="hidden-soundcloud-iframe"
            ref={iframeRef}
            width="100%"
            height="100%"
            scrolling="no"
            frameBorder="no"
            allow="autoplay"
            src={soundCloudEmbedUrl}
          />
        ) : (
          <audio
            id="hidden-audio-element"
            ref={audioRef}
            src={musicUrl}
            loop
            preload="auto"
          />
        )}
      </div>

      {/* Floating Premium Valentine's Controller Capsule — conditionally rendered purely as a visual UI element, leaving the underlying players safely mounted */}
      {isStarted && (
        <div
          id="floating-music-panel"
          className="fixed bottom-6 right-6 z-40 bg-[#5c0f18]/90 text-white rounded-full pr-5 pl-3 py-2 border border-[#c4a25c]/40 backdrop-blur-md shadow-2xl flex items-center gap-3 transition-all duration-500 hover:scale-[1.03] select-none hover:border-[#c4a25c]/70 hover:bg-[#5c0f18]/95"
        >
          {/* Pulsing Light / Vinyl Disk effect */}
          <div className="relative flex-shrink-0">
            <div
              onClick={togglePlay}
              className={`w-9 h-9 rounded-full bg-[#1a0508] border-2 border-[#c4a25c] flex items-center justify-center cursor-pointer shadow-md transition-transform ${
                isPlaying ? "animate-spin" : ""
              }`}
              style={{ animationDuration: "8s" }}
              title="Clique para pausar/tocar"
            >
              <div className="w-4 h-4 rounded-full bg-[#fdfbf7] flex items-center justify-center">
                <Heart className={`w-2 h-2 text-[#5c0f18] fill-current ${isPlaying ? "animate-pulse" : ""}`} />
              </div>
            </div>
            {isPlaying && (
              <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
              </span>
            )}
          </div>

          {/* Music Title and Artist */}
          <div className="flex flex-col text-left max-w-[120px] sm:max-w-[160px] overflow-hidden whitespace-nowrap">
            <span className="font-serif text-[11px] font-semibold text-[#fdfbf7] tracking-wider truncate">
              {musicTitle || "Trilha Sonora"}
            </span>
            <span className="text-[9px] text-[#e8c39e]/80 font-mono italic truncate">
              {musicArtist || "Love Song"}
            </span>
          </div>

          {/* Controls Block */}
          <div className="flex items-center gap-1.5 border-l border-[#c4a25c]/35 pl-2">
            {/* Play/Pause control */}
            <button
              onClick={togglePlay}
              className="w-6 h-6 rounded-full hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center text-[#e8c39e] hover:text-white"
              title={isPlaying ? "Pausar música" : "Tocar de fundo"}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current ml-0.5 animate-pulse text-amber-300" />
              )}
            </button>

            {/* Mute/Volume control */}
            <button
              onClick={toggleMute}
              className="w-6 h-6 rounded-full hover:bg-white/10 active:scale-95 transition-all flex items-center justify-center text-[#e8c39e] hover:text-[#fdfbf7]"
              title={isMuted ? "Ativar som" : "Desativar som"}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Little bouncing ambient sound waves when active */}
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-3.5 pointer-events-none opacity-80 pl-0.5">
              <span
                className="w-[1.5px] bg-[#e8c39e] rounded-full animate-bounce"
                style={{ height: "40%", animationDelay: "0.1s", animationDuration: "0.5s" }}
              />
              <span
                className="w-[1.5px] bg-[#e8c39e] rounded-full animate-bounce"
                style={{ height: "100%", animationDelay: "0.3s", animationDuration: "0.4s" }}
              />
              <span
                className="w-[1.5px] bg-[#e8c39e] rounded-full animate-bounce"
                style={{ height: "60%", animationDelay: "0.2s", animationDuration: "0.7s" }}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
}
