import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { mtnBrighterSans, playfairDisplay } from '@/fonts/fonts';

export const metadata: Metadata = {
    title: 'Martland Hub - Your Exclusive Lifestyle Destination',
    description: 'Fitness, Retail, Beauty, and Entertainment. One ID. Infinite Access.',
    manifest: '/manifest.json',
    icons: {
        icon: [
            { url: '/images/favicon.png', sizes: 'any' },
            { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
            { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
        apple: [
            { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
        ],
        shortcut: '/images/favicon.png',
    },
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
                className={`${mtnBrighterSans.className} ${mtnBrighterSans.variable} ${playfairDisplay.variable}`}
                suppressHydrationWarning
            >
                {children}
                <Toaster />
            </body>
        </html>
    );
}
