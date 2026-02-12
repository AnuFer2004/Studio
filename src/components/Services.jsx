import { memo } from "react";
import { motion } from "framer-motion";
import { Volume2, Disc, Mic } from "lucide-react";

const services = [
    {
        icon: <Volume2 className="w-10 h-10 text-indigo-400" />,
        title: "Mixing",
        desc: "Achieve the perfect sonic balance. We blend your tracks with precision, clarity, and cinematic depth.",
        gradient: "from-blue-500/20 to-indigo-500/0",
    },
    {
        icon: <Disc className="w-10 h-10 text-purple-400" />,
        title: "Mastering",
        desc: "The final polish. Ensure your music translates perfectly across all platforms with industry-standard power.",
        gradient: "from-purple-500/20 to-indigo-500/0",
    },
    {
        icon: <Mic className="w-10 h-10 text-indigo-400" />,
        title: "Recording",
        desc: "Pristine capture. Professional environment and high-end gear to capture the soul of your performance.",
        gradient: "from-indigo-500/20 to-purple-500/0",
    },
];

const Services = memo(() => {
    return (
        <section id="services" className="py-24 bg-gradient-to-b from-[#0a0b1e] to-black relative">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20 space-y-6"
                >
                    <h2 className="text-4xl md:text-6xl font-bold font-cinzel text-white tracking-tight">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Expertise</span>
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base font-light tracking-widest uppercase">
                        High-End Audio Solutions for Modern Artists
                    </p>
                    <div className="w-12 h-1 bg-indigo-500 mx-auto rounded-full" />
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            whileHover={{ y: -10 }}
                            className="group relative"
                        >
                            <div className="h-full bg-white/[0.02] backdrop-blur-2xl p-8 md:p-10 rounded-[2.5rem] border border-white/10 transition-all duration-500 group-hover:bg-white/[0.05] group-hover:border-indigo-500/30 overflow-hidden relative">
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="relative z-10">
                                    <motion.div className="mb-8 p-5 rounded-2xl bg-black/40 border border-white/5 w-fit shadow-xl group-hover:scale-110 transition-transform duration-500">
                                        {service.icon}
                                    </motion.div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-cinzel tracking-tight group-hover:text-indigo-300 transition-colors">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed font-light mb-8 group-hover:text-gray-300 transition-colors">
                                        {service.desc}
                                    </p>
                                    <a href="#booking" className="inline-flex items-center gap-2 text-indigo-400 font-bold uppercase tracking-[0.2em] text-xs group/link">
                                        Book Now <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                                    </a>
                                </div>
                                <span className="absolute -bottom-4 -right-4 text-9xl font-black text-white/[0.02] select-none">0{index + 1}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
});

export default Services;
