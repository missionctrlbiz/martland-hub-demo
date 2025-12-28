'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                    <Image
                        src="/images/logo.png"
                        alt="Martland Hub Logo"
                        width={120}
                        height={40}
                        className="h-10 w-auto"
                        priority
                    />
                </Link>

                <nav className="hidden md:flex items-center space-x-6">
                    <Link href="/fit" className="text-sm font-medium transition-colors hover:text-primary">
                        Fitness
                    </Link>
                    <Link href="/style" className="text-sm font-medium transition-colors hover:text-primary">
                        Beauty
                    </Link>
                    <Link href="/shop" className="text-sm font-medium transition-colors hover:text-primary">
                        Shop
                    </Link>
                    <Link href="/play" className="text-sm font-medium transition-colors hover:text-primary">
                        Gaming
                    </Link>
                </nav>

                <div className="flex items-center space-x-4">
                    <Button variant="ghost" asChild>
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button className="gradient-accent" asChild>
                        <Link href="/signup">Get Started</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
