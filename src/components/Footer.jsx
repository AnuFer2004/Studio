import { memo } from "react";
import { Instagram, Twitter, Facebook, Mail, MapPin, Phone } from "lucide-react";

const Footer = memo(() => {
    return (
        <footer id="footer" className="bg-[#050510] text-gray-400 py-16 border-t border-white/5 relative overflow-hidden">
            {/* Subtle glow background */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10">
                <div className="space-y-6">
                    <h3 className="text-3xl font-black font-cinzel text-white tracking-widest">NOCTURNE</h3>
                    <p className="text-sm leading-relaxed font-light opacity-70">
                        Where darkness meets creativity.<br />
                        Elevating your sound to professional world-class standards.
                    </p>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-xs">Services</h4>
                    <ul className="space-y-3 text-sm">
                        <li><a href="#services" className="hover:text-indigo-400 transition-colors">Mixing</a></li>
                        <li><a href="#services" className="hover:text-indigo-400 transition-colors">Mastering</a></li>
                        <li><a href="#services" className="hover:text-indigo-400 transition-colors">Vocal Recording</a></li>
                        <li><a href="#services" className="hover:text-indigo-400 transition-colors">Production</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-xs">Studio</h4>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-center gap-3"><Phone size={14} className="text-indigo-500" /> 0764191413</li>
                        <li className="flex items-center gap-3"><Mail size={14} className="text-indigo-500" /> anuhasfer2004@gmail.com</li>
                        <li className="flex items-center gap-3"><MapPin size={14} className="text-indigo-500" /> no 84/b polwatta minuwangoda</li>
                    </ul>

                    <div className="mt-4 rounded-lg overflow-hidden border border-white/10 h-32 w-full opacity-80 hover:opacity-100 transition-opacity relative z-10">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3958.758315352438!2d79.93822677572464!3d7.153918292850561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zN8KwMDknMTQuMSJOIDc5wrA1NicyNi45IkU!5e0!3m2!1sen!2slk!4v1770958143454!5m2!1sen!2slk"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Studio Location"
                        />
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-white mb-6 uppercase tracking-[0.2em] text-xs">Social Presence</h4>
                    <div className="flex gap-4">
                        <a href="#" className="p-3 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-indigo-600 hover:border-indigo-500 hover:text-white transition-all transform hover:-translate-y-1"><Instagram size={18} /></a>
                        <a href="#" className="p-3 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-[#1DA1F2] hover:border-[#1DA1F2]/50 hover:text-white transition-all transform hover:-translate-y-1"><Twitter size={18} /></a>
                        <a href="#" className="p-3 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-[#1877F2] hover:border-[#1877F2]/50 hover:text-white transition-all transform hover:-translate-y-1"><Facebook size={18} /></a>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                <p>&copy; {new Date().getFullYear()} Nocturne Studios. All rights reserved.</p>
                <p className="opacity-50 hover:opacity-100 transition-opacity cursor-default">Designed for Excellence</p>
            </div>
        </footer>
    );
});

export default Footer;
