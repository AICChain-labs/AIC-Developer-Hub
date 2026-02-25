import React, { useEffect, useState } from 'react';
import { Container } from './ui/Container';
import { useLanguage } from '../context/LanguageContext';
import { Download, Droplets, Cpu, ShieldCheck, Check, CheckCircle2, Copy } from 'lucide-react';

export const BrandAssets: React.FC = () => {
    const { t, language } = useLanguage();
    const [copied, setCopied] = useState(false);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleDownload = async (url: string, filename: string) => {
        try {
            const response = await fetch(url);
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = blobUrl;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Download failed", error);
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    const copySvg = () => {
        const svgCode = `<div class="relative w-64 h-64">
    <!-- SVG Seal Implementation from AIC Chain -->
    <svg viewBox="0 0 100 100" width="100%" height="100%">
        <defs>
            <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <text font-size="5.5" font-weight="bold" letter-spacing="1.2">
            <textPath href="#circle" class="fill-[#E5C768] uppercase font-mono">
                Abu Dhabi Sovereign Backed • RWA Protocol • Verified • 
            </textPath>
        </text>
    </svg>
</div>`;
        navigator.clipboard.writeText(svgCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className={`min-h-screen bg-[#F5F5F7] dark:bg-[#050505] text-gray-900 dark:text-white transition-colors duration-500 pt-24 ${language === 'ar' ? 'rtl text-right' : 'ltr text-left'}`}>

            {/* Background Grid Elements */}
            <div className="fixed inset-0 pointer-events-none opacity-20 dark:opacity-30 z-0 bg-[linear-gradient(rgba(229,199,104,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(229,199,104,0.05)_1px,transparent_1px)]" style={{ backgroundSize: '40px 40px' }}></div>

            {/* Hero Section */}
            <header className="relative py-24 px-6 z-10">
                <Container className="text-center max-w-4xl mx-auto">
                    <img src="https://aic-assets.aicchain.io/Logo_White.png" alt="AIC Logo" className="h-20 mx-auto mb-10 hidden dark:block" />
                    <img src="https://aic-assets.aicchain.io/Logo_Black.png" alt="AIC Logo" className="h-20 mx-auto mb-10 block dark:hidden" />

                    <div className="inline-block px-3 py-1 mb-6 border border-aic-gold/30 rounded-full bg-aic-gold/10 text-aic-gold text-xs tracking-[0.2em] uppercase">
                        {t.brandAssets.hero.tag}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight tracking-tight">
                        {t.brandAssets.hero.title1}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-aic-gold to-gray-400 dark:to-white">
                            {t.brandAssets.hero.title2}
                        </span>
                        {t.brandAssets.hero.title3}
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto">
                        {t.brandAssets.hero.subtitle}
                    </p>
                </Container>
            </header>

            {/* Logo Section */}
            <section id="logos" className="py-20 bg-white/50 dark:bg-[#121212]/50 border-y border-gray-200 dark:border-white/5 relative z-10">
                <Container>
                    <h2 className="text-3xl font-bold mb-12 flex items-center">
                        <span className={`w-8 h-1 bg-aic-gold ${language === 'ar' ? 'ml-4' : 'mr-4'}`}></span>
                        {t.brandAssets.logos.title}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Dark Mode Logo */}
                        <div className="group relative rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 transition-all duration-300 hover:border-aic-gold/50 shadow-sm hover:shadow-xl">
                            <div className="absolute top-4 left-4 z-10">
                                <span className="px-2 py-1 bg-white/10 backdrop-blur text-xs rounded text-white/90 shadow">{t.brandAssets.logos.onDark}</span>
                            </div>
                            <div className="h-80 bg-[#0A0A0A] flex items-center justify-center relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                                <img src="https://aic-assets.aicchain.io/Logo_White.png" alt="AIC White Logo" className="h-32 object-contain group-hover:scale-105 transition duration-500" />
                            </div>
                            <div className="p-6 bg-gray-100 dark:bg-[#1a1a1a] flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">{t.brandAssets.logos.primaryLight}</h3>
                                    <p className="text-xs text-gray-500 font-mono mt-1">Logo_White.png</p>
                                </div>
                                <button onClick={() => handleDownload('https://aic-assets.aicchain.io/Logo_White.png', 'Logo_White.png')} className="text-gray-400 hover:text-aic-gold transition" aria-label="Download Logo White"><Download size={20} /></button>
                            </div>
                        </div>

                        {/* Light Mode Logo */}
                        <div className="group relative rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 transition-all duration-300 hover:border-black/50 dark:hover:border-white/50 shadow-sm hover:shadow-xl">
                            <div className="absolute top-4 left-4 z-10">
                                <span className="px-2 py-1 bg-black/5 backdrop-blur text-xs rounded text-gray-700 font-medium shadow">{t.brandAssets.logos.onLight}</span>
                            </div>
                            <div className="h-80 bg-gray-50 flex items-center justify-center relative">
                                <img src="https://aic-assets.aicchain.io/Logo_Black.png" alt="AIC Black Logo" className="h-32 object-contain group-hover:scale-105 transition duration-500" />
                            </div>
                            <div className="p-6 bg-white dark:bg-[#151515] flex justify-between items-center border-t border-gray-100 dark:border-white/5">
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">{t.brandAssets.logos.primaryDark}</h3>
                                    <p className="text-xs text-gray-400 font-mono mt-1">Logo_Black.png</p>
                                </div>
                                <button onClick={() => handleDownload('https://aic-assets.aicchain.io/Logo_Black.png', 'Logo_Black.png')} className="text-gray-400 hover:text-aic-gold transition" aria-label="Download Logo Black"><Download size={20} /></button>
                            </div>
                        </div>
                    </div>

                    {/* Safe Area Guide */}
                    <div className="mt-12 p-8 bg-white/40 dark:bg-white/5 backdrop-blur-md border border-gray-200 dark:border-white/10 rounded-xl shadow-lg">
                        <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-300">{t.brandAssets.logos.safeAreaTitle}</h3>
                        <div className="flex flex-col md:flex-row gap-8 items-center text-sm text-gray-600 dark:text-gray-400">
                            <div className="w-full md:w-1/2">
                                <p className="mb-4">{t.brandAssets.logos.safeAreaDesc}</p>
                                <ul className="space-y-4">
                                    <li className="flex items-start">
                                        <span className="text-aic-gold mr-2 mt-1 flex-shrink-0"><Check size={14} /></span>
                                        <span>{t.brandAssets.logos.partA}</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-aic-gold mr-2 mt-1 flex-shrink-0"><Check size={14} /></span>
                                        <span>{t.brandAssets.logos.partI}</span>
                                    </li>
                                    <li className="flex items-start">
                                        <span className="text-aic-gold mr-2 mt-1 flex-shrink-0"><Check size={14} /></span>
                                        <span>{t.brandAssets.logos.partC}</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="w-full md:w-1/2 flex justify-center border border-dashed border-gray-300 dark:border-white/20 p-8 rounded bg-gray-50/50 dark:bg-black/20">
                                <div className="relative">
                                    <div className="absolute -inset-6 border border-blue-500/30 border-dashed flex items-center justify-center">
                                        <span className="absolute -top-3 bg-white dark:bg-black px-1 text-[10px] text-blue-400 font-mono">x</span>
                                    </div>
                                    <img src="https://aic-assets.aicchain.io/Logo_Black.png" alt="Logo Safe Area" className="h-24 opacity-80 block dark:hidden" />
                                    <img src="https://aic-assets.aicchain.io/Logo_White.png" alt="Logo Safe Area" className="h-24 opacity-80 hidden dark:block" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Colors Section */}
            <section id="colors" className="py-20 relative z-10">
                <Container>
                    <h2 className="text-3xl font-bold mb-12 flex items-center">
                        <span className={`w-8 h-1 bg-aic-gold ${language === 'ar' ? 'ml-4' : 'mr-4'}`}></span>
                        {t.brandAssets.colors.title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {/* Sovereign Gold */}
                        <div className="space-y-3">
                            <div className="h-40 rounded-xl bg-aic-gold shadow-lg shadow-aic-gold/20 flex items-end p-4 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white">{t.brandAssets.colors.gold.title}</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t.brandAssets.colors.gold.desc}</p>
                                <div className="flex justify-between font-mono text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-white/5 border border-gray-100 dark:border-transparent p-2 rounded shadow-sm">
                                    <span>HEX</span>
                                    <span className="text-aic-gold select-all cursor-pointer">#E5C768</span>
                                </div>
                                <div className="flex justify-between font-mono text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-white/5 border border-gray-100 dark:border-transparent p-2 rounded mt-1 shadow-sm">
                                    <span>RGB</span>
                                    <span>229, 199, 104</span>
                                </div>
                            </div>
                        </div>

                        {/* Deep Crude */}
                        <div className="space-y-3">
                            <div className="h-40 rounded-xl bg-[#0A0A0A] border border-gray-200 dark:border-white/10 flex items-end p-4 shadow"></div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white">{t.brandAssets.colors.crude.title}</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t.brandAssets.colors.crude.desc}</p>
                                <div className="flex justify-between font-mono text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-white/5 border border-gray-100 dark:border-transparent p-2 rounded shadow-sm">
                                    <span>HEX</span>
                                    <span className="select-all cursor-pointer">#0A0A0A</span>
                                </div>
                                <div className="flex justify-between font-mono text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-white/5 border border-gray-100 dark:border-transparent p-2 rounded mt-1 shadow-sm">
                                    <span>RGB</span>
                                    <span>10, 10, 10</span>
                                </div>
                            </div>
                        </div>

                        {/* Pure White */}
                        <div className="space-y-3">
                            <div className="h-40 rounded-xl bg-white border border-gray-200 dark:border-white/10 flex items-end p-4 shadow"></div>
                            <div>
                                <h4 className="font-bold text-gray-900 dark:text-white">{t.brandAssets.colors.white.title}</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{t.brandAssets.colors.white.desc}</p>
                                <div className="flex justify-between font-mono text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-white/5 border border-gray-100 dark:border-transparent p-2 rounded shadow-sm">
                                    <span>HEX</span>
                                    <span className="select-all cursor-pointer">#FFFFFF</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </Container>
            </section>

            {/* Design Philosophy */}
            <section id="philosophy" className="py-20 border-t border-gray-200 dark:border-white/5 relative z-10 bg-white/30 dark:bg-transparent">
                <Container>
                    <div className="flex flex-col md:flex-row gap-16">
                        <div className="md:w-1/3">
                            <h2 className="text-3xl font-bold mb-6">
                                {t.brandAssets.philosophy.title}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
                                {t.brandAssets.philosophy.desc}
                            </p>
                            <div className="space-y-6">
                                <div className="flex items-center">
                                    <div className="w-12 h-12 rounded-full bg-aic-gold/10 flex items-center justify-center text-aic-gold mr-4">
                                        <Droplets size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-gray-100">{t.brandAssets.philosophy.energy}</h4>
                                        <p className="text-xs text-gray-500 dark:text-gray-500">{t.brandAssets.philosophy.energyDesc}</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 mr-4">
                                        <Cpu size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-gray-100">{t.brandAssets.philosophy.compute}</h4>
                                        <p className="text-xs text-gray-500 dark:text-gray-500">{t.brandAssets.philosophy.computeDesc}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-white/60 dark:bg-white/5 backdrop-blur-md p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
                                <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">{t.brandAssets.philosophy.geo.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.brandAssets.philosophy.geo.desc}</p>
                            </div>
                            <div className="bg-white/60 dark:bg-white/5 backdrop-blur-md p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm">
                                <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">{t.brandAssets.philosophy.tex.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.brandAssets.philosophy.tex.desc}</p>
                            </div>
                            <div className="bg-white/60 dark:bg-white/5 backdrop-blur-md p-6 rounded-xl border border-gray-200 dark:border-white/10 shadow-sm sm:col-span-2">
                                <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">{t.brandAssets.philosophy.typ.title}</h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{t.brandAssets.philosophy.typ.desc}</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* RWA Seal Design */}
            <section id="seal" className="py-24 bg-gradient-to-b from-gray-100 to-white dark:from-[#050505] dark:to-[#0A0A0A] relative overflow-hidden z-10">
                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none z-0">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-aic-gold/20 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-aic-gold/10 rounded-full"></div>
                </div>

                <Container className="text-center relative z-10">
                    <h2 className="text-3xl font-bold mb-4">{t.brandAssets.seal.title}</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-16 max-w-lg mx-auto leading-relaxed">
                        {t.brandAssets.seal.subtitle}
                    </p>

                    <div className="flex flex-col md:flex-row justify-center items-center gap-16">

                        {/* The Seal Implementation */}
                        <div className="relative w-64 h-64 group cursor-pointer">
                            {/* Outer Glow */}
                            <div className="absolute inset-0 bg-aic-gold/20 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition duration-700"></div>

                            {/* Main Seal Container */}
                            <div className="relative w-full h-full rounded-full border border-aic-gold/30 bg-white/90 dark:bg-black/80 backdrop-blur-xl flex items-center justify-center shadow-[0_0_50px_rgba(229,199,104,0.15)]">

                                {/* Rotating Text Ring (SVG) */}
                                <div className="absolute inset-2 animate-[spin_20s_linear_infinite]">
                                    <svg viewBox="0 0 100 100" width="100%" height="100%">
                                        <defs>
                                            <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                                        </defs>
                                        <text fontSize="5.5" fontWeight="bold" letterSpacing="1.2">
                                            <textPath href="#circle" className="fill-aic-gold uppercase font-mono">
                                                Abu Dhabi Sovereign Backed • RWA Protocol • Verified •
                                            </textPath>
                                        </text>
                                    </svg>
                                </div>

                                {/* Inner Circle Border */}
                                <div className="absolute inset-12 border border-dashed border-aic-gold/50 rounded-full"></div>

                                {/* Inner Content */}
                                <div className="relative z-10 flex flex-col items-center mt-1">
                                    <div className="text-[10px] tracking-[0.3em] text-gray-500 dark:text-gray-400 mb-1 uppercase font-bold">AIC Chain</div>

                                    {/* Central Icon */}
                                    <div className="text-3xl text-white my-1 relative flex items-center justify-center">
                                        <ShieldCheck size={40} className="text-aic-gold" strokeWidth={1.5} />
                                    </div>

                                    <div className="text-xl font-bold text-gray-900 dark:text-white tracking-wider mt-1">VERIFIED</div>
                                    <div className="text-[9px] text-aic-gold/80 mt-1 font-mono">HASH: 0x8F...A2</div>
                                </div>

                                {/* Holographic Shine effect */}
                                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-30 transition duration-500 pointer-events-none"></div>
                            </div>
                        </div>

                        {/* Usage Context */}
                        <div className={`text-left max-w-sm ${language === 'ar' ? 'rtl text-right' : 'ltr text-left'}`}>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{t.brandAssets.seal.specs.title}</h3>
                            <ul className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
                                <li className="flex items-start">
                                    <span className="text-aic-gold mt-1 mr-3 flex-shrink-0"><CheckCircle2 size={16} /></span>
                                    <span><strong className="text-gray-900 dark:text-white relative z-10 pr-1">{t.brandAssets.seal.specs.svg.split(':')[0]}:</strong>{t.brandAssets.seal.specs.svg.split(':')[1] || t.brandAssets.seal.specs.svg}</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-aic-gold mt-1 mr-3 flex-shrink-0"><CheckCircle2 size={16} /></span>
                                    <span><strong className="text-gray-900 dark:text-white relative z-10 pr-1">{t.brandAssets.seal.specs.metaphor.split(':')[0]}:</strong>{t.brandAssets.seal.specs.metaphor.split(':')[1] || t.brandAssets.seal.specs.metaphor}</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="text-aic-gold mt-1 mr-3 flex-shrink-0"><CheckCircle2 size={16} /></span>
                                    <span><strong className="text-gray-900 dark:text-white relative z-10 pr-1">{t.brandAssets.seal.specs.color.split(':')[0]}:</strong>{t.brandAssets.seal.specs.color.split(':')[1] || t.brandAssets.seal.specs.color}</span>
                                </li>
                            </ul>
                            <div className="mt-8">
                                <button
                                    onClick={copySvg}
                                    className="px-5 py-2.5 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/20 text-sm font-medium rounded-lg hover:border-aic-gold dark:hover:border-aic-gold hover:text-aic-gold transition flex items-center shadow-sm"
                                >
                                    {copied ? <Check size={16} className="mr-2 text-green-500" /> : <Copy size={16} className={`${language === 'ar' ? 'ml-2' : 'mr-2'}`} />}
                                    {copied ? 'Copied!' : t.brandAssets.seal.copy}
                                </button>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </section>
    );
};
