/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { LoveSettings } from "./types";
import { DEFAULT_LOVE_SETTINGS } from "./mockData";
import FloatingHearts from "./components/FloatingHearts";
import AudioPlayer from "./components/AudioPlayer";
import TimerSection from "./components/TimerSection";
import TimelineSection from "./components/TimelineSection";
import GallerySection from "./components/GallerySection";
import QuotesCarousel from "./components/QuotesCarousel";
import ReasonsSection from "./components/ReasonsSection";

import SurpriseModal from "./components/SurpriseModal";

// New Premium Cinema Components
import SplashScreen from "./components/SplashScreen";
import ChaptersSection from "./components/ChaptersSection";
import NightSkySection from "./components/NightSkySection";
import FutureSection from "./components/FutureSection";
import SealedLetter from "./components/SealedLetter";
import CinematicCredits from "./components/CinematicCredits";

import { Heart, Sparkles, Send, Gift, Star, Volume2 } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";

const STORAGE_KEY = "NossaRetrospectivaAmor_Settings";

export default function App() {
  const [settings, setSettings] = useState<LoveSettings>(DEFAULT_LOVE_SETTINGS);
  const [isSurpriseOpen, setIsSurpriseOpen] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  // Read scroll progress for a luxury custom indicators tracker
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Load from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Force the music settings to be locked to your SoundCloud track
        parsed.musicUrl = DEFAULT_LOVE_SETTINGS.musicUrl;
        parsed.musicTitle = DEFAULT_LOVE_SETTINGS.musicTitle;
        parsed.musicArtist = DEFAULT_LOVE_SETTINGS.musicArtist;

        setSettings(parsed);
      }
    } catch (e) {
      console.error("Local storage read failed:", e);
    }
  }, []);

  const handleStartApp = () => {
    setIsStarted(true);

    // Play SoundCloud widget using the SC global API synchronously
    try {
      const win = window as any;
      const iframe = document.getElementById("hidden-soundcloud-iframe") as HTMLIFrameElement;
      if (iframe && win.SC && win.SC.Widget) {
        const widget = win.SC.Widget(iframe);
        if (widget) {
          widget.play();
        }
      }
    } catch (e) {
      console.warn("Direct widget play failed:", e);
    }

    // Play HTMLAudioElement if present
    try {
      const audio = document.getElementById("hidden-audio-element") as HTMLAudioElement;
      if (audio) {
        audio.volume = 0.8;
         audio.play().catch((err) => console.warn("Direct HTML Audio play failed:", err));
      }
    } catch (e) {
      console.warn("Direct audio play failed:", e);
    }
  };

  // Static custom phrase display
  const finalPhrase = settings.heroPhrase || "";

  const handleSaveSettings = (newSettings: LoveSettings) => {
    setSettings(newSettings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    } catch (e) {
      console.error("Local storage save failed:", e);
    }
  };

  const handleResetSettings = () => {
    if (window.confirm("Você tem certeza que quer redefinir a página para os textos e fotos padrões de fábrica?")) {
      setSettings(DEFAULT_LOVE_SETTINGS);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        console.error("Local storage reset failed:", e);
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#fdfbf7] selection:bg-rose-200 selection:text-[#5c0f18] overflow-hidden text-neutral-800">
      
      {/* 1. Global continuous ambient heart particles flow */}
      <FloatingHearts />

      {/* Background Hidden Music Player playing SoundCloud stream automatically */}
      <AudioPlayer
        musicUrl={settings.musicUrl}
        musicTitle={settings.musicTitle}
        musicArtist={settings.musicArtist}
        isStarted={isStarted}
      />

      {/* Intro cinematic splash screen */}
      {!isStarted && (
        <SplashScreen
          partnerName={settings.partnerName}
          anniversaryDate={settings.anniversaryDate}
          onStart={handleStartApp}
        />
      )}

      {/* 2. Top Luxury Scroll Bar indicator */}
      <motion.div
        id="scroll-progress-bar"
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-[#5c0f18] to-amber-500 origin-left z-50 rounded-r-full"
        style={{ scaleX }}
      />

      {/* 3. Hero Section */}
      <section id="hero-section" className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-16 px-4 z-10 w-full">
        {/* Subtle decorative background gradient circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-rose-200/20 filter blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl w-full text-center space-y-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Visual Photo Frame - Portrait shape inspired by luxury journals */}
            <div className="w-52 h-52 md:w-64 md:h-64 mx-auto rounded-full truncate border-8 border-double border-[#c4a25c] shadow-2xl overflow-hidden relative group">
              <img
                src={settings.heroImageUrl}
                alt={`Foto romântica de ${settings.partnerName}`}
                className="w-full h-full object-cover transition-transform duration-[4000ms] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#5c0f18]/5 pointer-events-none" />
            </div>

            {/* Glowing gold halo pin under photo */}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#5c0f18] text-[#e8c39e] border border-[#c4a25c] py-1 px-4 rounded-full text-[10px] md:text-xs tracking-widest font-mono uppercase shadow-md flex items-center gap-1.5 animate-bounce">
              <Sparkles className="w-3.5 h-3.5" />
              Nós Dois
            </span>
          </motion.div>

          <div className="pt-2">
            {/* Targeted Highlighting on Partner name */}
            <motion.h1
              id="hero-girlfriend-name"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-serif text-4xl md:text-6xl font-black text-[#5c0f18] tracking-tight text-balance leading-none"
            >
              Para: {settings.partnerName} ❤️
            </motion.h1>
          </div>

          <div className="min-h-[60px] max-w-4xl px-4 md:px-6 mx-auto flex items-center justify-center">
            {/* Static clean serif phrase display */}
            <p id="hero-typing-phrase" className="font-serif text-xl md:text-3xl font-light italic text-rose-800 leading-relaxed text-center break-words select-text py-1">
              {finalPhrase}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Relationship Timer Real-time Counting */}
      <TimerSection anniversaryDate={settings.anniversaryDate} />

      {/* NEW: 5. Story chapters (Full screen content carousel slider) */}
      <ChaptersSection 
        partnerName={settings.partnerName} 
        chapters={settings.timelineEvents} 
      />

      {/* 6. Photo Gallery Layout (Álbum de Memórias Grid Scrapbook style) */}
      <GallerySection images={settings.galleryImages} />

      {/* 7. Elegant Timeline Milestones Path (LINHA DA VIDA) */}
      <TimelineSection events={settings.timelineEvents} />

      {/* NEW: 8. Night constellation map "O céu naquela noite" */}
      <NightSkySection anniversaryDate={settings.anniversaryDate} />

      {/* 10. Why I Love You (Motivos Pelos Quais Eu Te Amo) */}
      <ReasonsSection reasons={settings.reasons} />

      {/* 11. Carousel Rolling Quotes Slides */}
      <QuotesCarousel quotes={settings.quotes} />

      {/* NEW: 12. Future Goals interactive blocks */}
      <FutureSection />

      {/* NEW: 13. Sealed lock envelope opening for the love letter */}
      <SealedLetter
        partnerName={settings.partnerName}
        letterTitle={settings.letterTitle}
        letterParagraphs={settings.letterParagraphs}
      />

      {/* 14. Surprise Burst Button & Trigger Drawer popup */}
      <section id="surprise-trigger-section" className="py-24 bg-[#5c0f18] text-white relative z-10 text-center overflow-hidden">
        {/* Decorative ambient glowing orb */}
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-800/30 rounded-full filter blur-3xl pointer-events-none" />
        
        <div className="max-w-2xl mx-auto px-4 relative z-10 space-y-6">
          <div className="inline-flex bg-white/10 p-3 rounded-full backdrop-blur-md mb-2">
            <Gift className="w-8 h-8 text-[#e8c39e] animate-bounce" />
          </div>
          
          <h2 id="surprise-section-heading" className="font-serif text-3xl md:text-5xl font-black leading-tight">
            Preparei Um Presente Especial...
          </h2>
          <p className="font-sans text-neutral-300 text-sm md:text-base max-w-sm mx-auto">
            Toque no botão e sinta um pouco do meu carinho explodindo na sua tela:
          </p>

          <button
            id="btn-trigger-surprise"
            onClick={() => setIsSurpriseOpen(true)}
            className="relative overflow-hidden group bg-[#e8c39e] hover:bg-white text-[#5c0f18] font-sans font-bold text-sm tracking-widest uppercase px-10 py-5 rounded-full transition-all shadow-2xl hover:scale-106 active:scale-98 flex items-center justify-center gap-2.5 mx-auto cursor-pointer"
          >
            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            <Heart className="w-5 h-5 fill-current animate-pulse text-red-600" />
            <span>Abra uma surpresa ❤️</span>
            <Sparkles className="w-4 h-4 text-[#5c0f18] animate-spin" style={{ animationDuration: '4s' }} />
          </button>
        </div>
      </section>

      {/* Surprise Popup Modal container */}
      <SurpriseModal
        isOpen={isSurpriseOpen}
        onClose={() => setIsSurpriseOpen(false)}
        title={settings.surpriseTitle}
        message={settings.surpriseMessage}
        imageUrl={settings.surpriseImageUrl}
      />

      {/* NEW: 15. Cinematic movie credits endingCredits */}
      <CinematicCredits partnerName={settings.partnerName} />

    </div>
  );
}
