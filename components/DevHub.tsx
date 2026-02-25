import React, { useState, useEffect } from 'react';
import { Container } from './ui/Container';
import { useLanguage } from '../context/LanguageContext';
import { BookOpen, Droplets, Activity, Wallet, Copy, Check, Terminal, ExternalLink, PlusCircle, Server, ActivitySquare } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const DevHub: React.FC = () => {
    const { t, language } = useLanguage();
    const navigate = useNavigate();
    const [copied, setCopied] = useState(false);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const openInNewTab = (url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    const copyTerminalCommand = () => {
        navigator.clipboard.writeText("npx create-eth@latest");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const addNetworkToWallet = async (isTestnet: boolean) => {
        if (window.ethereum) {
            try {
                if (isTestnet) {
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [{
                            chainId: '0x75E5', // 30181
                            chainName: 'AIC Chain Testnet',
                            nativeCurrency: { name: 'tAIC', symbol: 'tAIC', decimals: 18 },
                            rpcUrls: ['https://testrpc.aicchain.io'],
                            blockExplorerUrls: ['https://testscan.aicchain.io/'],
                            iconUrls: ['https://aic-assets.aicchain.io/android-chrome-192x192.png']
                        }]
                    });
                } else {
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [{
                            chainId: '0xBCA', // 3018
                            chainName: 'AIC Chain Mainnet',
                            nativeCurrency: { name: 'AIC', symbol: 'AIC', decimals: 18 },
                            rpcUrls: ['https://rpc.aicchain.io'],
                            blockExplorerUrls: ['https://scan.aicchain.io/'],
                            iconUrls: ['https://aic-assets.aicchain.io/android-chrome-192x192.png']
                        }]
                    });
                }
            } catch (error) {
                console.error(error);
            }
        } else {
            openInNewTab('https://chainlist.org/chain/' + (isTestnet ? '30181' : '3018'));
        }
    };

    return (
        <section className={`relative min-h-screen pt-32 pb-24 overflow-hidden bg-[#fafafa] dark:bg-[#050505] transition-colors duration-500 ${language === 'ar' ? 'rtl text-right' : 'ltr text-left'}`}>

            {/* Background Grid Elements (Match BrandAssets style) */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.15] dark:opacity-[0.25] z-0 bg-[linear-gradient(rgba(229,199,104,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(229,199,104,0.05)_1px,transparent_1px)]" style={{ backgroundSize: '40px 40px' }}></div>

            {/* Light/Dark dynamic Orbs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-aic-gold/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow z-0" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none z-0" style={{ animationDelay: '-2s' }} />

            <Container className="relative z-10">
                {/* Hero Section */}
                <div className="text-center max-w-5xl mx-auto mb-16 animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-gray-200 dark:border-white/10 rounded-full bg-white/50 dark:bg-zinc-900/50 backdrop-blur text-xs tracking-wider uppercase text-gray-600 dark:text-gray-300 shadow-sm">
                        <Terminal size={14} className="text-aic-gold" />
                        Built for builders
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-gray-900 dark:text-white leading-[1.1]">
                        {t.devHub.hero.title.split(' ')[0]} {/* Assume AIC */}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-aic-gold to-yellow-600 dark:to-yellow-300 ml-3">
                            {t.devHub.hero.title.split(' ').slice(1).join(' ')}
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
                        {t.devHub.hero.subtitle}
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                        <button onClick={() => openInNewTab('https://docs.aicchain.io/')} className="w-full sm:w-auto bg-black dark:bg-white text-white dark:text-black hover:bg-aic-gold dark:hover:bg-aic-gold px-10 py-4 rounded-full text-lg shadow-xl hover:shadow-[0_0_40px_rgba(229,199,104,0.4)] transition-all duration-300 transform font-bold flex items-center justify-center gap-2 group">
                            <BookOpen size={20} className="group-hover:scale-110 transition-transform" />
                            {t.devHub.hero.cta}
                        </button>
                        <button onClick={() => navigate('/brand')} className="w-full sm:w-auto bg-white dark:bg-zinc-900 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white hover:border-aic-gold dark:hover:border-aic-gold px-10 py-4 rounded-full text-lg shadow-sm hover:shadow-xl transition-all duration-300 font-medium flex items-center justify-center">
                            {t.nav.brandAssets}
                        </button>
                    </div>
                </div>

                {/* Status & Quickstart Row */}
                <div className="max-w-6xl mx-auto mb-16 grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>

                    {/* Status Pill */}
                    <div className="lg:col-span-1 bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-6 rounded-3xl shadow-lg flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <ActivitySquare size={18} className="text-blue-500" />
                                {t.devHub.status?.title || 'Network Pulse'}
                            </h3>
                            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-bold">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                                {t.devHub.status?.operational || 'Operational'}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-end border-b border-gray-100 dark:border-white/5 pb-3">
                                <span className="text-sm text-gray-500 dark:text-gray-400">{t.devHub.status?.mainnet || 'Mainnet'} {t.devHub.status?.tps || 'TPS'}</span>
                                <span className="font-mono font-bold text-gray-900 dark:text-white">1,245.8</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="text-sm text-gray-500 dark:text-gray-400">{t.devHub.status?.validators || 'Validators'}</span>
                                <span className="font-mono font-bold text-gray-900 dark:text-white">124</span>
                            </div>
                        </div>
                    </div>

                    {/* Quickstart Scaffold */}
                    <div className="lg:col-span-2 bg-gradient-to-br from-gray-900 to-black rounded-3xl p-1 shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-aic-gold via-yellow-500 to-blue-500 opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-700"></div>
                        <div className="relative h-full bg-[#0a0a0a] rounded-[22px] p-6 lg:p-8 flex flex-col justify-between border border-white/10">
                            <div>
                                <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                                    <Terminal size={18} className="text-aic-gold" />
                                    {t.devHub.features?.quickStart || 'Quick Start'}
                                </h3>
                                <p className="text-sm text-gray-400 mb-6">{t.devHub.features?.terminalTip || 'Terminal command to scaffold an AIC dApp'}</p>
                            </div>

                            <div className="flex items-center justify-between bg-black border border-white/10 rounded-xl p-4 group/code cursor-pointer hover:border-aic-gold/50 transition-colors" onClick={copyTerminalCommand}>
                                <code className="font-mono text-gray-300 text-sm md:text-base flex-1 overflow-x-auto whitespace-nowrap hide-scrollbar">
                                    <span className="text-pink-500">npx</span> <span className="text-blue-400">create-eth</span><span className="text-yellow-300">@latest</span>
                                </code>
                                <button className="ml-4 p-2 bg-white/5 hover:bg-white/10 rounded-lg transition text-gray-400 hover:text-white shrink-0">
                                    {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Core Tools Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">

                    {/* Docs Card */}
                    <div onClick={() => openInNewTab('https://docs.aicchain.io/')} className="group cursor-pointer bg-white/60 dark:bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-gray-200 dark:border-white/10 hover:border-aic-gold/50 transition-all duration-300 hover:shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0">
                            <ExternalLink size={24} className="text-aic-gold" />
                        </div>
                        <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-white dark:from-zinc-800 dark:to-zinc-900 rounded-2xl flex items-center justify-center mb-6 text-gray-900 dark:text-white shadow-sm border border-gray-200/50 dark:border-white/5">
                            <BookOpen size={24} strokeWidth={1.5} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                            {t.devHub.cards.docs.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            {t.devHub.cards.docs.desc}
                        </p>
                    </div>

                    {/* Faucet Card */}
                    <Link to="/faucet" className="group cursor-pointer bg-white/60 dark:bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-gray-200 dark:border-white/10 hover:border-aic-gold/50 transition-all duration-300 hover:shadow-2xl relative overflow-hidden block">
                        <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-white dark:from-zinc-800 dark:to-zinc-900 rounded-2xl flex items-center justify-center mb-6 text-gray-900 dark:text-white shadow-sm border border-gray-200/50 dark:border-white/5">
                            <Droplets size={24} strokeWidth={1.5} className="text-blue-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                            {t.devHub.cards.faucet.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            {t.devHub.cards.faucet.desc}
                        </p>
                    </Link>

                    {/* Explorer Card */}
                    <div className="group bg-white/60 dark:bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-gray-200 dark:border-white/10 hover:border-aic-gold/50 transition-all duration-300 hover:shadow-2xl relative overflow-hidden flex flex-col justify-between">
                        <div>
                            <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-white dark:from-zinc-800 dark:to-zinc-900 rounded-2xl flex items-center justify-center mb-6 text-gray-900 dark:text-white shadow-sm border border-gray-200/50 dark:border-white/5">
                                <Activity size={24} strokeWidth={1.5} className="text-green-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                {t.devHub.cards.explorer.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                {t.devHub.cards.explorer.desc}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-auto">
                            <button onClick={() => openInNewTab('https://scan.aicchain.io/')} className="flex items-center gap-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-900 dark:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                                <ExternalLink size={16} />
                                {t.devHub.status?.mainnet || 'Mainnet'}
                            </button>
                            <button onClick={() => openInNewTab('https://testscan.aicchain.io/')} className="flex items-center gap-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-900 dark:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                                <ExternalLink size={16} />
                                {t.devHub.status?.testnet || 'Testnet'}
                            </button>
                        </div>
                    </div>

                    {/* Network Configuration Card */}
                    <div className="group bg-white/60 dark:bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-gray-200 dark:border-white/10 hover:border-aic-gold/50 transition-all duration-300 hover:shadow-2xl relative overflow-hidden flex flex-col justify-between">
                        <div>
                            <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-white dark:from-zinc-800 dark:to-zinc-900 rounded-2xl flex items-center justify-center mb-6 text-gray-900 dark:text-white shadow-sm border border-gray-200/50 dark:border-white/5">
                                <Wallet size={24} strokeWidth={1.5} className="text-purple-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                                {t.devHub.cards.network.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                {t.devHub.cards.network.desc}
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-auto">
                            <button onClick={() => addNetworkToWallet(false)} className="flex items-center gap-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-900 dark:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                                <PlusCircle size={16} />
                                {t.devHub.features?.addToWallet || 'Add'} (Mainnet)
                            </button>
                            <button onClick={() => addNetworkToWallet(true)} className="flex items-center gap-2 bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-gray-900 dark:text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                                <PlusCircle size={16} />
                                {t.devHub.features?.addToWallet || 'Add'} (Testnet)
                            </button>
                        </div>
                    </div>

                </div>
            </Container>
        </section>
    );
};
