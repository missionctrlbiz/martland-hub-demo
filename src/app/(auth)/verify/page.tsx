'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { RotateCcw } from 'lucide-react';

export default function VerifyPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [otp, setOtp] = useState(['', '', '', '']);
    const [countdown, setCountdown] = useState(29);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    useEffect(() => {
        // Auto-focus first input
        inputRefs.current[0]?.focus();
    }, []);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    const handleChange = (index: number, value: string) => {
        // Only allow numbers
        if (value && !/^\d+$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); // Only take last character
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }

        // Auto-submit when all filled
        if (newOtp.every(digit => digit) && index === 3) {
            handleVerify(newOtp.join(''));
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text').slice(0, 4);
        if (!/^\d+$/.test(pastedData)) return;

        const newOtp = pastedData.split('').concat(['', '', '', '']).slice(0, 4);
        setOtp(newOtp);

        // Focus last filled input
        const lastFilledIndex = Math.min(pastedData.length - 1, 3);
        inputRefs.current[lastFilledIndex]?.focus();

        if (pastedData.length === 4) {
            handleVerify(pastedData);
        }
    };

    const handleVerify = async (code: string) => {
        // Simulate verification
        if (code === '1234') {
            toast({
                title: 'Verification successful!',
                description: 'Redirecting to onboarding...',
            });
            setTimeout(() => router.push('/onboarding'), 500);
        } else {
            toast({
                title: 'Invalid code',
                description: 'Please enter the correct verification code.',
                variant: 'destructive',
            });
            setOtp(['', '', '', '']);
            inputRefs.current[0]?.focus();
        }
    };

    const handleResend = () => {
        setCountdown(29);
        toast({
            title: 'Code resent',
            description: 'A new verification code has been sent.',
        });
    };

    return (
        <div className="space-y-8">
            {/* SMS Notification Banner */}
            <div className="bg-gradient-to-r from-[#FF8C42] to-[#FF7A2E] text-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium">1234 is your code</p>
                            <p className="text-xs opacity-90">Messages • Now</p>
                        </div>
                    </div>
                    <Button
                        size="sm"
                        className="bg-white/20 hover:bg-white/30 text-white border-0"
                    >
                        Auto-fill
                    </Button>
                </div>
            </div>

            <div className="space-y-3 text-center">
                <h1 className="text-3xl font-bold">Verify your Number</h1>
                <p className="text-muted-foreground">
                    Please enter the 4 digit code sent to
                    <br />
                    <span className="font-medium text-foreground">+1 (555) *** - **89</span>
                </p>
            </div>

            {/* OTP Input */}
            <div className="flex justify-center gap-3">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => {
                            inputRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={index === 0 ? handlePaste : undefined}
                        aria-label={`Verification code digit ${index + 1}`}
                        className={`h-16 w-16 text-center text-2xl font-bold rounded-2xl border-2 transition-all ${digit
                            ? 'border-[#FF8C42] bg-[#FF8C42]/5 text-[#FF8C42]'
                            : 'border-border bg-background'
                            } focus:outline-none focus:ring-2 focus:ring-[#FF8C42] focus:border-transparent`}
                    />
                ))}
            </div>

            {/* Resend Code */}
            <div className="text-center">
                {countdown > 0 ? (
                    <p className="text-sm text-muted-foreground">
                        Resend Code in{' '}
                        <span className="font-mono font-semibold text-[#FF8C42]">
                            00:{countdown.toString().padStart(2, '0')}
                        </span>
                    </p>
                ) : (
                    <Button
                        variant="ghost"
                        onClick={handleResend}
                        className="text-[#FF8C42] hover:text-[#FF7A2E] hover:bg-[#FF8C42]/10"
                    >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Resend Code
                    </Button>
                )}
            </div>

            {/* Help Text */}
            <div className="pt-4 text-center">
                <p className="text-xs text-muted-foreground">
                    Demo: Use code <strong className="text-foreground">1234</strong> to continue
                </p>
            </div>
        </div>
    );
}
