'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Twitter, Apple, Play } from 'lucide-react';

export function Footer() {
    const [currentYear, setCurrentYear] = useState<number>(2024);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="bg-[#1E1B18] text-white pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Image
                                src="/images/logo-light.png"
                                alt="Martland Hub Logo"
                                width={120}
                                height={40}
                                className="h-10 w-auto object-contain"
                            />
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            The ultimate lifestyle destination integrating workspaces, fitness, and retail into one seamless experience.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors group">
                                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors group">
                                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors group">
                                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                            </a>
                        </div>
                    </div>

                    {/* Workspace Column */}
                    <div>
                        <h3 className="text-[#FFA500] font-bold mb-6">Workspace</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Our Locations</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Membership Plans</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Book a Tour</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Enterprise Solutions</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Broker Partnership</Link></li>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div>
                        <h3 className="text-[#FFA500] font-bold mb-6">Support</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-white transition-colors">Member Login</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* App Column */}
                    <div>
                        <h3 className="text-[#FFA500] font-bold mb-6">Get the App</h3>
                        <p className="text-gray-400 text-sm mb-6">
                            Book desks and rooms on the go.
                        </p>
                        <div className="space-y-3">
                            <button className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-xl border border-white/5">
                                <Apple className="w-8 h-8 text-white" />
                                <div className="text-left">
                                    <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Download on the</div>
                                    <div className="text-sm font-bold text-white">App Store</div>
                                </div>
                            </button>
                            <button className="w-full flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors p-3 rounded-xl border border-white/5">
                                <Play className="w-8 h-8 text-white fill-current" />
                                <div className="text-left">
                                    <div className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Get it on</div>
                                    <div className="text-sm font-bold text-white">Google Play</div>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                    <p>© {currentYear} Martland Hub. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
                        <Link href="#" className="hover:text-white transition-colors">Accessibility</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
