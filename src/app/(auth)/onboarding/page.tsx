'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Upload, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import confetti from 'canvas-confetti';

const interests = [
    { id: 'fitness', label: 'Fitness & Gains', emoji: '💪', image: '/images/fitness.jpg' },
    { id: 'gaming', label: 'Gaming & Esports', emoji: '🎮', image: '/images/gaming.jpg' },
    { id: 'spa', label: 'Relaxation & Spa', emoji: '🧘', image: '/images/spa.jpg' },
    { id: 'tech', label: 'Tech & Gadgets', emoji: '📱', image: '/images/tech.jpg' },
    { id: 'grocery', label: 'Grocery Shopping', emoji: '🥬', image: '/images/grocery.jpg' },
    { id: 'coworking', label: 'Co-working', emoji: '💼', image: '/images/coworking.jpg' },
];

export default function OnboardingPage() {
    const router = useRouter();
    const { updateProfile } = useAuth();
    const [step, setStep] = useState(1);
    const [direction, setDirection] = useState(1);

    // Form data
    const [avatar, setAvatar] = useState('');
    const [name, setName] = useState('');
    const [dob, setDob] = useState('September 13, 1995');
    const [location, setLocation] = useState('Ogba, Lagos');
    const [selectedInterests, setSelectedInterests] = useState<string[]>(['fitness', 'gaming']);

    const totalSteps = 4;
    const progress = (step / totalSteps) * 100;

    const handleNext = () => {
        if (step === totalSteps) {
            handleComplete();
        } else {
            setDirection(1);
            setStep(step + 1);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setDirection(-1);
            setStep(step - 1);
        }
    };

    const handleComplete = async () => {
        // Update profile
        updateProfile({
            name,
            dateOfBirth: dob,
            location,
            interests: selectedInterests,
            avatar,
        });

        // Trigger confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF8C42', '#001F3F', '#FFD700'],
        });

        // Redirect after animation
        setTimeout(() => router.push('/dashboard'), 2000);
    };

    const toggleInterest = (id: string) => {
        setSelectedInterests(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const canProceed = () => {
        switch (step) {
            case 1:
                return name.trim().length > 0;
            case 2:
                return dob && location;
            case 3:
                return selectedInterests.length > 0;
            default:
                return true;
        }
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Progress Bar */}
            {step < totalSteps && (
                <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
                    <div className="container max-w-md mx-auto px-4 py-4">
                        <div className="flex items-center justify-between mb-2">
                            <button
                                type="button"
                                aria-label="Go back"
                                title="Go back"
                                onClick={handleBack}
                                className="p-2 rounded-lg hover:bg-muted transition-colors"
                                disabled={step === 1}
                            >
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <span className="text-sm font-medium text-muted-foreground">
                                Step {step} of {totalSteps}
                            </span>
                        </div>
                        <div className="h-1 bg-muted rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-[#FF8C42]"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="container max-w-md mx-auto px-4 pt-24 pb-12">
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: 'spring', stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 },
                        }}
                    >
                        {step === 1 && <Step1 name={name} setName={setName} avatar={avatar} setAvatar={setAvatar} />}
                        {step === 2 && <Step2 dob={dob} setDob={setDob} location={location} setLocation={setLocation} />}
                        {step === 3 && <Step3 selectedInterests={selectedInterests} toggleInterest={toggleInterest} />}
                        {step === 4 && <Step4 />}
                    </motion.div>
                </AnimatePresence>

                {step < totalSteps && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <Button
                            onClick={handleNext}
                            disabled={!canProceed()}
                            className="w-full h-12 bg-[#FF8C42] hover:bg-[#FF7A2E] text-white font-semibold text-base mt-8"
                        >
                            {step === 3 ? 'Complete Setup' : 'Continue'}
                        </Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

type Step1Props = {
    name: string;
    setName: React.Dispatch<React.SetStateAction<string>>;
    avatar: string;
    setAvatar: React.Dispatch<React.SetStateAction<string>>;
};

type Step2Props = {
    dob: string;
    setDob: React.Dispatch<React.SetStateAction<string>>;
    location: string;
    setLocation: React.Dispatch<React.SetStateAction<string>>;
};

type Step3Props = {
    selectedInterests: string[];
    toggleInterest: (id: string) => void;
};

function Step1({ name, setName, avatar, setAvatar }: Step1Props) {
    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold">Create your profile</h1>
                <p className="text-muted-foreground">
                    Add your details to personalize your experience.
                </p>
            </div>

            <div className="flex flex-col items-center space-y-6">
                <div className="relative">
                    <div className="h-32 w-32 rounded-full bg-gradient-to-br from-[#FF8C42] to-[#FF7A2E] flex items-center justify-center">
                        {avatar ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={avatar} alt="Avatar" className="h-full w-full rounded-full object-cover" />
                        ) : (
                            <svg className="h-16 w-16 text-white/50" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                            </svg>
                        )}
                    </div>
                    <input
                        id="avatar-input"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                const url = URL.createObjectURL(file);
                                setAvatar(url);
                            }
                        }}
                    />
                    <button
                        type="button"
                        aria-label="Upload avatar"
                        title="Upload avatar"
                        className="absolute bottom-0 right-0 h-10 w-10 rounded-full bg-[#FF8C42] text-white flex items-center justify-center shadow-lg hover:bg-[#FF7A2E] transition-colors"
                        onClick={() => document.getElementById('avatar-input')?.click()}
                    >
                        <Upload className="h-5 w-5" />
                    </button>
                </div>

                <div className="w-full space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                        id="name"
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-12 text-base"
                        autoFocus
                    />
                </div>
            </div>
        </div>
    );
}

function Step2({ dob, setDob, location, setLocation }: Step2Props) {
    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold">Tell us about you</h1>
                <p className="text-muted-foreground">
                    This helps us tailor your experience and provide personalized recommendations.
                </p>
            </div>

            <div className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input
                        id="dob"
                        type="text"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="h-12 text-base"
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                        id="location"
                        type="text"
                        placeholder="City, State"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="h-12 text-base"
                    />
                </div>
            </div>
        </div>
    );
}

function Step3({ selectedInterests, toggleInterest }: Step3Props) {
    return (
        <div className="space-y-8">
            <div className="space-y-2 text-center">
                <h1 className="text-3xl font-bold">
                    What brings you to <span className="text-[#FF8C42]">Martland Hub</span>?
                </h1>
                <p className="text-muted-foreground">Select all that apply to you.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {interests.map((interest) => {
                    const isSelected = selectedInterests.includes(interest.id);
                    return (
                        <button
                            key={interest.id}
                            onClick={() => toggleInterest(interest.id)}
                            className={`relative h-40 rounded-2xl overflow-hidden transition-all ${isSelected ? 'ring-4 ring-[#FF8C42]' : 'ring-1 ring-border'
                                }`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                                <span className="text-3xl mb-2">{interest.emoji}</span>
                                <span className="text-sm font-semibold text-center">{interest.label}</span>
                            </div>
                            {isSelected && (
                                <div className="absolute top-2 right-2 h-6 w-6 rounded-full bg-[#FF8C42] flex items-center justify-center">
                                    <Check className="h-4 w-4 text-white" />
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>

            <p className="text-center text-sm text-muted-foreground">
                I&apos;m just browsing for now.
            </p>
        </div>
    );
}

function Step4() {
    const { user } = useAuth();

    return (
        <div className="space-y-8 text-center py-12">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-[#FF8C42] to-[#FF7A2E] flex items-center justify-center"
            >
                <Check className="h-12 w-12 text-white" />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h1 className="text-4xl font-bold mb-2">
                    You are all set, {user?.name?.split(' ')[0]}!
                </h1>
                <p className="text-xl text-muted-foreground">Your ecosystem is ready.</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-[#001F3F] to-[#003366] text-white rounded-3xl p-8 shadow-2xl max-w-sm mx-auto"
            >
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-xl bg-[#FF8C42]">
                            <svg className="h-10 w-10 text-white p-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <circle cx="12" cy="12" r="3" strokeWidth="2" />
                                <circle cx="12" cy="5" r="1" fill="currentColor" />
                                <circle cx="12" cy="19" r="1" fill="currentColor" />
                                <circle cx="5" cy="12" r="1" fill="currentColor" />
                                <circle cx="19" cy="12" r="1" fill="currentColor" />
                            </svg>
                        </div>
                        <div className="text-left">
                            <div className="text-xs uppercase tracking-wider opacity-80">Martland</div>
                            <div className="font-bold">Hub ID</div>
                        </div>
                    </div>
                    <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">
                        PLATINUM
                    </div>
                </div>

                <div className="space-y-4 text-left">
                    <div>
                        <div className="text-xs uppercase tracking-wider opacity-60 mb-1">Member Name</div>
                        <div className="text-2xl font-bold">{user?.name || 'Alex Doe'}</div>
                    </div>

                    <div className="flex items-center space-x-8">
                        <div>
                            <div className="text-xs uppercase tracking-wider opacity-60 mb-1">ID Number</div>
                            <div className="font-mono font-bold">M - {user?.id?.split('-')[1] || '8821'}</div>
                        </div>
                        <div>
                            <div className="text-xs uppercase tracking-wider opacity-60 mb-1">Issued</div>
                            <div className="font-mono font-bold">10/23</div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/20 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs opacity-80">
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                        </svg>
                        <span>Tap to access</span>
                    </div>
                    <div className="h-12 w-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
            >
                <Button
                    onClick={() => window.location.href = '/dashboard'}
                    className="w-full h-12 bg-[#FF8C42] hover:bg-[#FF7A2E] text-white font-semibold text-base"
                >
                    Enter Dashboard →
                </Button>
            </motion.div>

            <p className="text-xs text-muted-foreground">
                SECURE DIGITAL ID • VERIFIED BY OGBA INVENTORY
            </p>
        </div>
    );
}
