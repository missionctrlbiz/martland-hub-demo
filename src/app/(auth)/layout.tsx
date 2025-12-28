import Image from 'next/image';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen grid md:grid-cols-2">
            {/* Left Side - Lifestyle Image (Desktop Only) */}
            <div className="hidden md:block relative bg-gradient-primary">
                <div className="absolute inset-0 bg-[url('/images/lifestyle.jpg')] bg-cover bg-center opacity-30" />
                <div className="relative z-10 flex flex-col justify-center h-full p-12 text-white">
                    <div className="space-y-6 max-w-lg">
                        <Image
                            src="/images/logo.png"
                            alt="Martland Hub Logo"
                            width={160}
                            height={50}
                            className="h-12 w-auto brightness-0 invert"
                        />
                        <h1 className="text-4xl font-bold leading-tight">
                            Welcome to the Future of Lifestyle
                        </h1>
                        <p className="text-lg text-white/80">
                            One ID gives you infinite access to a world of fitness, beauty, retail, and entertainment.
                        </p>
                        <div className="flex items-center space-x-8 pt-6">
                            <div>
                                <div className="text-3xl font-bold">10K+</div>
                                <div className="text-sm text-white/60">Active Members</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold">4</div>
                                <div className="text-sm text-white/60">Service Hubs</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold">24/7</div>
                                <div className="text-sm text-white/60">Access</div>
                            </div>
                        </div>
                    </div>
                </div>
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
