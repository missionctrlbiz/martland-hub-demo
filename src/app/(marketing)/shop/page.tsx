'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Zap, Truck, Tag, Smartphone, Heart, Apple } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
    { name: 'All Categories', active: true },
    { name: 'Pharmacy', active: false },
    { name: 'Supermarket', active: false },
    { name: 'Electronics', active: false },
    { name: 'Beauty', active: false },
];

const featuredDeals = [
    {
        title: 'Sony WH-1000XM5',
        category: 'Electronics',
        price: 299.00,
        originalPrice: 349.00,
        image: '/images/card-shop.png',
        badge: '-20% OFF',
        badgeColor: 'bg-red-500',
    },
    {
        title: 'Premium Skincare Kit',
        category: 'Beauty & Pharmacy',
        price: 45.00,
        originalPrice: null,
        image: '/images/hero-beauty.png',
        badge: null,
        badgeColor: null,
    },
    {
        title: 'Pro Gaming Console Bundle',
        category: 'Gaming',
        price: 499.00,
        originalPrice: null,
        image: '/images/hero-gaming.png',
        badge: 'BEST SELLER',
        badgeColor: 'bg-yellow-500 text-black',
    },
    {
        title: 'Adjustable Dumbbell Set',
        category: 'Fitness',
        price: 120.00,
        originalPrice: null,
        image: '/images/fitness-card (1).webp',
        badge: null,
        badgeColor: null,
    },
];

const departments = [
    {
        title: 'Pharmacy',
        subtitle: 'Prescriptions & Wellness',
        icon: Heart,
        image: '/images/shop-dept-health.png',
        color: 'bg-green-500',
        textColor: 'text-green-500',
    },
    {
        title: 'Supermarket',
        subtitle: 'Groceries & Household',
        icon: Apple,
        image: null, // Will use gradient
        gradient: 'bg-gradient-to-br from-orange-500 to-red-600',
        color: 'bg-orange-500',
        textColor: 'text-orange-500',
    },
    {
        title: 'Electronics',
        subtitle: 'Gadgets & Accessories',
        icon: Smartphone,
        image: '/images/card-shop.png',
        color: 'bg-blue-500',
        textColor: 'text-blue-500',
    },
];

export default function ShopPage() {
    return (
        <div className="flex flex-col min-h-screen bg-[#F8F9FA]">
            {/* Hero Section */}
            <section className="relative h-[600px] w-full overflow-hidden">
                <Image
                    src="/images/shop-hero-bg.png"
                    alt="Martland Shop"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

                <div className="container relative z-10 h-full flex flex-col justify-center px-4 md:px-6">
                    <div className="max-w-2xl space-y-6">
                        <div className="inline-flex items-center px-3 py-1 bg-[#FFD700] rounded-sm text-xs font-bold text-black uppercase tracking-wider w-fit">
                            Official Storefront
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                            Martland Shop
                        </h1>
                        <p className="text-xl text-white/90 max-w-lg">
                            Your premium destination for pharmacy essentials, groceries, and the latest electronics. Delivered to your doorstep.
                        </p>
                        <Button
                            size="lg"
                            className="bg-[#FFD700] hover:bg-[#FFC000] text-black font-bold h-14 px-8 text-lg rounded-lg border-none"
                        >
                            Start Shopping <ShoppingBag className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Delivery Banner */}
            <div className="bg-[#FFD700] py-3 px-4">
                <div className="container flex items-center justify-center text-center">
                    <Truck className="h-5 w-5 mr-3 text-black" />
                    <span className="text-sm md:text-base font-bold text-black uppercase tracking-wide">
                        Free Same Day Delivery for Ogba Residents! Order Before 2 PM.
                    </span>
                </div>
            </div>

            {/* Category Filter */}
            <section className="py-8 bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
                <div className="container px-4 overflow-x-auto no-scrollbar">
                    <div className="flex space-x-3 min-w-max">
                        {categories.map((cat, index) => (
                            <button
                                key={index}
                                className={cn(
                                    "px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-200",
                                    cat.active
                                        ? "bg-black text-white shadow-lg scale-105"
                                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                )}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Deals */}
            <section className="py-16 bg-white">
                <div className="container px-4">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-gray-900">Featured Deals</h2>
                        <Link href="/shop/deals" className="text-sm font-bold text-[#FFD700] hover:text-orange-600 flex items-center uppercase tracking-wider">
                            View All <span className="ml-1">→</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredDeals.map((deal, index) => (
                            <div key={index} className="group cursor-pointer">
                                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-gray-100">
                                    <Image
                                        src={deal.image}
                                        alt={deal.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    {deal.badge && (
                                        <div className={cn(
                                            "absolute top-3 left-3 px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm text-white",
                                            deal.badgeColor || "bg-black"
                                        )}>
                                            {deal.badge}
                                        </div>
                                    )}
                                </div>
                                <div className="space-y-1">
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500">{deal.category}</div>
                                    <h3 className="font-bold text-gray-900 text-lg leading-tight group-hover:text-orange-600 transition-colors">
                                        {deal.title}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="font-bold text-gray-900">${deal.price.toFixed(2)}</span>
                                        {deal.originalPrice && (
                                            <span className="text-sm text-gray-400 line-through decoration-gray-400">
                                                ${deal.originalPrice.toFixed(2)}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Shop by Department */}
            <section className="py-16 bg-[#F8F9FA]">
                <div className="container px-4">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Shop by Department</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {departments.map((dept, index) => {
                            const Icon = dept.icon;
                            return (
                                <div key={index} className="relative h-[280px] rounded-3xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300">
                                    {dept.image ? (
                                        <Image
                                            src={dept.image}
                                            alt={dept.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className={cn("absolute inset-0", dept.gradient)} />
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                    <div className="absolute bottom-0 left-0 p-6 w-full">
                                        <div className={cn(
                                            "inline-flex items-center justify-center w-8 h-8 rounded-lg mb-3 text-white",
                                            dept.color
                                        )}>
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-1">{dept.title}</h3>
                                        <p className="text-white/70 text-sm">{dept.subtitle}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Live Deals Ticker */}
            <div className="bg-white border-t border-gray-100 py-4">
                <div className="container flex items-center overflow-hidden">
                    <div className="flex items-center gap-2 text-[#FFD700] font-bold uppercase tracking-wider whitespace-nowrap mr-8">
                        <Tag className="h-4 w-4" />
                        Live Deals
                    </div>
                    <div className="flex items-center gap-8 animate-marquee whitespace-nowrap text-sm font-medium text-gray-600">
                        <span className="flex items-center"><Zap className="h-3 w-3 text-[#FFD700] mr-2" /> Flash Sale: 50% Off Vitamins</span>
                        <span className="flex items-center"><Zap className="h-3 w-3 text-[#FFD700] mr-2" /> New iPhone 16 Pro Max In Stock</span>
                        <span className="flex items-center"><Zap className="h-3 w-3 text-[#FFD700] mr-2" /> Buy 1 Get 1 Free on Organic Kale</span>
                        <span className="flex items-center"><Zap className="h-3 w-3 text-[#FFD700] mr-2" /> 20% Off All Gaming Accessories</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
