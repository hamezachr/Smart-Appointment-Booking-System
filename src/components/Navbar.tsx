'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import Button from './Button';

export default function Navbar() {
    const pathname = usePathname();
    const { data: session, status } = useSession();

    const isActive = (path: string) => pathname === path;

    const handleSignOut = async () => {
        await signOut({ callbackUrl: '/' });
    };

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">SA</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900 hidden sm:inline">
                            Smart Appointment
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex items-center space-x-4">
                        {status === 'loading' ? (
                            <div className="w-20 h-8 bg-gray-200 animate-pulse rounded"></div>
                        ) : session ? (
                            <>
                                {session.user.role === 'ADMIN' ? (
                                    <>
                                        <Link
                                            href="/admin"
                                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/admin')
                                                    ? 'bg-primary-100 text-primary-700'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                        >
                                            Tableau de bord
                                        </Link>
                                        <Link
                                            href="/admin/slots"
                                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/admin/slots')
                                                    ? 'bg-primary-100 text-primary-700'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                        >
                                            Créneaux
                                        </Link>
                                        <Link
                                            href="/admin/appointments"
                                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/admin/appointments')
                                                    ? 'bg-primary-100 text-primary-700'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                        >
                                            Rendez-vous
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/dashboard"
                                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/dashboard')
                                                    ? 'bg-primary-100 text-primary-700'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                        >
                                            Mes rendez-vous
                                        </Link>
                                        <Link
                                            href="/book"
                                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/book')
                                                    ? 'bg-primary-100 text-primary-700'
                                                    : 'text-gray-700 hover:bg-gray-100'
                                                }`}
                                        >
                                            Réserver
                                        </Link>
                                    </>
                                )}
                                <div className="border-l border-gray-300 h-8 mx-2"></div>
                                <span className="text-sm text-gray-600 hidden md:inline">
                                    {session.user.name}
                                </span>
                                <Button variant="outline" size="sm" onClick={handleSignOut}>
                                    Déconnexion
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/auth/login">
                                    <Button variant="outline" size="sm">
                                        Connexion
                                    </Button>
                                </Link>
                                <Link href="/auth/register">
                                    <Button variant="primary" size="sm">
                                        Inscription
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
