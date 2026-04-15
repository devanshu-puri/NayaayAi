import React from 'react';
import { useStore } from '../../store/useStore';

export const Navbar = () => {
    const { user, walletAddress } = useStore();

    return (
        <nav className="sticky top-0 z-50 glass-card px-6 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
                <span className="text-2xl font-serif font-bold text-primary">NayaayAI</span>
            </div>
            <div className="flex space-x-4 items-center">
                <span>{user ? user.name : 'Login'}</span>
                {walletAddress ? (
                    <span className="text-sm font-mono text-secondary">{walletAddress.slice(0, 6)}...</span>
                ) : (
                    <button className="bg-primary text-white px-4 py-2 rounded-md">Connect Wallet</button>
                )}
            </div>
        </nav>
    );
};
