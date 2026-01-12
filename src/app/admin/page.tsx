'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import Link from 'next/link';
import Button from '@/components/Button';

interface Stats {
    totalAppointments: number;
    pendingAppointments: number;
    confirmedToday: number;
    totalRevenue: number;
}

interface Appointment {
    id: string;
    status: string;
    createdAt: string;
    user: {
        name: string;
    };
    service: {
        name: string;
        price?: number;
    };
    timeSlot: {
        startAt: string;
    };
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<Stats>({
        totalAppointments: 0,
        pendingAppointments: 0,
        confirmedToday: 0,
        totalRevenue: 0,
    });
    const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await fetch('/api/appointments');
            const data = await response.json();
            const appointments = data.appointments || [];

            // Calculate stats
            const pending = appointments.filter((apt: Appointment) => apt.status === 'PENDING').length;

            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);

            const confirmedToday = appointments.filter((apt: Appointment) => {
                const aptDate = new Date(apt.timeSlot.startAt);
                return apt.status === 'CONFIRMED' && aptDate >= today && aptDate < tomorrow;
            }).length;

            const totalRevenue = appointments
                .filter((apt: Appointment) => apt.status === 'CONFIRMED')
                .reduce((sum: number, apt: Appointment) => sum + Number(apt.service.price || 0), 0);

            setStats({
                totalAppointments: appointments.length,
                pendingAppointments: pending,
                confirmedToday,
                totalRevenue,
            });

            setRecentAppointments(appointments.slice(0, 5));
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Tableau de bord Admin 👨‍💼</h1>
                <p className="text-gray-600">Vue d'ensemble de votre activité</p>
            </div>

            {/* KPI Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm mb-1">Total Rendez-vous</p>
                            <p className="text-3xl font-bold text-gray-900">{stats.totalAppointments}</p>
                        </div>
                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm mb-1">En attente</p>
                            <p className="text-3xl font-bold text-yellow-600">{stats.pendingAppointments}</p>
                        </div>
                        <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm mb-1">Confirmés aujourd'hui</p>
                            <p className="text-3xl font-bold text-green-600">{stats.confirmedToday}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>

                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm mb-1">Revenu Total</p>
                            <p className="text-3xl font-bold text-primary-600">{stats.totalRevenue}€</p>
                        </div>
                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <Card hover className="cursor-pointer">
                    <Link href="/admin/services" className="block">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900">Gérer les services</h3>
                                <p className="text-gray-600">Créer et modifier les offres</p>
                            </div>
                        </div>
                    </Link>
                </Card>

                <Card hover className="cursor-pointer">
                    <Link href="/admin/slots" className="block">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center">
                                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900">Gérer les créneaux</h3>
                                <p className="text-gray-600">Créer et gérer les disponibilités</p>
                            </div>
                        </div>
                    </Link>
                </Card>

                <Card hover className="cursor-pointer">
                    <Link href="/admin/appointments" className="block">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 bg-secondary-100 rounded-lg flex items-center justify-center">
                                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900">Gérer les rendez-vous</h3>
                                <p className="text-gray-600">Accepter, refuser ou modifier</p>
                            </div>
                        </div>
                    </Link>
                </Card>
            </div>

            {/* Recent Appointments */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Rendez-vous récents</h2>
                    <Link href="/admin/appointments">
                        <Button variant="outline" size="sm">
                            Voir tout
                        </Button>
                    </Link>
                </div>

                {recentAppointments.length === 0 ? (
                    <Card>
                        <p className="text-gray-600 text-center py-8">Aucun rendez-vous</p>
                    </Card>
                ) : (
                    <div className="grid gap-4">
                        {recentAppointments.map((appointment) => (
                            <Card key={appointment.id}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{appointment.service.name}</h3>
                                        <p className="text-sm text-gray-600">{appointment.user.name}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600">
                                            {new Date(appointment.timeSlot.startAt).toLocaleDateString('fr-FR')}
                                        </p>
                                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${appointment.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                            appointment.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                                                appointment.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                                                    'bg-gray-100 text-gray-800'
                                            }`}>
                                            {appointment.status === 'PENDING' ? 'En attente' :
                                                appointment.status === 'CONFIRMED' ? 'Confirmé' :
                                                    appointment.status === 'REJECTED' ? 'Refusé' : 'Annulé'}
                                        </span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
