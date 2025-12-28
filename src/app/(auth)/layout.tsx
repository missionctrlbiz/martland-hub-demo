import { AuthSlider } from '@/components/auth/auth-slider';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen grid md:grid-cols-2">
            {/* Left Side - Lifestyle Slider (Desktop Only) */}
            <div className="hidden md:block relative bg-black h-full">
                <AuthSlider />
            </div>

            {/* Right Side - Auth Forms */}
            <div className="flex items-center justify-center p-6 md:p-12 bg-background">
                <div className="w-full max-w-md">
                    {children}
                </div>
            </div>
        </div>
    );
}
