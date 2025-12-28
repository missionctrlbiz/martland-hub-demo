'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
    {
        id: 1,
        image: '/images/hero-fitness.png',
        title: 'Train Like A Pro.',
        subtitle: 'Unlock your potential with elite equipment, world-class coaching, and a community that pushes you further.',
        cta: 'Start Free Trial',
        ctaLink: '/fit',
        secondaryCta: 'View Schedule',
        secondaryCtaLink: '/fit/schedule',
        badge: 'MARTLAND FIT',
        color: '#FF8C42',
    },
    {
        id: 2,
        image: '/images/hero-beauty.png',
        title: 'Redefine Your Glow.',
        subtitle: 'Experience premium skincare, luxury treatments, and a sanctuary for your well-being.',
        cta: 'Book Appointment',
        ctaLink: '/style',
        secondaryCta: 'Shop Products',
        secondaryCtaLink: '/shop',
        badge: 'MARTLAND BEAUTY',
        color: '#EC4899',
    },
    {
        id: 3,
        image: '/images/hero-gaming.png',
        title: 'Level Up Your Game.',
        subtitle: 'Join the ultimate esports arena. Compete, connect, and conquer with high-end gear.',
        cta: 'Join Tournament',
        ctaLink: '/play',
        secondaryCta: 'Membership',
        secondaryCtaLink: '/play/membership',
        badge: 'MARTLAND PLAY',
        color: '#8B5CF6',
    },
];

export function HeroSlider() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });
    const [selectedIndex, setSelectedIndex] = React.useState(0);

    const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
    const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
    const scrollTo = React.useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onSelect = React.useCallback((emblaApi: any) => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, []);

    React.useEffect(() => {
        if (!emblaApi) return;
        onSelect(emblaApi);
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);

        // Auto-play
        const interval = setInterval(() => {
            emblaApi.scrollNext();
        }, 6000);

        return () => {
            clearInterval(interval);
        };
    }, [emblaApi, onSelect]);

    return (
        <div className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-black">
            <div className="absolute inset-0 z-0" ref={emblaRef}>
                <div className="flex h-full">
                    {slides.map((slide, index) => (
                        <div key={slide.id} className="relative h-full min-w-full flex-[0_0_100%]">
                            <Image
                                src={slide.image}
                                alt={slide.title}
                                fill
                                className="object-cover"
                                priority={index === 0}
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="absolute inset-0 z-10 flex items-center">
                <div className="container px-4 md:px-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-2xl space-y-6"
                        >
                            <div
                                className="inline-flex items-center rounded-sm px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"
                                style={{ backgroundColor: slides[selectedIndex].color }}
                            >
                                {slides[selectedIndex].badge}
                            </div>
                            <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-7xl lg:text-8xl italic uppercase leading-[0.9]">
                                {slides[selectedIndex].title.split('. ').map((part, i) => (
                                    <span key={i} className={i === 0 ? "block text-white" : "block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70"}>
                                        {part}{i === 0 && '.'}
                                    </span>
                                ))}
                            </h1>
                            <p className="text-lg text-white/80 md:text-xl max-w-lg">
                                {slides[selectedIndex].subtitle}
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button
                                    size="lg"
                                    className="h-14 rounded-full px-8 text-lg font-bold text-black hover:bg-white/90"
                                    style={{ backgroundColor: 'white' }}
                                    asChild
                                >
                                    <Link href={slides[selectedIndex].ctaLink}>
                                        {slides[selectedIndex].cta} <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="h-14 rounded-full border-white/30 px-8 text-lg font-bold text-white hover:bg-white/10 backdrop-blur-sm"
                                    asChild
                                >
                                    <Link href={slides[selectedIndex].secondaryCtaLink}>
                                        {slides[selectedIndex].secondaryCta}
                                    </Link>
                                </Button>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute bottom-12 right-12 z-20 hidden gap-4 md:flex">
                <Button
                    variant="outline"
                    className="h-14 w-14 rounded-full border-white/20 bg-black/20 text-white backdrop-blur-md hover:bg-white/20 hover:text-white p-0"
                    onClick={scrollPrev}
                >
                    <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                    variant="outline"
                    className="h-14 w-14 rounded-full border-white/20 bg-black/20 text-white backdrop-blur-md hover:bg-white/20 hover:text-white p-0"
                    onClick={scrollNext}
                >
                    <ChevronRight className="h-6 w-6" />
                </Button>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-12 left-1/2 z-20 flex -translate-x-1/2 gap-3 md:left-12 md:translate-x-0">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={cn(
                            "h-2 rounded-full transition-all duration-300",
                            index === selectedIndex ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/60"
                        )}
                        onClick={() => scrollTo(index)}
                    />
                ))}
            </div>
        </div>
    );
}
