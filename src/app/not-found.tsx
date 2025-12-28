import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#1E1B18] flex flex-col items-center justify-center text-white px-4">
            <div className="text-center space-y-8 animate-fadeInUp">
                <h1 className="text-[150px] font-bold leading-none text-[#FFA500] opacity-20 select-none">
                    404
                </h1>
                <div className="space-y-4 relative -mt-20">
                    <h2 className="text-4xl font-bold tracking-tight">Page Not Found</h2>
                    <p className="text-gray-400 max-w-md mx-auto text-lg">
                        The page you are looking for doesn&apos;t exist or has been moved.
                    </p>
                </div>

                <div className="pt-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-[#FFA500] text-white px-8 py-3 rounded-full font-medium hover:bg-[#FF8C00] transition-all transform hover:scale-105"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Return Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
