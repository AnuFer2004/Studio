import { useState, useRef, useEffect, useCallback } from "react";
import { Play, Pause } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { songs } from "../data/songs";

const Portfolio = () => {
    const [currentTrack, setCurrentTrack] = useState(0);
    const [activeTrack, setActiveTrack] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(new Audio());
    const scrollRef = useRef(null);
    const isManualScrolling = useRef(false);
    const scrollAccumulator = useRef(0);
    const wheelTimeout = useRef(null);

    // Sync removed to prevent auto-switching on scroll
    // Users must click to change the active audio track

    // Audio Control
    useEffect(() => {
        const audio = audioRef.current;
        const handleEnded = () => setIsPlaying(false);
        audio.addEventListener('ended', handleEnded);

        if (activeTrack !== null && songs[activeTrack]) {
            audio.src = songs[activeTrack].file;
            if (isPlaying) audio.play().catch(e => console.error("Playback failed:", e));
            else audio.pause();
        }

        return () => audio.removeEventListener('ended', handleEnded);
    }, [activeTrack]);

    // Playback State Control
    useEffect(() => {
        const audio = audioRef.current;
        if (isPlaying) audio.play().catch(e => console.error("Playback failed:", e));
        else audio.pause();
    }, [isPlaying]);

    // Custom Wheel Handler (Stepped)
    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        const handleWheel = (e) => {
            // Prevent default native scroll propagation to window
            e.preventDefault();

            if (isManualScrolling.current) return;

            // Reset accumulator if user stopped scrolling for a short time
            clearTimeout(wheelTimeout.current);
            wheelTimeout.current = setTimeout(() => {
                scrollAccumulator.current = 0;
            }, 100);

            // Accumulate delta
            scrollAccumulator.current += e.deltaY;

            // Threshold for "Scroll twice to move once" feel
            const stepThreshold = 40;

            if (Math.abs(scrollAccumulator.current) > stepThreshold) {
                const direction = scrollAccumulator.current > 0 ? 1 : -1;
                const nextIndex = Math.min(Math.max(currentTrack + direction, 0), songs.length - 1);

                if (nextIndex !== currentTrack) {
                    setCurrentTrack(nextIndex);
                    // Programmatic Scroll
                    container.scrollTo({
                        top: nextIndex * 72,
                        behavior: 'smooth'
                    });
                }
                // Reset accumulator
                scrollAccumulator.current = 0;
            }
        };

        // Attach non-passive listener to allow preventDefault
        container.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            container.removeEventListener('wheel', handleWheel);
        };
    }, [currentTrack]);

    const handlePlay = (index, startPlaying = true) => {
        if (currentTrack === index) {
            // Force active track sync in case of pending debounce
            if (activeTrack !== index) {
                setActiveTrack(index);
                if (startPlaying) setIsPlaying(true);
            } else {
                if (startPlaying) setIsPlaying(!isPlaying);
            }
        } else {
            setCurrentTrack(index);
            setActiveTrack(index); // Instant update on manual selection
            if (startPlaying) setIsPlaying(true);

            isManualScrolling.current = true;
            if (scrollRef.current) {
                scrollRef.current.scrollTo({
                    top: index * 72,
                    behavior: 'smooth'
                });
                // Relax manual lock after animation
                setTimeout(() => { isManualScrolling.current = false; }, 600);
            }
        }
    };

    return (
        <section id="portfolio" className="py-24 bg-[#0a0b1e] text-white select-none">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-[#1a1c3a] to-[#0f1020] rounded-[3rem] p-6 md:p-12 shadow-2xl relative overflow-hidden border border-white/5"
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]" />

                    <div className="relative z-10 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

                        {/* Record Visual */}
                        <div className="w-full lg:w-1/3 text-center space-y-8">
                            <motion.div
                                onClick={() => handlePlay(currentTrack)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full bg-black border-[12px] border-white/5 flex items-center justify-center relative shadow-[0_0_50px_rgba(0,0,0,0.5)] cursor-pointer group"
                            >
                                <motion.div
                                    animate={{ rotate: (isPlaying && currentTrack === activeTrack) ? 360 : 0 }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 rounded-full border border-white/10"
                                    style={{ background: "repeating-radial-gradient(circle, #111 0, #111 2px, #000 4px, #000 5px)" }}
                                />

                                <div className="w-32 h-32 md:w-44 md:h-44 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center z-10 shadow-2xl group-hover:brightness-110 transition-all">
                                    <div className="relative">
                                        <Play fill="white" className={`w-12 h-12 md:w-16 md:h-16 ml-2 transition-all duration-500 ${(isPlaying && currentTrack === activeTrack) ? 'opacity-0 scale-50 rotate-90' : 'opacity-100 scale-100 rotate-0'}`} />
                                        <Pause fill="white" className={`w-12 h-12 md:w-16 md:h-16 absolute top-0 left-0 transition-all duration-500 ${(isPlaying && currentTrack === activeTrack) ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-90'}`} />
                                    </div>
                                </div>
                            </motion.div>

                            <div className="space-y-2">
                                <h3 className="text-2xl md:text-4xl font-bold font-cinzel text-white tracking-tight px-4 line-clamp-1">
                                    {songs[currentTrack].title}
                                </h3>
                                <p className="text-indigo-400 font-bold uppercase tracking-[0.3em] text-[10px] md:text-sm">
                                    {songs[currentTrack].artist}
                                </p>
                            </div>
                        </div>

                        {/* Native Scroll Picker */}
                        <div className="w-full lg:w-2/3 flex flex-col items-center">
                            <div className="relative w-full h-[350px] md:h-[450px] overflow-hidden rounded-[2.5rem] bg-black/40 backdrop-blur-3xl border border-white/10">
                                {/* Focus Vignette */}
                                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#111229] to-transparent z-20 pointer-events-none" />
                                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#111229] to-transparent z-20 pointer-events-none" />
                                <div className="absolute top-1/2 left-0 w-full h-[80px] -translate-y-1/2 bg-indigo-500/10 border-y border-indigo-500/20 z-10 pointer-events-none" />

                                <div
                                    ref={scrollRef}
                                    className="h-full overflow-hidden py-[135px] md:py-[185px]"
                                    style={{ scrollBehavior: 'smooth' }}
                                >
                                    {songs.map((track, index) => {
                                        const isCurrent = currentTrack === index;
                                        const distance = Math.abs(index - currentTrack);

                                        return (
                                            <motion.div
                                                key={index}
                                                onClick={() => handlePlay(index)}
                                                className="h-[72px] flex items-center justify-between px-8 md:px-16 cursor-pointer snap-center relative z-10"
                                                animate={{
                                                    scale: isCurrent ? 1.05 : 0.9 - (distance * 0.05),
                                                    opacity: isCurrent ? 1 : 0.2 / (distance + 0.5),
                                                    x: isCurrent ? 10 : 0
                                                }}
                                            >
                                                <div className="flex flex-col max-w-[70%]">
                                                    <h4 className={`font-bold tracking-tight transition-all duration-500 truncate ${isCurrent ? 'text-white text-xl md:text-4xl' : 'text-gray-600 text-sm md:text-2xl'}`}>
                                                        {track.title}
                                                    </h4>
                                                    {isCurrent && (
                                                        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
                                                            <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                                                            <span className="text-[10px] text-indigo-400 font-black uppercase tracking-widest">Selected</span>
                                                        </motion.div>
                                                    )}
                                                    {(!isCurrent && index === activeTrack && isPlaying) && (
                                                        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
                                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                                            <span className="text-[10px] text-green-400 font-black uppercase tracking-widest">PLAYING</span>
                                                        </motion.div>
                                                    )}
                                                </div>
                                                <span className={`text-lg md:text-3xl font-mono tracking-tighter ${isCurrent ? 'text-indigo-300' : 'text-gray-800'}`}>
                                                    {track.duration}
                                                </span>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>

                            <p className="mt-8 text-[10px] text-indigo-400/30 uppercase tracking-[0.5em] font-black animate-pulse">
                                Slide to Explore
                            </p>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-16 flex justify-center"
                    >
                        <a
                            href="#booking"
                            className="group relative px-12 py-5 bg-white/5 hover:bg-indigo-600 border border-white/10 hover:border-indigo-500 text-white rounded-[2rem] font-bold uppercase tracking-[0.3em] text-xs transition-all duration-500 overflow-hidden"
                        >
                            <span className="relative z-10">Book Your Session</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Portfolio;
