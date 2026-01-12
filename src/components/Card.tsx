'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
    onClick?: () => void;
    glass?: boolean;
}

export default function Card({ children, className, hover = false, onClick, glass = false }: CardProps) {
    return (
        <div
            className={clsx(
                'rounded-2xl p-6 backdrop-blur-sm transition-all duration-300',
                glass ? 'glass-strong' : 'bg-white/95 shadow-xl border border-white/20',
                hover && 'card-hover cursor-pointer',
                className
            )}
            onClick={onClick}
        >
            {children}
        </div>
    );
}
