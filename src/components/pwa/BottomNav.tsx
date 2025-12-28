'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Wallet, User, QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { generateQRData } from '@/lib/utils';
import { QRCodeSVG } from 'qrcode.react';

export function BottomNav() {
    const pathname = usePathname();
    const [showQRDialog, setShowQRDialog] = useState(false);
    const { user } = useAuth();

    const navItems = [
        { href: '/dashboard', icon: Home, label: 'Home' },
        { href: '/wallet', icon: Wallet, label: 'Wallet' },
        { href: '/profile', icon: User, label: 'Profile' },
    ];

    return (
        <>
            <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
                <div className="container max-w-md mx-auto">
                    <div className="flex items-center justify-around py-2">
                        {navItems.map((item, index) => {
                            const isActive = pathname === item.href;
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'flex flex-col items-center justify-center py-2 px-4 rounded-lg transition-colors',
                                        isActive
                                            ? 'text-primary'
                                            : 'text-muted-foreground hover:text-foreground'
                                    )}
                                >
                                    <Icon className="h-5 w-5 mb-1" />
                                    <span className="text-xs font-medium">{item.label}</span>
                                </Link>
                            );
                        })}

                        <button
                            onClick={() => setShowQRDialog(true)}
                            className="relative -mt-8 flex flex-col items-center justify-center"
                        >
                            <div className="h-14 w-14 rounded-full gradient-accent flex items-center justify-center shadow-lg">
                                <QrCode className="h-7 w-7 text-white" />
                            </div>
                            <span className="text-xs font-medium mt-1">Scan</span>
                        </button>
                    </div>
                </div>
            </nav>

            <Dialog open={showQRDialog} onOpenChange={setShowQRDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Access Pass</DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-col items-center space-y-4 py-6">
                        <div className="p-4 bg-white rounded-xl">
                            <QRCodeSVG value={generateQRData(user?.id || '', 'access')} size={200} />
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-muted-foreground">
                                Scan this code at any Martland facility
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                                Code refreshes every 30 seconds
                            </p>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
