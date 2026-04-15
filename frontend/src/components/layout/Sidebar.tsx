import React from 'react';

export const Sidebar = () => {
    return (
        <aside className="w-64 glass-card h-screen fixed left-0 top-0 pt-24 px-4 hidden md:block">
            <ul className="space-y-4">
                <li className="text-foreground hover:text-primary cursor-pointer">Dashboard</li>
                <li className="text-foreground hover:text-primary cursor-pointer">Chat</li>
                <li className="text-foreground hover:text-primary cursor-pointer">Vault</li>
                <li className="text-foreground hover:text-primary cursor-pointer">Safety</li>
                <li className="text-foreground hover:text-primary cursor-pointer">Lawyers</li>
            </ul>
        </aside>
    );
};
