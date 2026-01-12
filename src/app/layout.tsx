import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Smart Appointment Booking - Système de Réservation',
    description: 'Réservez vos rendez-vous en ligne facilement et rapidement',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fr">
            <body className={inter.className}>
                <Providers>
                    <Navbar />
                    <main className="min-h-screen">{children}</main>
                    <footer className="bg-gray-900 text-white py-8 mt-16">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                            <p>&copy; 2024 Smart Appointment Booking. Tous droits réservés.</p>
                        </div>
                    </footer>
                </Providers>
            </body>
        </html>
    );
}
