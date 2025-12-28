import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Dumbbell, Scissors, ShoppingBag, Gamepad2, Star, TrendingUp } from 'lucide-react';

const ecosystemCards = [
    {
        title: 'Martland Fit',
        tagline: 'Train Hard.',
        description: 'Access premium equipment and expert trainers.',
        icon: Dumbbell,
        href: '/fit',
        gradient: 'from-green-500 to-emerald-600',
        badge: '🔥 MARTLAND FIT',
        image: '/images/gym.jpg',
    },
    {
        title: 'Martland Beauty',
        tagline: 'Glow Up.',
        description: 'Experience luxury treatments and styling.',
        icon: Scissors,
        href: '/style',
        gradient: 'from-pink-500 to-rose-600',
        badge: '💅 MARTLAND BEAUTY',
        image: '/images/beauty.jpg',
    },
    {
        title: 'Martland Shop',
        tagline: 'Shop Now.',
        description: 'Groceries, tech, and essentials delivered.',
        icon: ShoppingBag,
        href: '/shop',
        gradient: 'from-blue-500 to-indigo-600',
        badge: '🛍️ MARTLAND SHOP',
        image: '/images/shop.jpg',
    },
    {
        title: 'Martland Play',
        tagline: 'Game On.',
        description: 'Join tournaments and connect with pros.',
        icon: Gamepad2,
        href: '/play',
        gradient: 'from-purple-500 to-violet-600',
        badge: '🎮 MARTLAND PLAY',
        image: '/images/gaming.jpg',
    },
    {
        title: 'Tech Store',
        tagline: 'Upgrade.',
        description: 'The latest gadgets at your fingertips.',
        icon: ShoppingBag,
        href: '/shop?category=tech',
        gradient: 'from-cyan-500 to-blue-600',
        badge: '💻 TECH STORE',
        image: '/images/tech.jpg',
    },
];

const featuredEvents = [
    {
        title: 'Summer Fitness Challenge 2026',
        description: 'Join thousands of members in our biggest outdoor cardio event of the year. Prizes, community, and sweat guaranteed.',
        badge: 'FEATURED EVENT',
        image: '/images/fitness-event.jpg',
    },
    {
        title: 'Premium Beauty Collection',
        description: 'Explore our latest skincare and makeup arrivals.',
        badge: 'NEW ARRIVAL',
        image: '/images/beauty-products.jpg',
    },
    {
        title: 'Regional E-Sports Finals',
        description: 'Cheer for your favorite teams and win prizes.',
        badge: 'GAMING',
        image: '/images/esports.jpg',
    },
    {
        title: 'Flagship Tech Store Opening',
        description: 'Experience the next gen hardware.',
        badge: 'RETAIL',
        image: '/images/tech-store.jpg',
    },
];

export default function HomePage() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#001F3F] via-[#002855] to-[#001F3F]">
                <div className="absolute inset-0 bg-[url('/images/hero-pattern.png')] opacity-10" />

                {/* Animated Background Elements */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF8C42]/20 rounded-full blur-3xl animate-pulse-soft" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF8C42]/10 rounded-full blur-3xl animate-pulse-soft-delayed" />

                <div className="container relative z-10 text-center text-white px-4 py-20">
                    <div className="max-w-4xl mx-auto space-y-8">
                        <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-4">
                            <Star className="h-4 w-4 mr-2 text-[#FF8C42]" />
                            <span className="text-sm font-medium">Flash Sale: 50% Off First Month</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            Your Exclusive
                            <br />
                            <span className="text-gradient bg-gradient-to-r from-[#FF8C42] to-[#FFD700]">
                                Lifestyle Destination
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
                            Fitness, Retail, Beauty, and Entertainment.
                            <br />
                            <strong className="text-[#FF8C42]">One ID. Infinite Access.</strong>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                            <Button
                                size="lg"
                                className="h-14 px-8 bg-[#FF8C42] hover:bg-[#FF7A2E] text-white text-lg font-semibold shadow-2xl"
                                asChild
                            >
                                <Link href="/signup">
                                    Explore Services
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="h-14 px-8 text-lg font-semibold border-white/20 text-white hover:bg-white/10"
                                asChild
                            >
                                <Link href="/login">
                                    <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    Member Login
                                </Link>
                            </Button>
                        </div>

                        <div className="flex items-center justify-center space-x-12 pt-12 text-sm">
                            <div>
                                <div className="text-3xl font-bold">10K+</div>
                                <div className="text-white/60">Active Members</div>
                            </div>
                            <div className="w-px h-12 bg-white/20" />
                            <div>
                                <div className="text-3xl font-bold">4</div>
                                <div className="text-white/60">Service Hubs</div>
                            </div>
                            <div className="w-px h-12 bg-white/20" />
                            <div>
                                <div className="text-3xl font-bold">24/7</div>
                                <div className="text-white/60">Access</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-white/60 rounded-full" />
                    </div>
                </div>
            </section>

            {/* Trending Section */}
            <section className="py-4 bg-gradient-to-r from-[#FF8C42]/10 to-[#FF7A2E]/10 border-y border-[#FF8C42]/20">
                <div className="container">
                    <div className="flex items-center space-x-4 overflow-hidden">
                        <TrendingUp className="h-5 w-5 text-[#FF8C42] flex-shrink-0" />
                        <div className="flex items-center space-x-8 animate-marquee">
                            <span className="font-semibold whitespace-nowrap">🔥 Flash Sale: 50%</span>
                            <span className="text-muted-foreground">•</span>
                            <span className="font-semibold whitespace-nowrap">💪 New Gym Opens!</span>
                            <span className="text-muted-foreground">•</span>
                            <span className="font-semibold whitespace-nowrap">🎧 Sony WH-1000XM5</span>
                            <span className="text-muted-foreground">•</span>
                            <span className="font-semibold whitespace-nowrap">🎮 FIFA Tournament</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Events */}
            <section className="py-20 bg-background">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Large Feature */}
                        <Card className="lg:col-span-2 relative h-96 overflow-hidden group cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                                <span className="inline-block px-3 py-1 bg-[#FF8C42] rounded-full text-xs font-semibold mb-4 w-fit">
                                    FEATURED EVENT
                                </span>
                                <h2 className="text-4xl font-bold mb-4">Summer Fitness Challenge 2024</h2>
                                <p className="text-lg text-white/80 mb-6 max-w-2xl">
                                    Join thousands of members in our biggest outdoor cardio event of the year. Prizes, community, and sweat guaranteed.
                                </p>
                                <Button className="w-fit bg-white text-black hover:bg-white/90">
                                    Join Now
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </Card>

                        {/* Smaller Features */}
                        {featuredEvents.slice(1).map((event, index) => (
                            <Card key={index} className="relative h-64 overflow-hidden group cursor-pointer">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                                    <span className="inline-block px-3 py-1 bg-[#FF8C42]/20 backdrop-blur-sm rounded-full text-xs font-semibold mb-3 w-fit">
                                        {event.badge}
                                    </span>
                                    <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                                    <p className="text-sm text-white/70">{event.description}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Ecosystem Section */}
            <section className="py-20 bg-muted/30">
                <div className="container">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Ecosystem</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            One ID gives you infinite access to a world of fitness, beauty, retail, and entertainment.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ecosystemCards.map((card, index) => {
                            const Icon = card.icon;
                            return (
                                <Card
                                    key={index}
                                    className="group relative overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                                    <div className="p-8">
                                        <div className="flex items-center justify-between mb-6">
                                            <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center`}>
                                                <Icon className="h-7 w-7 text-white" />
                                            </div>
                                            <span className="text-xs font-semibold text-muted-foreground">
                                                {card.badge}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2">{card.tagline}</h3>
                                        <p className="text-muted-foreground mb-6">{card.description}</p>
                                        <Link
                                            href={card.href}
                                            className="inline-flex items-center text-sm font-semibold text-[#FF8C42] group-hover:underline"
                                        >
                                            Explore
                                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </Card>
                            );
                        })}

                        {/* Coming Soon Card */}
                        <Card className="relative overflow-hidden flex items-center justify-center p-8 bg-muted/50">
                            <div className="text-center space-y-4">
                                <div className="h-16 w-16 mx-auto rounded-full bg-muted flex items-center justify-center">
                                    <span className="text-3xl">🚀</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">More Coming Soon</h3>
                                    <p className="text-sm text-muted-foreground">
                                        We are expanding our ecosystem to bring you more value.
                                    </p>
                                </div>
                                <Button variant="outline" className="mt-4">
                                    Stay Tuned
                                </Button>
                            </div>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-br from-[#001F3F] to-[#003366] text-white">
                <div className="container text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Welcome to the Future of Living
                    </h2>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto mb-8">
                        Fitness, Retail, Beauty, and Entertainment.
                        <br />
                        One ID. Infinite Access. Welcome to the digital mall that moves with you.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            className="h-14 px-8 bg-[#FF8C42] hover:bg-[#FF7A2E] text-white text-lg font-semibold"
                            asChild
                        >
                            <Link href="/signup">Explore Services</Link>
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="h-14 px-8 text-lg font-semibold border-white/20 text-white hover:bg-white/10"
                            asChild
                        >
                            <Link href="/login">Member Login</Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
