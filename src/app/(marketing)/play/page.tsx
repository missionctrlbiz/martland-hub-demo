import { Play, Gamepad2, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function SlashPlayPage() {
    return (
        <div className="min-h-screen bg-[#1E1B18] text-white flex flex-col">
            {/* Hero Section */}
            <main className="flex-1 flex flex-col items-center justify-center px-4 relative overflow-hidden py-20">
                {/* Background Effects */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FFA500] rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse-soft" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-[128px] opacity-20 animate-pulse-soft-delayed" />
                </div>

                <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm animate-fadeInUp">
                        <Sparkles className="w-4 h-4 text-[#FFA500]" />
                        <span className="text-sm font-medium text-gray-300">Premium Experience</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA500] to-purple-600">PLAY</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                        The ultimate gaming and entertainment experience is loading.
                        <br />
                        <span className="text-white font-medium">Get ready to level up.</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                        <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10">
                            <Gamepad2 className="w-5 h-5 text-[#FFA500]" />
                            <span className="text-gray-300">Immersive Gaming</span>
                        </div>
                        <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10">
                            <Play className="w-5 h-5 text-purple-500" />
                            <span className="text-gray-300">Exclusive Content</span>
                        </div>
                    </div>

                    <div className="pt-12 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                        <div className="inline-block px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FFA500] to-purple-600 p-[1px]">
                            <div className="bg-[#1E1B18] rounded-2xl px-8 py-4">
                                <span className="text-xl font-bold tracking-widest uppercase">Coming Soon</span>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
                        <Link
                            href="/"
                            className="text-gray-500 hover:text-white transition-colors text-sm font-medium tracking-wide uppercase"
                        >
                            Back to Home
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
