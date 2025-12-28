'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Check, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
const services = [
    {
        category: 'Haircuts & Styling',
        items: [
            { id: 'fade', name: 'Fade Cut', description: 'Includes wash & style', price: '₦5,000' },
            { id: 'trim', name: 'Trim & Beard Shape', description: 'Precision styling', price: '₦7,500' },
        ]
    },
    {
        category: 'Spa Treatments',
        items: [
            { id: 'facial', name: 'Deep Cleanse Facial', description: '60 min session', price: '₦15,000' },
        ]
    },
    {
        category: 'Manicure & Pedicure',
        items: [
            { id: 'mani', name: 'Classic Manicure', description: 'Nail shaping & polish', price: '₦4,000' },
        ]
    }
];

const professionals = [
    { id: 'amara', name: 'Amara', next: '2:00 PM', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop' },
    { id: 'david', name: 'David', next: '3:30 PM', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop' },
    { id: 'zara', name: 'Zara', next: '4:15 PM', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop' },
];

const dates = [
    { day: 'MON', date: '12' },
    { day: 'TUE', date: '13', active: true },
    { day: 'WED', date: '14' },
    { day: 'THU', date: '15' },
    { day: 'FRI', date: '16' },
];

const timeSlots = [
    '09:00', '09:30', '10:00', '10:30',
    '13:00', '13:30', '14:00', '14:30'
];

export default function StylePage() {
    const [expandedCategory, setExpandedCategory] = useState<string | null>('Haircuts & Styling');
    const [selectedService, setSelectedService] = useState<string | null>('fade');
    const [selectedProfessional, setSelectedProfessional] = useState<string | null>('amara');
    const [selectedTime, setSelectedTime] = useState<string | null>('14:00');

    const toggleCategory = (category: string) => {
        setExpandedCategory(expandedCategory === category ? null : category);
    };

    return (
        <div className="min-h-screen bg-[#FDFBF9] font-sans text-[#1A1A1A]">


            <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Column: Inspiration */}
                <div className="lg:col-span-5 space-y-8">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>Home</span>
                        <span className="text-gray-300">/</span>
                        <span>Style</span>
                        <span className="text-gray-300">/</span>
                        <span className="font-medium text-black">Booking</span>
                    </div>

                    <div>
                        <h1 className="text-5xl font-serif italic mb-2">Lookbook &</h1>
                        <h1 className="text-5xl font-serif italic mb-4">Inspiration</h1>
                        <p className="text-gray-600 leading-relaxed max-w-md">
                            Curated styles from our top experts to inspire your next transformation.
                        </p>
                    </div>

                    <div className="relative h-[500px] w-full rounded-[2rem] overflow-hidden group">
                        <Image
                            src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=800&auto=format&fit=crop"
                            alt="The Summer Glow"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        <div className="absolute bottom-8 left-8 text-white">
                            <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider mb-3 inline-block">Featured</span>
                            <h3 className="text-3xl font-serif italic">The Summer Glow</h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative h-48 rounded-[1.5rem] overflow-hidden group">
                            <Image
                                src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=400&auto=format&fit=crop"
                                alt="Nail Artistry"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            <span className="absolute bottom-4 left-4 text-white font-medium">Nail Artistry</span>
                        </div>
                        <div className="relative h-48 rounded-[1.5rem] overflow-hidden group">
                            <Image
                                src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&auto=format&fit=crop"
                                alt="Precision Cuts"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            <span className="absolute bottom-4 left-4 text-white font-medium">Precision Cuts</span>
                        </div>
                    </div>
                </div>

                {/* Right Column: Service Menu */}
                <div className="lg:col-span-7 bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-serif font-bold text-gray-800">Service Menu</h2>
                        <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500 uppercase tracking-wide">Step 1 of 3</span>
                    </div>

                    {/* Accordion */}
                    <div className="space-y-4 mb-10">
                        {services.map((service) => (
                            <div key={service.category} className="border border-gray-100 rounded-2xl overflow-hidden">
                                <button
                                    onClick={() => toggleCategory(service.category)}
                                    className="w-full flex items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-center gap-3">
                                        {/* Icon placeholder based on category */}
                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400">
                                            {service.category.includes('Hair') ? '✂️' : service.category.includes('Spa') ? '🌿' : '💅'}
                                        </div>
                                        <span className="font-serif font-medium text-lg text-gray-700">{service.category}</span>
                                    </div>
                                    <ChevronDown className={cn("w-5 h-5 text-gray-400 transition-transform", expandedCategory === service.category ? "rotate-180" : "")} />
                                </button>

                                <AnimatePresence>
                                    {expandedCategory === service.category && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-4 space-y-3 bg-white">
                                                {service.items.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        onClick={() => setSelectedService(item.id)}
                                                        className={cn(
                                                            "flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all",
                                                            selectedService === item.id
                                                                ? "border-black bg-gray-50 shadow-sm"
                                                                : "border-transparent hover:bg-gray-50"
                                                        )}
                                                    >
                                                        <div className="flex items-center gap-4">
                                                            <div className={cn(
                                                                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                                                selectedService === item.id ? "border-black" : "border-gray-300"
                                                            )}>
                                                                {selectedService === item.id && <div className="w-3 h-3 bg-black rounded-full" />}
                                                            </div>
                                                            <div>
                                                                <h4 className="font-medium text-gray-900">{item.name}</h4>
                                                                <p className="text-sm text-gray-500">{item.description}</p>
                                                            </div>
                                                        </div>
                                                        <span className="font-medium text-gray-900">{item.price}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Select Professional */}
                    <div className="mb-10">
                        <h3 className="text-xl font-serif font-bold text-gray-800 mb-6">Select Professional</h3>
                        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                            {professionals.map((pro) => (
                                <div
                                    key={pro.id}
                                    onClick={() => setSelectedProfessional(pro.id)}
                                    className="flex flex-col items-center gap-2 cursor-pointer group min-w-[100px]"
                                >
                                    <div className="relative">
                                        <div className={cn(
                                            "w-20 h-20 rounded-full overflow-hidden border-2 transition-all p-1",
                                            selectedProfessional === pro.id ? "border-green-500" : "border-transparent group-hover:border-gray-200"
                                        )}>
                                            <Image
                                                src={pro.image}
                                                alt={pro.name}
                                                width={80}
                                                height={80}
                                                className="rounded-full object-cover w-full h-full"
                                            />
                                        </div>
                                        {selectedProfessional === pro.id && (
                                            <div className="absolute bottom-0 right-0 bg-green-500 text-white p-1 rounded-full border-2 border-white">
                                                <Check className="w-3 h-3" />
                                            </div>
                                        )}
                                    </div>
                                    <span className="font-medium text-gray-900">{pro.name}</span>
                                    <span className={cn(
                                        "text-[10px] px-2 py-1 rounded-full font-medium uppercase tracking-wide",
                                        selectedProfessional === pro.id ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                                    )}>
                                        Next: {pro.next}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Date & Time */}
                    <div className="mb-10">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-serif font-bold text-gray-800">Date & Time</h3>
                            <span className="text-sm font-medium text-gray-500">August 2024</span>
                        </div>

                        <div className="flex justify-between mb-8">
                            {dates.map((date) => (
                                <div
                                    key={date.day}
                                    className={cn(
                                        "flex flex-col items-center justify-center w-14 h-20 rounded-2xl cursor-pointer transition-all",
                                        date.active
                                            ? "bg-[#4A4A4A] text-white shadow-lg scale-110"
                                            : "bg-white border border-gray-100 text-gray-400 hover:border-gray-300"
                                    )}
                                >
                                    <span className="text-[10px] font-medium uppercase tracking-wider mb-1">{date.day}</span>
                                    <span className="text-xl font-bold">{date.date}</span>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-4 gap-3">
                            {timeSlots.map((time) => (
                                <button
                                    key={time}
                                    onClick={() => setSelectedTime(time)}
                                    className={cn(
                                        "py-2 rounded-full text-sm font-medium transition-all border",
                                        selectedTime === time
                                            ? "bg-[#4A4A4A] text-white border-[#4A4A4A]"
                                            : "bg-white text-gray-500 border-gray-100 hover:border-gray-300"
                                    )}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Footer Estimate */}
                    <div className="border-t border-gray-100 pt-8 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Estimate</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-serif font-bold text-gray-900">₦5,000</span>
                                <span className="text-sm text-gray-400">1 Service, 1 Stylist</span>
                            </div>
                        </div>
                        <Button className="bg-[#1A1A1A] hover:bg-black text-white rounded-full px-8 py-6 h-auto text-base group">
                            Confirm Booking
                            <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    );
}
