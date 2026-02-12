import { useMemo, memo } from "react";
import { motion } from "framer-motion";

const Hero = memo(() => {
    const stars = useMemo(() =>
        [...Array(50)].map(() => ({
            width: Math.random() * 3 + 1 + "px",
            height: Math.random() * 3 + 1 + "px",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
            duration: Math.random() * 3 + 2
        }))
        , []);

    return (
        <section id="home" className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-black">

            {/* Dynamic Stars */}
            {stars.map((star, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-white opacity-20"
                    style={{
                        width: star.width,
                        height: star.height,
                        left: star.left,
                        top: star.top,
                    }}
                    animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [1, 1.5, 1],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        repeatType: "reverse",
                    }}
                />
            ))}

            {/* Hero Content */}
            <div className="z-10 text-center px-4 max-w-5xl mx-auto space-y-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="relative inline-block"
                >
                    <motion.img
                        src="/nocturne-logo.png"
                        alt="Nocturne Studios Logo"
                        className="h-64 md:h-[450px] lg:h-[550px] w-auto object-contain filter drop-shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                        animate={{
                            filter: [
                                "drop-shadow(0 0 15px rgba(79,70,229,0.3))",
                                "drop-shadow(0 0 40px rgba(129,140,248,0.6))",
                                "drop-shadow(0 0 15px rgba(79,70,229,0.3))"
                            ]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-lg md:text-2xl text-gray-400 font-light tracking-widest max-w-2xl mx-auto"
                >
                    MIXING. MASTERING. RECORDING.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="flex flex-col md:flex-row gap-6 justify-center items-center mt-8"
                >
                    <a href="#booking" className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-bold uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(79,70,229,0.5)] hover:shadow-[0_0_40px_rgba(79,70,229,0.7)] group relative overflow-hidden">
                        <span className="relative z-10">Book A Session</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 opacity-0 group-hover:opacity-20 transition-opacity blur-xl"></div>
                    </a>
                    <a href="#portfolio" className="px-8 py-4 border border-white/20 hover:border-white/60 text-gray-300 hover:text-white rounded-full font-semibold uppercase tracking-widest transition-all backdrop-blur-sm bg-white/5">
                        Listen to Samples
                    </a>
                </motion.div>
            </div>

            {/* Decorative Bottom Fade */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </section>
    );
});

export default Hero;
