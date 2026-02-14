
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Music, Volume2, VolumeX, Sparkles, ChevronDown, Eye, MessageSquare, Mic2, Star } from 'lucide-react';

// Floating Background Element Component
const FloatingElement: React.FC<{ type: 'heart' | 'sparkle' }> = ({ type }) => {
  const style = {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 4}s`,
  };

  return (
    <div className="sparkle" style={style}>
      {type === 'heart' ? (
        <Heart className="text-pink-200/40 fill-pink-100/30" size={8 + Math.random() * 8} />
      ) : (
        <Sparkles className="text-purple-200/40" size={5 + Math.random() * 5} />
      )}
    </div>
  );
};

// Elegant Text Reveal Component
const FadeInText: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = "" }) => (
  <motion.span
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.span>
);

const Section: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className = "" }) => (
  <motion.section 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    className={`max-w-4xl mx-auto py-12 md:py-24 px-5 sm:px-6 ${className}`}
  >
    <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-800 mb-8 md:mb-12 text-center serif tracking-tight">
      <FadeInText>{title}</FadeInText>
    </h2>
    {children}
  </motion.section>
);

const App: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const AUDIO_URL = "https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3"; 

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4; 
    }
  }, []);

  const toggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent event bubbling
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.warn("Playback blocked by browser settings.");
      });
    }
  };

  const handleReveal = () => {
    setIsRevealed(true);
    if (audioRef.current && !isPlaying) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Auto-play blocked."));
    }
    setTimeout(() => {
      document.getElementById('content-start')?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <div className="min-h-screen bg-soft-gradient text-gray-700 selection:bg-pink-100 selection:text-pink-600 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(15)].map((_, i) => (
          <FloatingElement key={`h-${i}`} type="heart" />
        ))}
        {[...Array(12)].map((_, i) => (
          <FloatingElement key={`s-${i}`} type="sparkle" />
        ))}
      </div>

      <audio 
        ref={audioRef} 
        loop 
        src={AUDIO_URL} 
        crossOrigin="anonymous"
        preload="auto"
      />

      {/* Floating Audio Control - Accessible and always on top */}
      <div className="fixed top-3 right-3 sm:top-6 sm:right-6 z-[60]">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleAudio}
          className="p-2.5 sm:p-3 bg-white/95 backdrop-blur-md rounded-full shadow-lg border border-pink-100/50 text-gray-400 transition-all duration-300 flex items-center justify-center min-w-[44px] min-h-[44px] gap-2 px-3 sm:px-4 group"
          aria-label={isPlaying ? "Mute music" : "Play music"}
        >
          {isPlaying ? (
            <>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Volume2 className="text-pink-500" size={18} />
              </motion.div>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-bold text-pink-400 hidden xs:inline">Live</span>
            </>
          ) : (
            <>
              <VolumeX size={18} className="group-hover:text-pink-400" />
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-bold hidden xs:inline">Muted</span>
            </>
          )}
        </motion.button>
      </div>

      {/* Hero Section */}
      <div className={`relative z-10 flex flex-col items-center justify-center text-center px-6 transition-all duration-1000 ${isRevealed ? 'min-h-[50vh] md:min-h-[70vh]' : 'min-h-screen'}`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="max-w-2xl w-full"
        >
          <motion.span className="inline-block px-3 py-1 mb-4 sm:mb-6 text-[10px] sm:text-sm text-pink-500 uppercase font-semibold border-y border-pink-200 tracking-[0.2em]">
            Dedicated
          </motion.span>
          <h1 className="text-3xl sm:text-6xl md:text-8xl font-bold mb-4 sm:mb-6 text-gray-800 tracking-tight leading-[1.1] sm:leading-tight serif">
            To Someone <span className="text-pink-400">Special...</span>
          </h1>
          <motion.p className="text-base sm:text-xl md:text-2xl font-light text-gray-500 italic mb-8 sm:mb-12">
            This project is dedicated to <span className="font-semibold text-gray-700 not-italic border-b border-pink-100">Bersi</span>.
          </motion.p>
        </motion.div>

        {!isRevealed && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReveal}
            className="group relative px-8 py-3.5 sm:px-12 sm:py-5 bg-pink-400 text-white rounded-full font-semibold overflow-hidden shadow-xl"
          >
            <span className="relative z-10 flex items-center gap-3 text-sm sm:text-base">
              Step Inside <ChevronDown size={16} className="animate-bounce" />
            </span>
            <motion.div 
              className="absolute inset-0 bg-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </motion.button>
        )}
      </div>

      <AnimatePresence>
        {isRevealed && (
          <motion.div id="content-start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10 pb-20">
            <Section title="What Makes You Different">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
                <Card icon={<Eye className="text-pink-400" size={24} />} title="Your Eyes" content="There's a quiet depth to your eyes that feels like home. They don't just look; they seem to hold stories." />
                <Card icon={<MessageSquare className="text-purple-400" size={24} />} title="Your Smile" content="Your smile is the kind that ripples through a room. It feels completely effortless and genuine." />
                <Card icon={<Mic2 className="text-pink-400" size={24} />} title="Your Voice" content="Your voice has a unique melody—it's soft but carries weight. It's a comforting sound that stays with you." />
              </div>
            </Section>

            <div className="bg-white/30 backdrop-blur-md py-12 md:py-24 border-y border-pink-50/50">
              <Section title="The First Impression">
                <div className="max-w-2xl mx-auto space-y-5 sm:space-y-8 text-center px-1">
                  <motion.p 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-lg sm:text-xl md:text-2xl font-light leading-relaxed text-gray-700 italic serif"
                  >
                    "There was a moment when I saw you, and everything felt… a little lighter. Your eyes caught mine in a way I couldn’t forget."
                  </motion.p>
                  
                  <motion.p className="text-sm sm:text-lg md:text-xl leading-relaxed text-gray-600 font-light">
                    Then your smile appeared, quiet and natural, like it belonged only to that moment. It was the first time I noticed you, and somehow, it’s stayed with me.
                  </motion.p>

                  <motion.div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-pink-200 to-transparent mx-auto my-6 sm:my-8" />

                  <motion.p className="text-sm sm:text-lg md:text-xl leading-relaxed text-gray-700 font-medium">
                    It wasn’t dramatic. It was just… you — <span className="text-pink-500 font-bold serif italic">calmly remarkable, quietly magnetic.</span>
                  </motion.p>
                </div>
              </Section>
            </div>

            <Section title="Why I Admire You">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                {[
                  { label: "Your Smile", desc: "It's genuine and seems to light up everything around you." },
                  { label: "Your Clarity", desc: "You speak with a kindness and honesty that is truly refreshing." },
                  { label: "Your Energy", desc: "It feels vibrant yet incredibly peaceful—a rare balance." },
                  { label: "Your Authenticity", desc: "You don't have to try to stand out; your true self does it for you." }
                ].map((item, i) => (
                  <motion.div key={i} className="p-5 sm:p-7 md:p-8 bg-white/60 rounded-2xl shadow-sm border border-pink-50 flex items-start gap-4 group">
                    <div className="mt-1 p-2 bg-pink-50 rounded-xl text-pink-400 shrink-0 group-hover:bg-pink-100 transition-colors">
                      <Star size={16} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1 text-sm sm:text-lg serif tracking-tight">{item.label}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Section>

            <Section title="A Final Note" className="text-center pt-8">
              <div className="bg-white/40 p-6 sm:p-12 md:p-20 rounded-[2rem] sm:rounded-[3rem] border border-white backdrop-blur-sm max-w-3xl mx-auto shadow-sm">
                <p className="text-lg sm:text-2xl md:text-3xl font-light leading-snug text-gray-700 italic serif mb-8 sm:mb-12">
                  "I don’t know what the future holds, but meeting you made my days more interesting."
                </p>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto px-10 py-4 sm:px-14 sm:py-6 bg-pink-500 text-white rounded-full font-bold tracking-widest uppercase text-[9px] sm:text-xs shadow-lg transition-all"
                >
                  To be continued?
                </motion.button>
              </div>
              <footer className="mt-12 sm:mt-24 text-gray-300 text-[8px] sm:text-[10px] tracking-[0.3em] uppercase font-bold px-4">
                A simple tribute • Dedicated to Bersi
              </footer>
            </Section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Card: React.FC<{ icon: React.ReactNode; title: string; content: string }> = ({ icon, title, content }) => (
  <motion.div className="bg-white/50 backdrop-blur-sm p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-sm border border-white group hover:shadow-md transition-shadow">
    <div className="mb-4 sm:mb-6 flex justify-center opacity-80 group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2 sm:mb-4 text-center serif tracking-tight">{title}</h3>
    <p className="text-gray-500 leading-relaxed text-center font-light text-xs sm:text-sm">{content}</p>
  </motion.div>
);

export default App;
