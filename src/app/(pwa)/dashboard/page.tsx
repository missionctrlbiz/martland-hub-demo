'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Plus,
    ArrowRight,
    TrendingUp,

    Dumbbell,
    Scissors,
    ShoppingBag,
    Gamepad2,
    Bell,
    RefreshCw
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useCart } from '@/hooks/use-cart';
import { notifications, trendingNews } from '@/lib/mock-data';
import { getGreeting } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import CountUp from 'react-countup';

const quickAccessItems = [
    {
        href: '/gym',
        icon: Dumbbell,
        label: 'Martland Fit',
        gradient: 'from-green-500 to-emerald-600',
        iconColor: 'text-green-500'
    },
    {
        href: '/salon',
        icon: Scissors,
        label: 'Martland Style',
        gradient: 'from-pink-500 to-rose-600',
        iconColor: 'text-pink-500'
    },
    {
        href: '/store',
        icon: ShoppingBag,
        label: 'Martland Shop',
        gradient: 'from-blue-500 to-indigo-600',
        iconColor: 'text-blue-500'
    },
    {
        href: '/gaming',
        icon: Gamepad2,
        label: 'Martland Play',
        gradient: 'from-purple-500 to-violet-600',
        iconColor: 'text-purple-500'
    },
];

export default function DashboardPage() {
    const { user } = useAuth();
    const { getItemCount } = useCart();
    const [marqueeText, setMarqueeText] = useState(trendingNews[0]);
    const [greeting, setGreeting] = useState('Hello');

    useEffect(() => {
        setGreeting(getGreeting());
    }, []);

    useEffect(() => {
        let index = 0;
        const interval = setInterval(() => {
            index = (index + 1) % trendingNews.length;
            setMarqueeText(trendingNews[index]);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-background pb-6">
            {/* Header */}
            <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
                <div className="px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">{greeting},</p>
                            <h1 className="text-2xl font-bold">{user?.name?.split(' ')[0] || 'Alex'}</h1>
                        </div>
                        <button className="relative p-2 rounded-full hover:bg-muted transition-colors">
                            <Bell className="h-6 w-6" />
                            {notifications.filter(n => !n.read).length > 0 && (
                                <span className="absolute top-1 right-1 h-2 w-2 bg-[#FF8C42] rounded-full" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <div className="px-4 space-y-6 mt-6">
                {/* Wallet Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Card className="gradient-primary text-white p-6 shadow-xl border-0 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-20 -mt-20" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16" />

                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <p className="text-white/80 text-sm mb-1">Unified Wallet Balance</p>
                                    <h2 className="text-4xl font-bold">
                                        ₦<CountUp end={user?.walletBalance || 45000} duration={2} separator="," />
                                    </h2>
                                </div>
                                <button
                                    type="button"
                                    aria-label="Toggle balance visibility"
                                    title="Toggle balance visibility"
                                    className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
                                >
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                </button>
                            </div>

                            <div className="grid grid-cols-3 gap-3">
                                <Link href="/wallet?action=topup">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/20 transition-all active:scale-95 text-center">
                                        <Plus className="h-5 w-5 mx-auto mb-1" />
                                        <span className="text-xs font-medium">Top Up</span>
                                    </div>
                                </Link>
                                <Link href="/wallet?action=transfer">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/20 transition-all active:scale-95 text-center">
                                        <ArrowRight className="h-5 w-5 mx-auto mb-1" />
                                        <span className="text-xs font-medium">Transfer</span>
                                    </div>
                                </Link>
                                <Link href="/wallet">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/20 transition-all active:scale-95 text-center">
                                        <RefreshCw className="h-5 w-5 mx-auto mb-1" />
                                        <span className="text-xs font-medium">History</span>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </Card>
                </motion.div>

                {/* Trending Ticker */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-r from-[#FF8C42]/10 to-[#FF7A2E]/10 border border-[#FF8C42]/20 rounded-xl px-4 py-3 overflow-hidden"
                >
                    <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-[#FF8C42] flex-shrink-0" />
                        <div className="flex-1 overflow-hidden">
                            <motion.p
                                key={marqueeText}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="text-sm font-medium text-foreground whitespace-nowrap"
                            >
                                {marqueeText}
                            </motion.p>
                        </div>
                    </div>
                </motion.div>

                {/* Quick Access */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Quick Access</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {quickAccessItems.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                >
                                    <Link href={item.href}>
                                        <Card className="p-6 hover:shadow-lg transition-all active:scale-95 border-2 hover:border-primary/20">
                                            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-3`}>
                                                <Icon className="h-6 w-6 text-white" />
                                            </div>
                                            <h4 className="font-semibold text-base">{item.label}</h4>
                                        </Card>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Activity Feed */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Activity Feed</h3>
                        <Link href="/activity" className="text-sm text-[#FF8C42] font-medium">
                            View All
                        </Link>
                    </div>

                    <div className="space-y-3">
                        {notifications.slice(0, 3).map((notification, index) => {
                            const icons: Record<string, string> = {
                                success: '✅',
                                info: '📦',
                                promo: '👥',
                            };

                            return (
                                <motion.div
                                    key={notification.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                >
                                    <Card className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
                                        <div className="flex items-start space-x-3">
                                            <div className="text-2xl">{icons[notification.type]}</div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between">
                                                    <div>
                                                        <h4 className="font-semibold text-sm">{notification.title}</h4>
                                                        <p className="text-sm text-muted-foreground mt-0.5">
                                                            {notification.message}
                                                        </p>
                                                    </div>
                                                    {notification.type === 'success' && (
                                                        <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                                                            Today
                                                        </span>
                                                    )}
                                                    {notification.type === 'info' && (
                                                        <span className="text-xs bg-[#FF8C42]/10 text-[#FF8C42] px-2 py-1 rounded-full whitespace-nowrap ml-2">
                                                            On the way
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
