import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { mtnBrighterSans } from '@/fonts/fonts';

export const metadata: Metadata = {
    title: 'Martland Hub - Your Exclusive Lifestyle Destination',
    description: 'Fitness, Retail, Beauty, and Entertainment. One ID. Infinite Access.',
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'default',
        title: 'Martland Hub',
    },
};

export const viewport: Viewport = {
    themeColor: '#001F3F',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body
                className={`${mtnBrighterSans.className} ${mtnBrighterSans.variable}`}
                suppressHydrationWarning
            >
                {children}
                <Toaster />
            </body>
        </html>
    );
}
