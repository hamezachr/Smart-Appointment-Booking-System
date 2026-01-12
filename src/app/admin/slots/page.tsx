'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import LoadingSpinner from '@/components/LoadingSpinner';
import { format, addDays, setHours, setMinutes } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Service {
    id: string;
    name: string;
    durationMinutes: number;
}

interface TimeSlot {
    id: string;
    startAt: string;
    endAt: string;
    isAvailable: boolean;
    service: {
        name: string;
    };
}

export default function AdminSlotsPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [selectedService, setSelectedService] = useState<string>('');
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [startTime, setStartTime] = useState('09:00');
    const [endTime, setEndTime] = useState('17:00');
    const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreating, setIsCreating] = useState(false);
    const [showCreateForm, setShowCreateForm] = useState(false);

    useEffect(() => {
        fetchServices();
        fetchTimeSlots();
    }, [selectedDate]);

    const fetchServices = async () => {
        try {
            const response = await fetch('/api/services');
            const data = await response.json();
            setServices(data.services || []);
            if (data.services && data.services.length > 0) {
                setSelectedService(data.services[0].id);
            }
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchTimeSlots = async () => {
        try {
            const dateStr = format(selectedDate, 'yyyy-MM-dd');
            const response = await fetch(`/api/slots?date=${dateStr}`);
            const data = await response.json();
            setTimeSlots(data.slots || []);
        } catch (error) {
            console.error('Error fetching slots:', error);
        }
    };

    const handleCreateSlots = async () => {
        if (!selectedService) {
            alert('Veuillez sélectionner un service');
            return;
        }

        setIsCreating(true);

        try {
            // Get service duration
            const service = services.find(s => s.id === selectedService);
            if (!service) return;

            // Parse times
            const [startHour, startMinute] = startTime.split(':').map(Number);
            const [endHour, endMinute] = endTime.split(':').map(Number);

            // Create slots
            const requests = [];
            let currentTime = setMinutes(setHours(selectedDate, startHour), startMinute);
            const endDateTime = setMinutes(setHours(selectedDate, endHour), endMinute);

            while (currentTime < endDateTime) {
                const slotEnd = new Date(currentTime.getTime() + service.durationMinutes * 60000);

                if (slotEnd <= endDateTime) {
                    requests.push(
                        fetch('/api/slots', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({
                                serviceId: selectedService,
                                startAt: currentTime.toISOString(),
                                endAt: slotEnd.toISOString(),
                            }),
                        })
                    );
                }

                currentTime = slotEnd;
            }

            await Promise.all(requests);
            alert(`${requests.length} créneaux créés avec succès!`);
            fetchTimeSlots();
            setShowCreateForm(false);
        } catch (error) {
            alert('Erreur lors de la création des créneaux');
        } finally {
            setIsCreating(false);
        }
    };

    const availableDates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Gestion des créneaux</h1>
                <p className="text-gray-600">Créez et gérez les disponibilités</p>
            </div>

            {/* Create Slots Button */}
            <div className="mb-8">
                <Button onClick={() => setShowCreateForm(!showCreateForm)}>
                    {showCreateForm ? 'Masquer le formulaire' : '+ Créer des créneaux'}
                </Button>
            </div>

            {/* Create Form */}
            {showCreateForm && (
                <Card className="mb-8">
                    <h2 className="text-2xl font-bold mb-6">Créer des créneaux</h2>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Service
                            </label>
                            <select
                                value={selectedService}
                                onChange={(e) => setSelectedService(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            >
                                {services.map((service) => (
                                    <option key={service.id} value={service.id}>
                                        {service.name} ({service.durationMinutes} min)
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Date
                            </label>
                            <div className="grid grid-cols-4 md:grid-cols-7 gap-2">
                                {availableDates.map((date) => (
                                    <button
                                        key={date.toISOString()}
                                        onClick={() => setSelectedDate(date)}
                                        className={`p-3 rounded-lg border-2 transition-all ${selectedDate.toDateString() === date.toDateString()
                                                ? 'border-primary-600 bg-primary-50'
                                                : 'border-gray-200 hover:border-primary-300'
                                            }`}
                                    >
                                        <div className="text-xs text-gray-600">
                                            {format(date, 'EEE', { locale: fr })}
                                        </div>
                                        <div className="text-lg font-bold">
                                            {format(date, 'd')}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Heure de début
                                </label>
                                <input
                                    type="time"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Heure de fin
                                </label>
                                <input
                                    type="time"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>
                        </div>

                        <Button
                            fullWidth
                            onClick={handleCreateSlots}
                            isLoading={isCreating}
                        >
                            Créer les créneaux
                        </Button>
                    </div>
                </Card>
            )}

            {/* View Slots */}
            <div>
                <h2 className="text-2xl font-bold mb-6">Créneaux pour le {format(selectedDate, 'd MMMM yyyy', { locale: fr })}</h2>

                <div className="grid md:grid-cols-2 gap-2 mb-6">
                    {availableDates.map((date) => (
                        <button
                            key={date.toISOString()}
                            onClick={() => setSelectedDate(date)}
                            className={`p-4 rounded-lg border-2 transition-all ${selectedDate.toDateString() === date.toDateString()
                                    ? 'border-primary-600 bg-primary-50'
                                    : 'border-gray-200 hover:border-primary-300'
                                }`}
                        >
                            <div className="text-center">
                                <div className="font-semibold">
                                    {format(date, 'EEEE d MMMM', { locale: fr })}
                                </div>
                                <div className="text-sm text-gray-600">
                                    {timeSlots.filter(slot =>
                                        format(new Date(slot.startAt), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
                                    ).length} créneaux
                                </div>
                            </div>
                        </button>
                    ))}
                </div>

                {timeSlots.length === 0 ? (
                    <Card>
                        <p className="text-gray-600 text-center py-8">Aucun créneau pour cette date</p>
                    </Card>
                ) : (
                    <div className="grid gap-3">
                        {timeSlots.map((slot) => (
                            <Card key={slot.id}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{slot.service.name}</h3>
                                        <p className="text-sm text-gray-600">
                                            {format(new Date(slot.startAt), 'HH:mm')} - {format(new Date(slot.endAt), 'HH:mm')}
                                        </p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${slot.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                        {slot.isAvailable ? 'Disponible' : 'Réservé'}
                                    </span>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
