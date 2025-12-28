'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const recoverySchema = z.object({
    email: z.string().email('Invalid email address'),
});

type RecoveryFormData = z.infer<typeof recoverySchema>;

export default function RecoveryPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RecoveryFormData>({
        resolver: zodResolver(recoverySchema),
    });

    const onSubmit = async (data: RecoveryFormData) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));

            toast({
                title: 'Recovery link sent!',
                description: 'Check your email for password reset instructions.',
            });

            setTimeout(() => router.push('/login'), 2000);
        } catch (error) {
            toast({
                title: 'Error',
                description: 'Something went wrong. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <Link
                href="/login"
                className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Login
            </Link>

            <div className="space-y-4 text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-[#FF8C42] to-[#FF7A2E] flex items-center justify-center">
                    <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold">Forgot Password?</h1>
                <p className="text-muted-foreground max-w-sm mx-auto">
                    Don&apos;t worry! It happens. Please enter the address associated with your account.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="email">Enter Registered Phone/Email</Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            id="email"
                            type="email"
                            placeholder="name@example.com"
                            className="pl-10 h-12"
                            {...register('email')}
                            autoFocus
                        />
                    </div>
                    {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                    )}
                </div>

                <Button
                    type="submit"
                    className="w-full h-12 bg-[#FF8C42] hover:bg-[#FF7A2E] text-white font-semibold text-base"
                    disabled={isLoading}
                >
                    {isLoading ? 'Sending Recovery Link...' : 'Send Recovery Link →'}
                </Button>
            </form>

            <div className="pt-6 text-center">
                <p className="text-sm text-muted-foreground">
                    Need more help?{' '}
                    <Link href="/contact" className="text-[#FF8C42] hover:underline font-medium">
                        Contact Support
                    </Link>
                </p>
            </div>
        </div>
    );
}
