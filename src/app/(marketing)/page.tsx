'use client';

import Link from 'next/link';
import { ArrowRight, Dumbbell, Scissors, ShoppingBag, Gamepad2, Zap } from 'lucide-react';
import { HeroSlider } from '@/components/marketing/hero-slider';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const ecosystemCards = [
    {
        title: 'Martland Fit',
        tagline: 'Train Hard.',
        description: 'Access premium equipment and expert trainers.',
        icon: Dumbbell,
        href: '/fit',
        gradient: 'from-orange-500 to-red-600',
        badge: '🔥 MARTLAND FIT',
        image: '/images/fitness-card (1).webp',
    },
    {
        title: 'Martland Beauty',
        tagline: 'Glow Up.',
        description: 'Experience luxury treatments and styling.',
        icon: Scissors,
        href: '/style',
        gradient: 'from-pink-500 to-rose-600',
        badge: '💅 MARTLAND BEAUTY',
        image: '/images/hero-beauty.png',
    },
    {
        title: 'Martland Shop',
        tagline: 'Shop Now.',
        description: 'Groceries, tech, and essentials delivered.',
        icon: ShoppingBag,
        href: '/shop',
        gradient: 'from-blue-500 to-indigo-600',
        badge: '🛍️ MARTLAND SHOP',
        image: '/images/card-shop.png',
    },
    {
        title: 'Martland Play',
        tagline: 'Game On.',
        description: 'Join tournaments and connect with pros.',
        icon: Gamepad2,
        href: '/play',
        gradient: 'from-purple-500 to-violet-600',
        badge: '🎮 MARTLAND PLAY',
        image: '/images/hero-gaming.png',
    },
];

const newsUpdates = [
    {
        title: 'New Martland Hall Opening Soon',
        category: 'Expansion',
        image: '/images/shop-hero-bg.png',
    },
    {
        title: 'Summer Fitness Challenge Winners',
        category: 'Community',
        image: '/images/fitness-card (2).webp',
    },
    {
        title: 'Tech Store: iPhone 16 Launch',
        category: 'Retail',
        image: '/images/card-shop.png',
    },
    {
        title: 'Esports Tournament: Register Now',
        category: 'Gaming',
        image: '/images/hero-gaming.png',
    },
];

export default function HomePage() {
    const [emblaRef] = useEmblaCarousel({ loop: true, align: 'start' }, [Autoplay({ delay: 4000 })]);

    return (
        <div className="flex flex-col min-h-screen bg-[#F8F9FA]">
            {/* Hero Section */}
            <HeroSlider />

            {/* Marquee Section */}
            <div className="bg-black py-3 border-y border-white/10 overflow-hidden">
                <div className="flex items-center gap-8 animate-marquee whitespace-nowrap text-sm font-bold text-white uppercase tracking-wider">
                    <span className="flex items-center"><Zap className="h-4 w-4 text-[#FFD700] mr-2" /> Welcome to Martland Hub</span>
                    <span className="text-white/30">•</span>
                    <span className="flex items-center">One ID. Infinite Access.</span>
                    <span className="text-white/30">•</span>
                    <span className="flex items-center"><Zap className="h-4 w-4 text-[#FFD700] mr-2" /> New Gym Location Opening in Ogba</span>
                    <span className="text-white/30">•</span>
                    <span className="flex items-center">Download the App Today</span>
                    <span className="text-white/30">•</span>
                    <span className="flex items-center"><Zap className="h-4 w-4 text-[#FFD700] mr-2" /> Flash Sale: 50% Off First Month Membership</span>
                </div>
            </div>

            {/* News Slider Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-extrabold text-gray-900">What&apos;s New</h2>
                        <div className="flex gap-2">
                            {/* Navigation buttons could go here */}
                        </div>
                    </div>

                    <div className="overflow-hidden" ref={emblaRef}>
                        <div className="flex -ml-4">
                            {newsUpdates.map((news, index) => (
                                <div key={index} className="flex-[0_0_85%] md:flex-[0_0_40%] lg:flex-[0_0_30%] min-w-0 pl-4">
                                    <div className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer">
                                        <Image
                                            src={news.image}
                                            alt={news.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                        <div className="absolute bottom-0 left-0 p-6">
                                            <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded text-[10px] font-bold uppercase tracking-wider text-white mb-2">
                                                {news.category}
                                            </span>
                                            <h3 className="text-xl font-bold text-white leading-tight group-hover:text-[#FFD700] transition-colors">
                                                {news.title}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Ecosystem Grid (Flip Cards Concept) */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">Explore The Hub</h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                            Your gateway to a connected lifestyle.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {ecosystemCards.map((card, index) => {
                            const Icon = card.icon;
                            return (
                                <Link href={card.href} key={index} className="group relative h-[320px] perspective-1000">
                                    <div className="relative w-full h-full transition-all duration-500 transform-style-3d group-hover:rotate-y-12">
                                        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl">
                                            <Image
                                                src={card.image}
                                                alt={card.title}
                                                fill
                                                className="object-cover"
                                            />
                                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />

                                            <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8">
                                                <div className={`h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                                                    <Icon className="h-8 w-8 text-white" />
                                                </div>
                                                <h3 className="text-3xl font-bold text-white mb-2">{card.title}</h3>
                                                <p className="text-white/80 font-medium">{card.tagline}</p>

                                                <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                                    <span className="inline-flex items-center text-sm font-bold text-white border-b-2 border-[#FFD700] pb-1">
                                                        Enter World <ArrowRight className="ml-2 h-4 w-4" />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
