import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { X, Droplet, DollarSign, Globe, AlertOctagon, LogIn } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { lang, setLang, t } = useLanguage();

    type LanguageKey = 'en' | 'hi' | 'mr' | 'te' | 'ta';

    const links = [
        { to: '/#resources', label: t('nav.overview'), icon: <AlertOctagon className="w-5 h-5 text-[#00E5FF]" /> },
        { to: '/bloodbank', label: t('nav.bloodbank'), icon: <Droplet className="w-5 h-5 text-[#FF3366]" /> },
        { to: '/estimator', label: t('nav.estimator'), icon: <DollarSign className="w-5 h-5 text-success" /> },
    ];

    return (
        <nav className="sticky top-0 z-[100] w-full border-b border-white/[0.04] bg-background/80 backdrop-blur-xl">
            <div className="container mx-auto px-6 h-[72px] flex items-center justify-between">

                {/* Brand Logo */}
                <div className="flex items-center gap-3 shrink-0">
                    <div className="w-9 h-9 rounded-lg bg-cyan-glow flex items-center justify-center">
                        <span className="text-[#090A0C] font-bold text-xl font-heading">M</span>
                    </div>
                    <span className="text-xl font-heading font-extrabold text-white hidden sm:block">MedReady <span className="font-normal text-muted-foreground ml-1">Bharat</span></span>
                </div>

                {/* Always-on '3 Lines' Hamburger Menu - CYAN so it's always visible */}
                <button
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-2 text-[#00E5FF] hover:text-white transition-colors group"
                >
                    <span className="text-xs font-bold uppercase tracking-widest hidden sm:block opacity-70 group-hover:opacity-100">Menu</span>
                    <div className="flex flex-col gap-[5px] p-2 rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/10 hover:bg-[#00E5FF]/20 transition-all">
                        <span className="block w-5 h-0.5 bg-[#00E5FF] rounded-full" />
                        <span className="block w-5 h-0.5 bg-[#00E5FF] rounded-full" />
                        <span className="block w-5 h-0.5 bg-[#00E5FF] rounded-full" />
                    </div>
                </button>
            </div>

            {/* Slide-out Drawer */}
            {isOpen && (
                <>
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]" onClick={() => setIsOpen(false)} />

                    <div className="fixed top-0 right-0 h-full w-[260px] bg-[#07080A] border-l border-white/[0.04] shadow-2xl z-[120] p-5 animate-in slide-in-from-right duration-300">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-lg font-bold text-white font-heading">Menu</h3>
                            <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-[#FF3366] transition-colors bg-white/5 p-2 rounded-full border border-white/10 hover:border-[#FF3366]/30">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-6">
                            {/* Lang */}
                            <div>
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 block">Language</label>
                                <div className="flex items-center gap-3 bg-[#111318] p-3 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                                    <Globe className="text-primary w-5 h-5" />
                                    <select
                                        value={lang}
                                        onChange={(e) => setLang(e.target.value as LanguageKey)}
                                        className="bg-transparent text-white w-full outline-none cursor-pointer font-medium"
                                    >
                                        <option value="en">English (UK)</option>
                                        <option value="hi">हिंदी (Hindi)</option>
                                        <option value="mr">मराठी (Marathi)</option>
                                        <option value="te">తెలుగు (Telugu)</option>
                                        <option value="ta">தமிழ் (Tamil)</option>
                                    </select>
                                </div>
                            </div>

                            <hr className="border-white/5" />

                            {/* Core Links */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 block">Core Platform</label>
                                {links.map((link) => (
                                    <NavLink
                                        key={link.to}
                                        to={link.to}
                                        onClick={() => setIsOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-200 ${isActive ? 'bg-primary/10 text-white border border-primary/20' : 'text-muted-foreground hover:bg-white/5 border border-transparent hover:text-white'
                                            }`
                                        }
                                    >
                                        {link.icon}
                                        <span className="font-bold">{link.label}</span>
                                    </NavLink>
                                ))}
                            </div>

                            <hr className="border-white/5" />

                            {/* Auth */}
                            <div className="space-y-3 pt-2">
                                <NavLink to="/auth" onClick={() => setIsOpen(false)} className="flex justify-center items-center gap-2 bg-[#00E5FF] hover:bg-[#00E5FF]/90 text-[#090A0C] px-4 py-4 rounded-full font-extrabold w-full shadow-[0_0_20px_rgba(0,229,255,0.2)] transition-all">
                                    <LogIn className="w-5 h-5" /> Sign In / Login
                                </NavLink>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </nav>
    );
};
