'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
    const [currentYear, setCurrentYear] = useState<number>(2024);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="border-t bg-muted/50">
            <div className="container py-12">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div>
                        <div className="flex items-center mb-4">
                            <Image
                                src="/images/logo.png"
                                alt="Martland Hub Logo"
                                width={140}
                                height={45}
                                className="h-10 w-auto"
                            />
                        </div>
                        <p className="text-sm text-muted-foreground">
                            The ultimate lifestyle destination integrating fitness, beauty, retail, and gaming into one seamless experience.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link href="/membership" className="hover:text-primary">Membership Plans</Link></li>
                            <li><Link href="/events" className="hover:text-primary">Events Calendar</Link></li>
                            <li><Link href="/careers" className="hover:text-primary">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Support</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/help" className="hover:text-primary">Help Center</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-primary">Terms of Service</Link></li>
                            <li><Link href="/contact" className="hover:text-primary">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Get the App</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Experience Martland Hub on the go.
                        </p>
                        <div className="space-y-2">
                            <button className="w-full px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-black/90">
                                Download on the App Store
                            </button>
                            <button className="w-full px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-black/90">
                                Get it on Google Play
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>© {currentYear} Martland Hub Ecosystem. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
