'use client';

import { useEffect, useState } from 'react';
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
        id: string;
        name: string;
        email: string;
    };
    service: {
        name: string;
        price?: number;
    };
    timeSlot: {
        startAt: string;
        endAt: string;
    };
}

export default function AdminAppointmentsPage() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<string>('ALL');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchAppointments();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [filterStatus, searchTerm, appointments]);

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

    const applyFilters = () => {
        let filtered = appointments;

        // Filter by status
        if (filterStatus !== 'ALL') {
            filtered = filtered.filter(apt => apt.status === filterStatus);
        }

        // Filter by search term (user name or email)
        if (searchTerm) {
            filtered = filtered.filter(apt =>
                apt.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                apt.user.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredAppointments(filtered);
    };

    const handleUpdateStatus = async (id: string, newStatus: string) => {
        try {
            const response = await fetch(`/api/appointments/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });

            if (response.ok) {
                fetchAppointments();
            } else {
                const data = await response.json();
                alert(data.error || 'Erreur lors de la mise à jour');
            }
        } catch (error) {
            alert('Erreur lors de la mise à jour');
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
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
                {labels[status as keyof typeof labels]}
            </span>
        );
    };

    const stats = {
        total: appointments.length,
        pending: appointments.filter(a => a.status === 'PENDING').length,
        confirmed: appointments.filter(a => a.status === 'CONFIRMED').length,
        rejected: appointments.filter(a => a.status === 'REJECTED').length,
        cancelled: appointments.filter(a => a.status === 'CANCELLED').length,
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Gestion des rendez-vous</h1>
                <p className="text-gray-600">Acceptez, refusez ou gérez tous les rendez-vous</p>
            </div>

            {/* Stats Pills */}
            <div className="flex flex-wrap gap-3 mb-8">
                <button
                    onClick={() => setFilterStatus('ALL')}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${filterStatus === 'ALL'
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                >
                    Tous ({stats.total})
                </button>
                <button
                    onClick={() => setFilterStatus('PENDING')}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${filterStatus === 'PENDING'
                            ? 'bg-yellow-600 text-white'
                            : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                        }`}
                >
                    En attente ({stats.pending})
                </button>
                <button
                    onClick={() => setFilterStatus('CONFIRMED')}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${filterStatus === 'CONFIRMED'
                            ? 'bg-green-600 text-white'
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }`}
                >
                    Confirmés ({stats.confirmed})
                </button>
                <button
                    onClick={() => setFilterStatus('REJECTED')}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${filterStatus === 'REJECTED'
                            ? 'bg-red-600 text-white'
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                >
                    Refusés ({stats.rejected})
                </button>
                <button
                    onClick={() => setFilterStatus('CANCELLED')}
                    className={`px-4 py-2 rounded-full font-medium transition-all ${filterStatus === 'CANCELLED'
                            ? 'bg-gray-600 text-white'
                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                        }`}
                >
                    Annulés ({stats.cancelled})
                </button>
            </div>

            {/* Search */}
            <Card className="mb-8">
                <input
                    type="text"
                    placeholder="Rechercher par nom ou email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
            </Card>

            {/* Appointments Table */}
            <div>
                {filteredAppointments.length === 0 ? (
                    <Card>
                        <p className="text-gray-600 text-center py-8">Aucun rendez-vous trouvé</p>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {filteredAppointments.map((appointment) => (
                            <Card key={appointment.id}>
                                <div className="grid md:grid-cols-12 gap-4">
                                    {/* Info Column */}
                                    <div className="md:col-span-7">
                                        <div className="flex items-start gap-3 mb-3">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    {appointment.service.name}
                                                </h3>
                                                <p className="text-gray-600 text-sm">
                                                    👤 {appointment.user.name} ({appointment.user.email})
                                                </p>
                                            </div>
                                            {getStatusBadge(appointment.status)}
                                        </div>

                                        <div className="space-y-1 text-sm text-gray-600">
                                            <p className="flex items-center gap-2">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                {format(new Date(appointment.timeSlot.startAt), 'EEEE d MMMM yyyy', { locale: fr })}
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                {format(new Date(appointment.timeSlot.startAt), 'HH:mm')} - {format(new Date(appointment.timeSlot.endAt), 'HH:mm')}
                                            </p>
                                            {appointment.service.price && (
                                                <p className="flex items-center gap-2 font-semibold text-primary-600">
                                                    💰 {appointment.service.price}€
                                                </p>
                                            )}
                                            {appointment.note && (
                                                <p className="flex items-center gap-2 italic mt-2 text-gray-700">
                                                    📝 {appointment.note}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Actions Column */}
                                    <div className="md:col-span-5 flex flex-col justify-center gap-2">
                                        {appointment.status === 'PENDING' && (
                                            <>
                                                <Button
                                                    variant="primary"
                                                    size="sm"
                                                    fullWidth
                                                    onClick={() => handleUpdateStatus(appointment.id, 'CONFIRMED')}
                                                >
                                                    ✓ Confirmer
                                                </Button>
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    fullWidth
                                                    onClick={() => handleUpdateStatus(appointment.id, 'REJECTED')}
                                                >
                                                    ✗ Refuser
                                                </Button>
                                            </>
                                        )}

                                        {appointment.status === 'CONFIRMED' && (
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                fullWidth
                                                onClick={() => handleUpdateStatus(appointment.id, 'CANCELLED')}
                                            >
                                                Annuler
                                            </Button>
                                        )}

                                        {(appointment.status === 'CANCELLED' || appointment.status === 'REJECTED') && (
                                            <div className="text-center text-sm text-gray-500">
                                                Aucune action disponible
                                            </div>
                                        )}

                                        <div className="text-xs text-gray-500 text-center mt-2">
                                            Créé le {format(new Date(appointment.createdAt), 'd MMM yyyy à HH:mm', { locale: fr })}
                                        </div>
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
