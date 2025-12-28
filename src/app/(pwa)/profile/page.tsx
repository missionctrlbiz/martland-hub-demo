'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, User, Bell, Shield, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';

const menuSections = [
    {
        title: 'Account',
        items: [
            { icon: User, label: 'Edit Profile', href: '/profile/edit' },
            { icon: Bell, label: 'Notifications', href: '/profile/notifications', badge: '3' },
            { icon: Shield, label: 'Privacy & Security', href: '/profile/security' },
        ],
    },
    {
        title: 'Support',
        items: [
            { icon: HelpCircle, label: 'Help Center', href: '/help' },
            { icon: Shield, label: 'Terms of Service', href: '/terms' },
            { icon: Shield, label: 'Privacy Policy', href: '/privacy' },
        ],
    },
];

export default function ProfilePage() {
    const router = useRouter();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    return (
        <div className="min-h-screen bg-background pb-6">
            {/* Header */}
            <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
                <div className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => router.back()}
                            className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
                            aria-label="Go back"
                            title="Go back"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <h1 className="text-xl font-bold">Profile</h1>
                    </div>
                </div>
            </div>

            <div className="px-4 space-y-6 mt-6">
                {/* Profile Card */}
                <Card className="p-6">
                    <div className="flex items-center space-x-4">
                        <div className="h-20 w-20 rounded-full bg-gradient-to-br from-[#FF8C42] to-[#FF7A2E] flex items-center justify-center text-white text-2xl font-bold">
                            {user?.name?.charAt(0) || 'A'}
                        </div>
                        <div className="flex-1">
                            <h2 className="text-xl font-bold">{user?.name || 'Alex Johnson'}</h2>
                            <p className="text-sm text-muted-foreground">{user?.email || 'alex@martland.com'}</p>
                            <div className="mt-2 inline-flex items-center px-3 py-1 bg-gradient-to-r from-[#FF8C42]/10 to-[#FF7A2E]/10 border border-[#FF8C42]/20 rounded-full">
                                <span className="text-xs font-semibold text-[#FF8C42]">
                                    {user?.membershipTier?.toUpperCase() || 'PRO'} MEMBER
                                </span>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Dark Mode */}
                <Card className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-semibold">Dark Mode</h3>
                                <p className="text-xs text-muted-foreground">Toggle dark theme</p>
                            </div>
                        </div>
                        <Switch aria-label="Toggle dark mode" />
                    </div>
                </Card>

                {/* Menu Sections */}
                {menuSections.map((section) => (
                    <div key={section.title}>
                        <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
                            {section.title}
                        </h3>
                        <Card className="divide-y">
                            {section.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <button
                                        key={item.label}
                                        onClick={() => router.push(item.href)}
                                        className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Icon className="h-5 w-5 text-muted-foreground" />
                                            <span className="font-medium">{item.label}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            {item.badge && (
                                                <span className="px-2 py-0.5 bg-[#FF8C42] text-white text-xs font-semibold rounded-full">
                                                    {item.badge}
                                                </span>
                                            )}
                                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                    </button>
                                );
                            })}
                        </Card>
                    </div>
                ))}

                {/* Logout Button */}
                <Button
                    onClick={handleLogout}
                    variant="destructive"
                    className="w-full h-12 font-semibold"
                >
                    <LogOut className="h-5 w-5 mr-2" />
                    Log Out
                </Button>

                {/* App Version */}
                <p className="text-center text-xs text-muted-foreground">
                    Martland Hub v2.0.0 • © 2025
                </p>
            </div>
        </div>
    );
}
