export interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
    avatar?: string;
    dateOfBirth?: string;
    location?: string;
    interests?: string[];
    membershipTier: 'basic' | 'premium' | 'platinum';
    memberSince: string;
    walletBalance: number;
}

export interface GymClass {
    id: string;
    name: string;
    instructor: string;
    time: string;
    duration: number;
    intensity: 'low' | 'moderate' | 'high';
    capacity: number;
    enrolled: number;
    category: string;
    image?: string;
    description?: string;
}

export interface Stylist {
    id: string;
    name: string;
    specialty: string;
    rating: number;
    image: string;
    nextAvailable: string;
    bio?: string;
}

export interface Service {
    id: string;
    name: string;
    category: 'haircut' | 'spa' | 'manicure' | 'facial';
    duration: number;
    price: number;
    description?: string;
}

export interface Product {
    id: string;
    name: string;
    category: 'pharmacy' | 'supermarket' | 'electronics' | 'fitness';
    price: number;
    originalPrice?: number;
    image: string;
    inStock: boolean;
    rating?: number;
    description?: string;
    badge?: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Booking {
    id: string;
    type: 'gym' | 'salon' | 'gaming';
    service: string;
    date: string;
    time: string;
    status: 'upcoming' | 'completed' | 'cancelled';
    provider?: string;
}

export interface GamingSeat {
    id: string;
    seatNumber: string;
    type: 'console' | 'pc' | 'vr';
    status: 'available' | 'occupied' | 'reserved';
    pricePerHour: number;
}

export interface Tournament {
    id: string;
    name: string;
    game: string;
    startDate: string;
    endDate: string;
    prizePool: number;
    participants: number;
    maxParticipants: number;
    status: 'upcoming' | 'ongoing' | 'completed';
    image?: string;
}

export interface Notification {
    id: string;
    type: 'info' | 'success' | 'warning' | 'promo';
    title: string;
    message: string;
    timestamp: string;
    read: boolean;
    icon?: string;
}

export interface Transaction {
    id: string;
    type: 'debit' | 'credit';
    amount: number;
    description: string;
    timestamp: string;
    category?: string;
}
