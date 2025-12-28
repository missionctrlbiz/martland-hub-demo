'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Booking, GymClass } from '@/lib/types';

interface BookingState {
    bookings: Booking[];
    bookedClasses: Set<string>;
    addBooking: (booking: Omit<Booking, 'id'>) => void;
    cancelBooking: (bookingId: string) => void;
    isClassBooked: (classId: string) => boolean;
    bookClass: (gymClass: GymClass, date: string) => void;
}

export const useBooking = create<BookingState>()(
    persist(
        (set, get) => ({
            bookings: [],
            bookedClasses: new Set<string>(),

            addBooking: (booking: Omit<Booking, 'id'>) => {
                const newBooking: Booking = {
                    ...booking,
                    id: `bk-${Date.now()}`,
                };
                set({ bookings: [...get().bookings, newBooking] });
            },

            cancelBooking: (bookingId: string) => {
                const booking = get().bookings.find((b) => b.id === bookingId);
                if (booking && booking.type === 'gym') {
                    const bookedClasses = new Set(get().bookedClasses);
                    bookedClasses.delete(booking.service);
                    set({
                        bookings: get().bookings.filter((b) => b.id !== bookingId),
                        bookedClasses,
                    });
                } else {
                    set({
                        bookings: get().bookings.filter((b) => b.id !== bookingId),
                    });
                }
            },

            isClassBooked: (classId: string) => {
                return get().bookedClasses.has(classId);
            },

            bookClass: (gymClass: GymClass, date: string) => {
                const booking: Omit<Booking, 'id'> = {
                    type: 'gym',
                    service: gymClass.id,
                    date,
                    time: gymClass.time,
                    status: 'upcoming',
                    provider: gymClass.instructor,
                };

                get().addBooking(booking);

                const bookedClasses = new Set(get().bookedClasses);
                bookedClasses.add(gymClass.id);
                set({ bookedClasses });
            },
        }),
        {
            name: 'martland-bookings',
        }
    )
);
