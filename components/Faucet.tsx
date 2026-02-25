import React, { useState, useEffect } from 'react';
import { Container } from './ui/Container';
import { useLanguage } from '../context/LanguageContext';
import { Droplet, Wallet, AlertCircle, CheckCircle2, Loader2, Link } from 'lucide-react';
import Web3 from 'web3';
import { Turnstile } from '@marsidev/react-turnstile';

declare global {
    interface Window {
        ethereum?: any;
    }
}

const faucetTranslations = {
    en: {
        title: 'AIC Testnet Faucet',
        subtitle: 'Get tAIC test tokens for development and testing on the AIC Testnet.',
        inputPlaceholder: 'Enter your 0x address...',
        connectWallet: 'Connect Wallet',
        requestTokens: 'Request tAIC',
        invalidAddress: 'Invalid EVM Address format.',
        success: 'Tokens successfully sent to your address!',
        error: 'Failed to request tokens. Please try again later.',
        processing: 'Processing...',
        networkInfo: 'Network Info',
        networkName: 'AIC Testnet',
        chainId: 'Chain ID',
        symbol: 'Symbol: tAIC',
        walletConnected: 'Wallet Connected',
        rateLimit: 'You can request 1 tAIC every 24 hours.'
    },
    zh: {
        title: 'AIC 测试网水龙头',
        subtitle: '获取 tAIC 测试代币，用于在 AIC 测试网上进行开发和测试。',
        inputPlaceholder: '请输入你的 0x EVM 地址...',
        connectWallet: '连接钱包',
        requestTokens: '获取测试币',
        invalidAddress: '无效的 EVM 地址格式。',
        success: '测试代币已成功发送到您的地址！',
        error: '请求代币失败，请稍后再试或检查网络状态。',
        processing: '处理中...',
        networkInfo: '网络信息',
        networkName: 'AIC 测试网',
        chainId: 'Chain ID',
        symbol: '代币符号: tAIC',
        walletConnected: '已连接钱包',
        rateLimit: '每24小时可领取 1 枚 tAIC 测试币。'
    },
    ar: {
        title: 'صنبور شبكة اختبار AIC',
        subtitle: 'احصل على رموز اختبار tAIC للتطوير والاختبار على شبكة اختبار AIC.',
        inputPlaceholder: 'أدخل عنوان 0x الخاص بك...',
        connectWallet: 'ربط المحفظة',
        requestTokens: 'طلب رموز tAIC',
        invalidAddress: 'تنسيق عنوان EVM غير صالح.',
        success: 'تم إرسال الرموز بنجاح إلى عنوانك!',
        error: 'فشل طلب الرموز. يرجى المحاولة مرة أخرى لاحقًا.',
        processing: 'معالجة...',
        networkInfo: 'معلومات الشبكة',
        networkName: 'شبكة اختبار AIC',
        chainId: 'Chain ID',
        symbol: 'الرمز: tAIC',
        walletConnected: 'المحفظة متصلة',
        rateLimit: 'يمكنك طلب 1 tAIC كل 24 ساعة.'
    }
};

export const Faucet: React.FC = () => {
    const { language } = useLanguage();
    const t = faucetTranslations[language] || faucetTranslations['en'];

    const [address, setAddress] = useState('');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');
    const [txHash, setTxHash] = useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState('');

    // Initialize Web3 if available to setup connection state listener
    useEffect(() => {
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts: string[]) => {
                if (accounts.length > 0) {
                    setAddress(accounts[0]);
                    setIsConnected(true);
                } else {
                    setAddress('');
                    setIsConnected(false);
                }
            });
        }
        return () => {
            if (window.ethereum?.removeListener) {
                window.ethereum.removeListener('accountsChanged', () => { });
            }
        };
    }, []);

    const handleConnectWallet = async () => {
        if (window.ethereum) {
            try {
                const web3 = new Web3(window.ethereum);
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                if (accounts && accounts.length > 0) {
                    setAddress(accounts[0]);
                    setIsConnected(true);
                    setMessage('');
                    setStatus('idle');
                }
            } catch (err: any) {
                console.error('Wallet connection failed:', err);
                setStatus('error');
                setMessage(err.message || 'Failed to connect wallet');
            }
        } else {
            setStatus('error');
            setMessage('Please install MetaMask or another Web3 extension.');
        }
    };

    const handleRequestTokens = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('idle');
        setMessage('');

        if (!address) return;

        // Validate using Web3
        const web3 = new Web3();
        if (!web3.utils.isAddress(address)) {
            setStatus('error');
            setMessage(t.invalidAddress);
            return;
        }

        setStatus('loading');

        // Real API CALL connected to the Node.js backend
        try {
            const response = await fetch('https://faucet.aicchain.io/api/faucet', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    address,
                    turnstileToken
                })
            });

            const data = await response.json();

            if (!response.ok) {
                // Check if API returned a custom error message
                throw new Error(data.error || t.error);
            }

            setStatus('success');
            setMessage(data.message || t.success);
            if (data.txHash) {
                setTxHash(data.txHash);
            }
            setAddress(''); // Clear address on success
        } catch (err: any) {
            setStatus('error');
            setMessage(err.message || t.error);
            setTxHash(''); // Clear hash on error
            setTurnstileToken(''); // Require new captcha verification on failure
        }
    };

    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gray-50 dark:bg-black transition-colors duration-500 pt-32 pb-12">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-200/50 via-gray-50 to-gray-50 dark:from-zinc-900/40 dark:via-black dark:to-black opacity-90 z-0 transition-colors duration-500" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-aic-gold/10 dark:bg-aic-gold/20 rounded-full blur-[100px] pointer-events-none animate-pulse-slow z-0" />

            <Container className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">

                {/* Header */}
                <div className="text-center mb-10 md:mb-14 animate-slide-up">
                    <div className="flex justify-center mb-6">
                        <div className="p-4 bg-white/60 dark:bg-zinc-900/60 rounded-full shadow-[0_0_30px_rgba(212,175,55,0.3)] ring-1 ring-aic-gold/30 backdrop-blur-md">
                            <Droplet className="w-10 h-10 text-aic-gold" />
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 dark:text-white drop-shadow-lg tracking-tight">
                        {t.title}
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
                        {t.subtitle}
                    </p>
                </div>

                {/* Action Card */}
                <div className="w-full max-w-2xl bg-white/70 dark:bg-zinc-900/80 backdrop-blur-xl border border-gray-200 dark:border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl ring-1 ring-black/5 dark:ring-white/5 animate-slide-up" style={{ animationDelay: '0.1s' }}>

                    <form onSubmit={handleRequestTokens} className="flex flex-col gap-6">

                        <div className="flex flex-col gap-2 relative">
                            <div className="flex justify-between items-center px-1">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                    EVM Address
                                </label>
                                {isConnected && (
                                    <span className="text-xs text-aic-gold flex items-center gap-1">
                                        <CheckCircle2 size={12} /> {t.walletConnected}
                                    </span>
                                )}
                            </div>

                            <div className="relative flex items-center group">
                                <input
                                    type="text"
                                    placeholder={t.inputPlaceholder}
                                    value={address}
                                    onChange={(e) => {
                                        setAddress(e.target.value);
                                        setStatus('idle');
                                        setMessage('');
                                    }}
                                    className="w-full bg-gray-50 dark:bg-black border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white rounded-xl px-4 py-4 pr-32 focus:outline-none focus:ring-2 focus:ring-aic-gold/50 focus:border-aic-gold transition-all duration-300 font-mono text-sm"
                                    disabled={status === 'loading'}
                                />
                                <button
                                    type="button"
                                    onClick={handleConnectWallet}
                                    disabled={status === 'loading'}
                                    className="absolute right-2 px-4 py-2 bg-gray-200 dark:bg-zinc-800 text-gray-800 dark:text-gray-200 rounded-lg text-sm font-semibold hover:bg-gray-300 dark:hover:bg-zinc-700 transition-colors flex items-center gap-2 border border-gray-300 dark:border-zinc-600 focus:outline-none"
                                >
                                    <Wallet size={16} />
                                    <span className="hidden sm:inline">{t.connectWallet}</span>
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-center w-full min-h-[65px]">
                            <Turnstile
                                siteKey="0x4AAAAAAChMeui5id9Hp2gt"
                                onSuccess={(token) => setTurnstileToken(token)}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={!address || status === 'loading' || !turnstileToken}
                            className="w-full relative overflow-hidden flex items-center justify-center gap-3 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-xl text-base font-bold hover:bg-aic-gold dark:hover:bg-aic-gold hover:text-white dark:hover:text-white transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            {status === 'loading' ? (
                                <>
                                    <Loader2 className="animate-spin" size={20} />
                                    {t.processing}
                                </>
                            ) : (
                                <>
                                    <Droplet size={20} className="group-hover:scale-110 transition-transform" />
                                    {t.requestTokens}
                                </>
                            )}
                        </button>
                    </form>

                    {/* Status Messages */}
                    {status !== 'idle' && message && (
                        <div className={`mt-6 p-4 rounded-xl flex items-start gap-3 text-sm animate-fade-in ${status === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50' :
                            status === 'error' ? 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 border border-rose-200 dark:border-rose-800/50' : ''
                            }`}>
                            {status === 'success' ? <CheckCircle2 className="shrink-0 mt-0.5" size={18} /> :
                                status === 'error' ? <AlertCircle className="shrink-0 mt-0.5" size={18} /> : null}
                            <div className="flex-1 w-full truncate">
                                <p className="font-medium whitespace-pre-wrap">{message}</p>
                                {status === 'success' && txHash && (
                                    <div className="mt-2 text-xs opacity-80 break-all">
                                        <p>Transaction Hash:</p>
                                        <a
                                            href={`https://testscan.aicchain.io/tx/${txHash}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline hover:text-emerald-500 transition-colors"
                                        >
                                            {txHash}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Rate Limit Notice */}
                    <div className="mt-8 text-center border-t border-gray-200 dark:border-white/10 pt-6">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {t.rateLimit}
                        </p>
                    </div>
                </div>

                {/* Network Info Strip */}
                <div className="mt-12 w-full max-w-2xl px-6 py-4 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm border border-gray-200/50 dark:border-white/5 rounded-2xl flex flex-wrap items-center justify-around gap-4 text-sm font-medium text-gray-600 dark:text-gray-400 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        {t.networkName}
                    </div>
                    <div className="flex items-center gap-2">
                        <Link size={14} className="opacity-70" />
                        {t.chainId}: 30181
                    </div>
                    <div>
                        {t.symbol}
                    </div>
                </div>

            </Container>
        </section>
    );
};
