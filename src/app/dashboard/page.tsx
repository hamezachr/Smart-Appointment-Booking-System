'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Card from '@/components/Card';
import Button from '@/components/Button';
import LoadingSpinner from '@/components/LoadingSpinner';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Appointment {
    id: string;
    status: string;
    note?: string;
    createdAt: string;
    service: {
        name: string;
        durationMinutes: number;
    };
    timeSlot: {
        startAt: string;
        endAt: string;
    };
}

export default function DashboardPage() {
    const { data: session } = useSession();
    const router = useRouter();
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await fetch('/api/appointments');
            const data = await response.json();
            setAppointments(data.appointments || []);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancelAppointment = async (id: string) => {
        if (!confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) {
            return;
        }

        try {
            const response = await fetch(`/api/appointments/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: 'CANCELLED' }),
            });

            if (response.ok) {
                fetchAppointments();
            } else {
                const data = await response.json();
                alert(data.error || 'Erreur lors de l\'annulation');
            }
        } catch (error) {
            alert('Erreur lors de l\'annulation');
        }
    };

    const upcomingAppointments = appointments.filter(
        (apt) => new Date(apt.timeSlot.startAt) >= new Date() && apt.status !== 'CANCELLED'
    );

    const pastAppointments = appointments.filter(
        (apt) => new Date(apt.timeSlot.startAt) < new Date() || apt.status === 'CANCELLED'
    );

    const getStatusBadge = (status: string) => {
        const styles = {
            PENDING: 'bg-yellow-100 text-yellow-800',
            CONFIRMED: 'bg-green-100 text-green-800',
            REJECTED: 'bg-red-100 text-red-800',
            CANCELLED: 'bg-gray-100 text-gray-800',
        };

        const labels = {
            PENDING: 'En attente',
            CONFIRMED: 'Confirmé',
            REJECTED: 'Refusé',
            CANCELLED: 'Annulé',
        };

        return (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status as keyof typeof styles]}`}>
                {labels[status as keyof typeof labels]}
            </span>
        );
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    Bienvenue, {session?.user?.name} 👋
                </h1>
                <p className="text-gray-600">Gérez vos rendez-vous facilement</p>
            </div>

            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <Card>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Total</p>
                            <p className="text-3xl font-bold text-gray-900">{appointments.length}</p>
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
                            <p className="text-gray-600 text-sm">À venir</p>
                            <p className="text-3xl font-bold text-green-600">{upcomingAppointments.length}</p>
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
                            <p className="text-gray-600 text-sm">Passés</p>
                            <p className="text-3xl font-bold text-gray-600">{pastAppointments.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Quick Action */}
            <div className="mb-8">
                <Link href="/book">
                    <Button size="lg">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Nouveau rendez-vous
                    </Button>
                </Link>
            </div>

            {/* Upcoming Appointments */}
            <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Rendez-vous à venir</h2>
                {upcomingAppointments.length === 0 ? (
                    <Card>
                        <p className="text-gray-600 text-center py-8">Aucun rendez-vous à venir</p>
                    </Card>
                ) : (
                    <div className="grid gap-4">
                        {upcomingAppointments.map((appointment) => (
                            <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-xl font-semibold text-gray-900">
                                                {appointment.service.name}
                                            </h3>
                                            {getStatusBadge(appointment.status)}
                                        </div>
                                        <div className="space-y-1 text-gray-600">
                                            <p className="flex items-center gap-2">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                {format(new Date(appointment.timeSlot.startAt), 'EEEE d MMMM yyyy', { locale: fr })}
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                {format(new Date(appointment.timeSlot.startAt), 'HH:mm')} - {format(new Date(appointment.timeSlot.endAt), 'HH:mm')}
                                            </p>
                                            {appointment.note && (
                                                <p className="flex items-center gap-2 text-sm italic">
                                                    📝 {appointment.note}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Link href={`/appointments/${appointment.id}`}>
                                            <Button variant="outline" size="sm">
                                                Détails
                                            </Button>
                                        </Link>
                                        {appointment.status === 'PENDING' || appointment.status === 'CONFIRMED' ? (
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handleCancelAppointment(appointment.id)}
                                            >
                                                Annuler
                                            </Button>
                                        ) : null}
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {/* Past Appointments */}
            {pastAppointments.length > 0 && (
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Historique</h2>
                    <div className="grid gap-4">
                        {pastAppointments.slice(0, 5).map((appointment) => (
                            <Card key={appointment.id} className="opacity-75">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-700">
                                                {appointment.service.name}
                                            </h3>
                                            {getStatusBadge(appointment.status)}
                                        </div>
                                        <p className="text-gray-600 text-sm">
                                            {format(new Date(appointment.timeSlot.startAt), 'EEEE d MMMM yyyy à HH:mm', { locale: fr })}
                                        </p>
                                    </div>
                                    <Link href={`/appointments/${appointment.id}`}>
                                        <Button variant="outline" size="sm">
                                            Voir
                                        </Button>
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
