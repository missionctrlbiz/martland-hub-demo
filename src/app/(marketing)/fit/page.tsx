'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dumbbell, Users, Trophy, HeartPulse, Clock, MapPin, Phone, Mail, Calendar } from 'lucide-react';
import Image from 'next/image';

const benefits = [
    {
        title: 'Personalized Programs',
        description: "Whether you're just starting out or looking to level up, we offer a wide variety of programs.",
        icon: Trophy,
    },
    {
        title: 'Premium Equipment',
        description: 'Our single state-of-the-art branch is fully equipped with the latest machines.',
        icon: Dumbbell,
    },
    {
        title: 'Supportive Community',
        description: 'You’re not in this alone. At MartlandFitness we support each other.',
        icon: Users,
    },
    {
        title: 'Expert Guidance',
        description: 'Train with certified professionals who are passionate about your progress.',
        icon: HeartPulse,
    },
];

const services = [
    {
        title: 'Cardio',
        description: 'HIIT for explosive fat loss, MIIT for steady endurance—tailored cardio sessions to match your fitness goals and intensity preference.',
        image: '/images/fitness-card (1).webp',
    },
    {
        title: 'Strength Training',
        description: 'Full-body power: Lift smarter, not longer. Engineered to sculpt muscle, burn fat, and enhance mobility—all in one workout.',
        image: '/images/fitness-card (2).webp',
    },
    {
        title: 'Core Training/Yoga',
        description: 'Full-body power: Lift smarter, not longer. Engineered to sculpt muscle, burn fat, and enhance mobility—all in one workout.',
        image: '/images/hero-fitness.png',
    },
];

const schedule = [
    { day: 'Monday', activity: 'Cardio (HIIT/MIIT)' },
    { day: 'Tuesday', activity: 'Stepper Ton' },
    { day: 'Wednesday', activity: 'Strength Training (Full Body)' },
    { day: 'Thursday', activity: 'Dance Class / Spinning Class 1' },
    { day: 'Friday', activity: 'Core Training / Yoga' },
    { day: 'Saturday', activity: 'Aerobics / Tabata' },
];

const sessions = [
    { name: '1st Session', time: '7:00 AM - 8:00 AM' },
    { name: '2nd Session', time: '8:00 AM - 9:00 AM' },
    { name: '3rd Session', time: '7:00 PM - 8:00 PM' },
];

export default function FitPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <Image
                    src="/images/hero-fitness.png"
                    alt="Martland Fitness"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/60" />
                <div className="container relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 uppercase italic tracking-tighter">
                        Train Hard, <span className="text-orange-500">Stay Strong!</span>
                    </h1>
                    <p className="text-xl md:text-2xl max-w-2xl mx-auto text-gray-200 mb-8">
                        Martland Fitness is a 360° health and wellness brand dedicated to helping you become your strongest self.
                    </p>
                    <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg px-8 h-14 rounded-full">
                        Join Now
                    </Button>
                </div>
            </section>

            {/* Why Martlandfitness */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Martlandfitness?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">We offer a fitness experience built around you.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <Card key={index} className="p-6 border-none shadow-lg hover:shadow-xl transition-shadow bg-white text-center">
                                    <div className="h-16 w-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-6 text-orange-600">
                                        <Icon className="h-8 w-8" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-gray-900">{benefit.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Explore Our Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                                <div className="absolute bottom-0 left-0 p-8 text-white">
                                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                                    <p className="text-gray-300 text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                        {service.description}
                                    </p>
                                    <span className="text-orange-500 font-bold text-sm uppercase tracking-wider group-hover:underline">
                                        Learn More
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Schedule Section */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Weekly Schedule */}
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <Calendar className="h-8 w-8 text-orange-500" />
                                <h2 className="text-3xl font-bold">Weekly Class Schedule</h2>
                            </div>
                            <div className="space-y-4">
                                {schedule.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                                        <span className="font-bold text-orange-500 w-32">{item.day}</span>
                                        <span className="text-gray-300 text-right">{item.activity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Sessions & Hours */}
                        <div className="space-y-12">
                            <div>
                                <div className="flex items-center gap-3 mb-8">
                                    <Clock className="h-8 w-8 text-orange-500" />
                                    <h2 className="text-3xl font-bold">Daily Sessions</h2>
                                </div>
                                <div className="grid grid-cols-1 gap-4">
                                    {sessions.map((session, index) => (
                                        <div key={index} className="flex items-center justify-between p-4 bg-orange-600 rounded-lg shadow-lg">
                                            <span className="font-bold text-white">{session.name}</span>
                                            <span className="font-mono text-white/90 bg-black/20 px-3 py-1 rounded">{session.time}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-6 text-gray-400 text-sm">
                                    * We have three (3) sessions everyday.
                                </p>
                            </div>

                            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                                <h3 className="text-xl font-bold mb-4 text-white">Opening Hours</h3>
                                <div className="space-y-2 text-gray-300">
                                    <div className="flex justify-between">
                                        <span>Monday - Saturday</span>
                                        <span>7:00 AM - 10:00 PM</span>
                                    </div>
                                    <div className="flex justify-between text-orange-400">
                                        <span>Sunday</span>
                                        <span>Deep Cleaning</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Public Holiday</span>
                                        <span>8:00 AM - 10:00 PM</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Contact Info */}
                        <div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-6">Get in touch with us</h2>
                            <p className="text-gray-600 mb-10 text-lg">
                                Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll respond as soon as possible.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 text-orange-600">
                                        <MapPin className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">Visit Us</h3>
                                        <p className="text-gray-600">42 Kayode Street Ogba, Lagos</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 text-orange-600">
                                        <Mail className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">Email Us</h3>
                                        <p className="text-gray-600">info@martlandhub.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="h-12 w-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 text-orange-600">
                                        <Phone className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">Call Us</h3>
                                        <p className="text-gray-600">+234 708 870 0156</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <Card className="p-8 shadow-2xl border-gray-100 rounded-3xl">
                            <form className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="first-name">First Name *</Label>
                                        <Input id="first-name" placeholder="Enter first name" required className="bg-gray-50 border-gray-200 h-12" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="last-name">Last Name</Label>
                                        <Input id="last-name" placeholder="Enter last name" className="bg-gray-50 border-gray-200 h-12" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email *</Label>
                                    <Input id="email" type="email" placeholder="Enter your email" required className="bg-gray-50 border-gray-200 h-12" />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Comment or Message</Label>
                                    <textarea
                                        id="message"
                                        className="flex min-h-[120px] w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        placeholder="How can we help you?"
                                    />
                                </div>
                                <Button type="submit" className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg">
                                    Submit
                                </Button>
                            </form>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
}
