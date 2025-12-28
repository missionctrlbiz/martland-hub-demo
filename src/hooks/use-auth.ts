'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/lib/types';
import { currentUser, mockCredentials } from '@/lib/mock-data';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    updateProfile: (updates: Partial<User>) => void;
    register: (userData: Partial<User>) => Promise<boolean>;
}

export const useAuth = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            isAuthenticated: false,

            login: async (email: string, password: string) => {
                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 500));

                if (
                    email === mockCredentials.email &&
                    password === mockCredentials.password
                ) {
                    set({ user: currentUser, isAuthenticated: true });
                    return true;
                }
                return false;
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            updateProfile: (updates: Partial<User>) => {
                const { user } = get();
                if (user) {
                    set({ user: { ...user, ...updates } });
                }
            },

            register: async (userData: Partial<User>) => {
                // Simulate API call
                await new Promise((resolve) => setTimeout(resolve, 800));

                const newUser: User = {
                    ...currentUser,
                    ...userData,
                    id: `M-${Math.floor(1000 + Math.random() * 9000)}`,
                    memberSince: new Date().toISOString(),
                };

                set({ user: newUser, isAuthenticated: true });
                return true;
            },
        }),
        {
            name: 'martland-auth',
        }
    )
);
