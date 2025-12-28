# 🚀 Martland Hub Demo

**The Ultimate Lifestyle Super App** - A comprehensive PWA integrating fitness, beauty, retail, and gaming into one seamless experience.

[![Next.js](https://img.shields.io/badge/Next.js-15.5.9-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

## ✨ Features

### 🌐 Public Marketing Layer

- **Master Landing Page** - "Super App" gateway with hero section, service grid, and download CTAs
- **Service Landing Pages** - Dedicated pages for Fit, Style, Shop, and Play verticals
- **Responsive Design** - Optimized for web and mobile devices

### 🔐 Authentication & Onboarding

- **Login/Signup Flow** - Native mobile feel with biometric simulation
- **OTP Verification** - 4-digit input with countdown timer and auto-fill
- **Multi-Step Onboarding Wizard** - Avatar upload, demographics, interest selector, and goal preferences
- **Digital ID Card** - Confetti animation with exclusive member card reveal

### 📱 PWA Dashboard (Private User Space)

- **Unified Wallet** - Balance display with transaction history and top-up functionality
- **Quick Access Grid** - Fast navigation to all service verticals
- **Activity Feed** - Real-time updates and notifications
- **Bottom Navigation** - Fixed mobile navigation with floating QR scan button
- **Dark Mode Support** - Theme toggle for user preference

### 🏋️ Service Verticals

#### Martland Fit

- Live gym capacity tracker
- Class schedule with booking system
- Digital access pass with QR code
- Real-time countdown timer

#### Martland Style

- Lookbook image carousel
- Service menu with booking drawer
- Stylist selection interface
- Time slot picker

#### Martland Shop

- Product grid with department filters (Pharmacy, Mart, Tech)
- Shopping cart with persistent state
- Order tracking with map view
- WhatsApp checkout integration

#### Martland Play

- Dark mode gaming hub
- Interactive seat map with real-time availability
- Tournament bracket view
- Gaming equipment showcase

## 🏗️ Architecture

### Route Groups Structure

```
/src
├── app
│   ├── (marketing)         # Public pages with navbar & footer
│   ├── (auth)              # Authentication flow with clean layouts
│   └── (pwa)               # Protected app with mobile-first shell
├── components
│   ├── ui/                 # Reusable UI primitives
│   ├── shared/             # Common components
│   ├── marketing/          # Landing page sections
│   └── pwa/                # App-specific widgets
├── hooks
│   ├── use-auth.ts         # Authentication state (Zustand)
│   ├── use-cart.ts         # Shopping cart state
│   └── use-booking.ts      # Booking management
└── lib
    ├── types.ts            # TypeScript interfaces
    ├── mock-data.ts        # Demo data
    └── utils.ts            # Helper functions
```

## 🛠️ Tech Stack

### Core Framework

- **Next.js 15.5.9** - App Router with server/client components
- **React 19** - Latest React features
- **TypeScript 5** - Type-safe development

### Styling & UI

- **Tailwind CSS 3.4.1** - Utility-first styling
- **Radix UI Primitives** - Accessible component foundation via Shadcn
- **Framer Motion 11.15.0** - Smooth animations and transitions
- **Lucide React** - Consistent iconography
- **MTN Brighter Sans** - Custom brand typography (11 font weights)

### State Management

- **Zustand 5.0.2** - Lightweight state management with localStorage persistence
- **React Hook Form 7.54.2** - Performant form handling
- **Zod 3.24.1** - Schema validation

### PWA Features

- **QRCode.react** - QR code generation for access passes
- **Canvas Confetti** - Celebration effects
- **React CountUp** - Animated number transitions

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/martland-hub-demo.git
cd martland-hub-demo

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 🎨 Brand Colors

- **Navy Blue (Primary)**: `#001F3F` - Professional, trustworthy
- **Energetic Orange (Accent)**: `#FF8C42` - Action, engagement

## 📦 Key Dependencies

```json
{
  "next": "15.5.9",
  "react": "19.0.0",
  "typescript": "5.0.0",
  "tailwindcss": "3.4.1",
  "zustand": "5.0.2",
  "framer-motion": "11.15.0",
  "react-hook-form": "7.54.2",
  "zod": "3.24.1",
  "@radix-ui/react-slot": "^1.1.1",
  "qrcode.react": "4.1.0",
  "canvas-confetti": "1.9.3",
  "react-countup": "6.5.3"
}
```

## 🎯 Demo Credentials

For testing the authentication flow:

- **Email**: `demo@martland.com`
- **Password**: `demo123`
- **OTP Code**: `1234`

## 📱 PWA Features

- **Offline Support** - Service worker for offline functionality
- **Installable** - Add to home screen capability
- **Push Notifications** - Real-time updates (coming soon)
- **Biometric Auth** - Fingerprint/Face ID simulation

## 🔒 Security Note

This is a **demo application** with mock authentication. For production use:

- Implement proper backend authentication (JWT, OAuth)
- Use secure password hashing (bcrypt, Argon2)
- Add HTTPS/SSL certificates
- Implement rate limiting and CSRF protection

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ for demonstration purposes

---

**Note**: This is a frontend demo using mock data and localStorage for state persistence. No backend server is required to run the application.
