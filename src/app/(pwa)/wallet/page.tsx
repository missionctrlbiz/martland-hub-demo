'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { transactions } from '@/lib/mock-data';
import { formatCurrency, formatDate, formatTime } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import CountUp from 'react-countup';

export default function WalletPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user } = useAuth();
    const [showTopUpDialog, setShowTopUpDialog] = useState(searchParams?.get('action') === 'topup');
    const [topUpAmount, setTopUpAmount] = useState('');

    const quickAmounts = [5000, 10000, 20000, 50000];

    return (
        <div className="min-h-screen bg-background pb-6">
            {/* Header */}
            <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
                <div className="px-4 py-4">
                    <div className="flex items-center space-x-3">
                        <button
                            type="button"
                            aria-label="Go back"
                            title="Go back"
                            onClick={() => router.back()}
                            className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <div>
                            <p className="text-sm text-muted-foreground">Good Afternoon,</p>
                            <h1 className="text-xl font-bold">Tobi</h1>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-4 space-y-6 mt-6">
                {/* Balance Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <Card className="gradient-primary text-white p-6 shadow-xl border-0">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <p className="text-white/80 text-sm mb-2">Total Balance</p>
                                <h2 className="text-5xl font-bold">
                                    ₦<CountUp end={user?.walletBalance || 45000} duration={2} separator="," decimals={2} />
                                </h2>
                            </div>
                            <button
                                type="button"
                                aria-label="Copy wallet details"
                                title="Copy wallet details"
                                className="p-2 rounded-full bg-white/10 backdrop-blur-sm"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                            </button>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <button
                                onClick={() => setShowTopUpDialog(true)}
                                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all active:scale-95"
                            >
                                <Plus className="h-6 w-6 mx-auto mb-2" />
                                <span className="text-sm font-medium">Top Up</span>
                            </button>
                            <button className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all active:scale-95">
                                <svg className="h-6 w-6 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                </svg>
                                <span className="text-sm font-medium">Transfer</span>
                            </button>
                            <button className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all active:scale-95">
                                <Clock className="h-6 w-6 mx-auto mb-2" />
                                <span className="text-sm font-medium">History</span>
                            </button>
                        </div>
                    </Card>
                </motion.div>

                {/* Transaction History */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Transaction History</h3>
                    <div className="space-y-3">
                        {transactions.map((transaction, index) => (
                            <motion.div
                                key={transaction.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${transaction.type === 'credit'
                                                ? 'bg-green-500/10'
                                                : 'bg-red-500/10'
                                                }`}>
                                                {transaction.type === 'credit' ? (
                                                    <TrendingUp className="h-5 w-5 text-green-500" />
                                                ) : (
                                                    <TrendingDown className="h-5 w-5 text-red-500" />
                                                )}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-sm">{transaction.description}</h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">
                                                    {formatDate(transaction.timestamp)} • {formatTime(transaction.timestamp)}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-bold ${transaction.type === 'credit' ? 'text-green-500' : 'text-foreground'
                                                }`}>
                                                {transaction.type === 'credit' ? '+' : '-'}{formatCurrency(transaction.amount)}
                                            </p>
                                            {transaction.category && (
                                                <span className="text-xs text-muted-foreground">
                                                    {transaction.category}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top Up Dialog */}
            <Dialog open={showTopUpDialog} onOpenChange={setShowTopUpDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Top Up Wallet</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="amount">Enter Amount</Label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                                    ₦
                                </span>
                                <Input
                                    id="amount"
                                    type="number"
                                    placeholder="0.00"
                                    value={topUpAmount}
                                    onChange={(e) => setTopUpAmount(e.target.value)}
                                    className="pl-8 h-12 text-lg"
                                />
                            </div>
                        </div>

                        <div>
                            <Label className="text-sm text-muted-foreground mb-3 block">Quick Select</Label>
                            <div className="grid grid-cols-2 gap-3">
                                {quickAmounts.map((amount) => (
                                    <button
                                        key={amount}
                                        onClick={() => setTopUpAmount(amount.toString())}
                                        className="h-12 rounded-lg border-2 border-border hover:border-[#FF8C42] hover:bg-[#FF8C42]/5 transition-all font-semibold"
                                    >
                                        ₦{amount.toLocaleString()}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <Button
                            className="w-full h-12 bg-[#FF8C42] hover:bg-[#FF7A2E] text-white font-semibold"
                            disabled={!topUpAmount || Number(topUpAmount) <= 0}
                        >
                            Continue to Payment
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}
