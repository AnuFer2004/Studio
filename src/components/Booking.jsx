import { useState, useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Calendar, Edit3, Send, ChevronDown, Check, X, Plus } from "lucide-react";

const availableServices = [
    { id: "mixing", name: "Mixing", color: "text-blue-400" },
    { id: "mastering", name: "Mastering", color: "text-purple-400" },
    { id: "recording", name: "Full Recording Session", color: "text-indigo-400" },
    { id: "podcast", name: "Podcast/Voiceover", color: "text-emerald-400" }
];

const Booking = memo(() => {
    const [selectedServices, setSelectedServices] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const toggleService = useCallback((service) => {
        setSelectedServices(prev =>
            prev.find(s => s.id === service.id)
                ? prev.filter(s => s.id !== service.id)
                : [...prev, service]
        );
    }, []);

    const removeService = useCallback((id) => {
        setSelectedServices(prev => prev.filter(s => s.id !== id));
    }, []);

    return (
        <section id="booking" className="pt-32 pb-24 bg-gradient-to-b from-black to-[#0a0b1e] relative scroll-mt-20">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <h2 className="text-4xl md:text-6xl font-bold font-cinzel text-white tracking-tight">
                        Book Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Session</span>
                    </h2>
                    <p className="text-gray-400 max-w-lg mx-auto text-sm md:text-base tracking-wide font-light">Select multiple services to build your perfect session package.</p>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="bg-white/[0.02] backdrop-blur-xl p-6 md:p-12 rounded-[2.5rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-6 md:space-y-8"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                        <div className="group relative">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/60 ml-4 mb-2 block font-bold">Artist Name</label>
                            <div className="relative">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="e.g. John Doe"
                                    className="w-full pl-14 pr-6 py-4 bg-black/40 text-white rounded-2xl border border-white/5 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-gray-700"
                                />
                            </div>
                        </div>
                        <div className="group relative">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/60 ml-4 mb-2 block font-bold">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors w-5 h-5" />
                                <input
                                    type="email"
                                    placeholder="artist@nocturne.com"
                                    className="w-full pl-14 pr-6 py-4 bg-black/40 text-white rounded-2xl border border-white/5 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-gray-700"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="group relative z-30">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/60 ml-4 mb-2 block font-bold">Your Service Package</label>
                        <div className="relative">
                            <div
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full min-h-[64px] pl-6 pr-12 py-3 bg-black/40 text-white rounded-2xl border border-white/5 focus-within:border-indigo-500/50 cursor-pointer transition-all flex flex-wrap gap-2 items-center"
                            >
                                <AnimatePresence mode="popLayout">
                                    {selectedServices.length > 0 ? (
                                        selectedServices.map(service => (
                                            <motion.span
                                                key={service.id}
                                                initial={{ opacity: 0, scale: 0.8 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.8 }}
                                                className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-xs font-bold text-indigo-300 group/tag"
                                                onClick={(e) => { e.stopPropagation(); removeService(service.id); }}
                                            >
                                                {service.name}
                                                <X size={14} className="hover:text-white transition-colors cursor-pointer" />
                                            </motion.span>
                                        ))
                                    ) : (
                                        <span className="text-gray-500">Pick one or more services...</span>
                                    )}
                                </AnimatePresence>
                                <ChevronDown className={`absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </div>

                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <>
                                        <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            className="absolute top-full left-0 w-full mt-2 bg-[#0f1020]/95 backdrop-blur-3xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.6)] z-20"
                                        >
                                            <div className="p-2 grid md:grid-cols-2 gap-1">
                                                {availableServices.map((service) => {
                                                    const isSelected = selectedServices.find(s => s.id === service.id);
                                                    return (
                                                        <div
                                                            key={service.id}
                                                            onClick={() => toggleService(service)}
                                                            className={`px-4 py-4 rounded-xl transition-all cursor-pointer flex items-center justify-between group ${isSelected ? 'bg-indigo-500/10 border border-indigo-500/20' : 'hover:bg-white/5 border border-transparent'}`}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className={`w-8 h-8 rounded-lg bg-black/40 flex items-center justify-center border border-white/5 group-hover:border-indigo-500/30 transition-all ${isSelected ? 'border-indigo-500/50' : ''}`}>
                                                                    {isSelected ? <Check size={16} className="text-indigo-400" /> : <Plus size={16} className="text-gray-600 group-hover:text-indigo-400" />}
                                                                </div>
                                                                <span className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                                                    {service.name}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                        <div className="group relative">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/60 ml-4 mb-2 block font-bold">Preferred Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors w-5 h-5" />
                                <input
                                    type="date"
                                    className="w-full pl-14 pr-6 py-4 bg-black/40 text-white/40 rounded-2xl border border-white/5 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all"
                                />
                            </div>
                        </div>
                        <div className="group relative">
                            <label className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/60 ml-4 mb-2 block font-bold">Anything else?</label>
                            <div className="relative">
                                <Edit3 className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors w-5 h-5" />
                                <input
                                    placeholder="Socials, references, etc."
                                    className="w-full pl-14 pr-6 py-4 bg-black/40 text-white rounded-2xl border border-white/5 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-gray-700"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="group relative">
                        <label className="text-[10px] uppercase tracking-[0.2em] text-indigo-400/60 ml-4 mb-2 block font-bold">Project Details</label>
                        <div className="relative">
                            <Edit3 className="absolute left-5 top-6 text-gray-500 group-focus-within:text-indigo-400 transition-colors w-5 h-5" />
                            <textarea
                                rows="4"
                                placeholder="Tell us about your project goals..."
                                className="w-full pl-14 pr-6 py-6 bg-black/40 text-white rounded-2xl border border-white/5 focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all placeholder:text-gray-700 resize-none"
                            ></textarea>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01, translateY: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white font-bold text-sm md:text-lg uppercase tracking-[0.1em] md:tracking-[0.3em] shadow-[0_10px_30px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-2 md:gap-3 group overflow-hidden relative"
                    >
                        <span className="relative z-10 whitespace-nowrap">Submit Request</span>
                        <Send size={18} className="relative z-10 flex-shrink-0 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                </motion.form>
            </div>
        </section>
    );
});

export default Booking;
