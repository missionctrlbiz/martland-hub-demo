"use client";

import { create } from 'zustand';

export type ToastVariant = 'default' | 'destructive' | 'success';

export interface ToastItem {
    id: string;
    title?: string;
    description?: string;
    variant?: ToastVariant;
}

interface ToastStore {
    toasts: ToastItem[];
    add: (toast: Omit<ToastItem, 'id'>) => void;
    remove: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
    toasts: [],
    add: (toast) => set((state) => ({
        toasts: [...state.toasts, { id: Math.random().toString(36).slice(2), ...toast }],
    })),
    remove: (id) => set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));

export function useToast() {
    const add = useToastStore((s) => s.add);
    return {
        toast: add,
    };
}
