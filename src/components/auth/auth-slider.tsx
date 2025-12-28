'use client';

import * as React from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { cn } from '@/lib/utils';

const slides = [
    {
        id: 1,
        image: '/images/low-angle-smiley-female-running-treadmill-1024x1024.webp',
        title: 'Train Like a Pro',
        description: 'Access state-of-the-art equipment and expert trainers to reach your fitness goals.',
        stats: [
            { value: '24/7', label: 'Access' },
            { value: '100+', label: 'Classes' },
        ]
    },
    {
        id: 2,
        image: '/images/hero-beauty.png',
        title: 'Radiate Confidence',
        description: 'Discover premium beauty treatments and styling services tailored just for you.',
        stats: [
            { value: '5★', label: 'Service' },
            { value: 'Expert', label: 'Stylists' },
        ]
    },
    {
        id: 3,
        image: '/images/card-shop.png',
        title: 'Shop Essentials',
        description: 'From groceries to gadgets, get everything you need delivered to your doorstep.',
        stats: [
            { value: 'Fast', label: 'Delivery' },
            { value: 'Premium', label: 'Brands' },
        ]
    },
    {
        id: 4,
        image: '/images/hero-gaming.png',
        title: 'Level Up Your Game',
        description: 'Join the ultimate gaming community with high-end setups and tournaments.',
        stats: [
            { value: '1Gbps', label: 'Internet' },
            { value: 'Pro', label: 'Gear' },
        ]
    },
];

export function AuthSlider() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 }, [Autoplay({ delay: 5000 })]);
    const [selectedIndex, setSelectedIndex] = React.useState(0);

    React.useEffect(() => {
        if (!emblaApi) return;

        const onSelect = () => {
            setSelectedIndex(emblaApi.selectedScrollSnap());
        };

        emblaApi.on('select', onSelect);
        onSelect();

        return () => {
            emblaApi.off('select', onSelect);
        };
    }, [emblaApi]);

    return (
        <div className="relative h-full w-full overflow-hidden bg-black text-white">
            <div className="absolute inset-0 z-0" ref={emblaRef}>
                <div className="flex h-full">
                    {slides.map((slide, index) => (
                        <div key={slide.id} className="relative h-full min-w-full flex-[0_0_100%]">
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                className="object-cover opacity-60"
                                priority={index === 0}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute inset-0 z-10 flex flex-col justify-between p-12">
                <div className="pt-8">
                    <Image
                        src="/images/logo-light.png"
                        alt="Martland Hub Logo"
                        width={140}
                        height={45}
                        className="h-10 w-auto"
                    />
                </div>

                <div className="space-y-8 max-w-lg mb-12">
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
                            {slides[selectedIndex].title}
                        </h1>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            {slides[selectedIndex].description}
                        </p>
                    </div>

                    <div className="flex items-center gap-8 border-t border-white/20 pt-6">
                        {slides[selectedIndex].stats.map((stat, i) => (
                            <div key={i}>
                                <div className="text-2xl font-bold text-[#FFA500]">{stat.value}</div>
                                <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex gap-2 pb-8">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={cn(
                                "h-1.5 rounded-full transition-all duration-300",
                                index === selectedIndex ? "w-8 bg-[#FFA500]" : "w-2 bg-white/30 hover:bg-white/50"
                            )}
                            onClick={() => emblaApi?.scrollTo(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
