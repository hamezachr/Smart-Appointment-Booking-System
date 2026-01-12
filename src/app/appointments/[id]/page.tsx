'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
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
    user: {
        name: string;
        email: string;
    };
    service: {
        name: string;
        description?: string;
        durationMinutes: number;
        price?: number;
    };
    timeSlot: {
        startAt: string;
        endAt: string;
    };
}

export default function AppointmentDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [appointment, setAppointment] = useState<Appointment | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isCancelling, setIsCancelling] = useState(false);

    useEffect(() => {
        if (params.id) {
            fetchAppointment();
        }
    }, [params.id]);

    const fetchAppointment = async () => {
        try {
            const response = await fetch(`/api/appointments/${params.id}`);
            if (response.ok) {
                const data = await response.json();
                setAppointment(data.appointment);
            } else {
                router.push('/dashboard');
            }
        } catch (error) {
            console.error('Error fetching appointment:', error);
            router.push('/dashboard');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = async () => {
        if (!confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) {
            return;
        }

        setIsCancelling(true);
        try {
            const response = await fetch(`/api/appointments/${params.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: 'CANCELLED' }),
            });

            if (response.ok) {
                alert('Rendez-vous annulé avec succès');
                router.push('/dashboard');
            } else {
                const data = await response.json();
                alert(data.error || 'Erreur lors de l\'annulation');
            }
        } catch (error) {
            alert('Erreur lors de l\'annulation');
        } finally {
            setIsCancelling(false);
        }
    };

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
            <span className={`px-4 py-2 rounded-full text-sm font-medium ${styles[status as keyof typeof styles]}`}>
                {labels[status as keyof typeof labels]}
            </span>
        );
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (!appointment) {
        return null;
    }

    const isPast = new Date(appointment.timeSlot.startAt) < new Date();
    const canCancel = !isPast && (appointment.status === 'PENDING' || appointment.status === 'CONFIRMED');

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-6">
                <Button variant="outline" onClick={() => router.push('/dashboard')}>
                    ← Retour au tableau de bord
                </Button>
            </div>

            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Détails du rendez-vous</h1>
                <div>{getStatusBadge(appointment.status)}</div>
            </div>

            <Card className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{appointment.service.name}</h2>

                {appointment.service.description && (
                    <p className="text-gray-600 mb-6">{appointment.service.description}</p>
                )}

                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-primary-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <div>
                            <p className="text-sm text-gray-600">Date</p>
                            <p className="font-semibold text-gray-900">
                                {format(new Date(appointment.timeSlot.startAt), 'EEEE d MMMM yyyy', { locale: fr })}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-primary-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                            <p className="text-sm text-gray-600">Horaire</p>
                            <p className="font-semibold text-gray-900">
                                {format(new Date(appointment.timeSlot.startAt), 'HH:mm')} - {format(new Date(appointment.timeSlot.endAt), 'HH:mm')}
                            </p>
                            <p className="text-sm text-gray-600">Durée: {appointment.service.durationMinutes} minutes</p>
                        </div>
                    </div>

                    {appointment.service.price && (
                        <div className="flex items-start gap-3">
                            <svg className="w-6 h-6 text-primary-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                                <p className="text-sm text-gray-600">Prix</p>
                                <p className="font-semibold text-gray-900 text-xl">{appointment.service.price}€</p>
                            </div>
                        </div>
                    )}

                    {appointment.note && (
                        <div className="flex items-start gap-3">
                            <svg className="w-6 h-6 text-primary-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            <div>
                                <p className="text-sm text-gray-600">Note</p>
                                <p className="text-gray-900">{appointment.note}</p>
                            </div>
                        </div>
                    )}

                    <div className="flex items-start gap-3 pt-4 border-t">
                        <svg className="w-6 h-6 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <div>
                            <p className="text-sm text-gray-600">Réservé par</p>
                            <p className="font-semibold text-gray-900">{appointment.user.name}</p>
                            <p className="text-sm text-gray-600">{appointment.user.email}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <div>
                            <p className="text-sm text-gray-600">Créé le</p>
                            <p className="text-gray-900">
                                {format(new Date(appointment.createdAt), 'd MMMM yyyy à HH:mm', { locale: fr })}
                            </p>
                        </div>
                    </div>
                </div>
            </Card>

            {canCancel && (
                <Button
                    variant="danger"
                    fullWidth
                    size="lg"
                    onClick={handleCancel}
                    isLoading={isCancelling}
                >
                    Annuler ce rendez-vous
                </Button>
            )}

            {isPast && (
                <div className="bg-gray-100 border border-gray-300 rounded-lg p-4 text-center text-gray-700">
                    Ce rendez-vous est passé
                </div>
            )}
        </div>
    );
}
