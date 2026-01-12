'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Card from '@/components/Card';
import LoadingSpinner from '@/components/LoadingSpinner';
import { format, addDays } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Service {
    id: string;
    name: string;
    description?: string;
    durationMinutes: number;
    price?: number;
}

interface TimeSlot {
    id: string;
    startAt: string;
    endAt: string;
    isAvailable: boolean;
}

export default function BookPage() {
    const router = useRouter();
    const [services, setServices] = useState<Service[]>([]);
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
    const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
    const [note, setNote] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSlotsLoading, setIsSlotsLoading] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const [step, setStep] = useState(1);

    useEffect(() => {
        fetchServices();
    }, []);

    useEffect(() => {
        if (selectedService && selectedDate) {
            fetchTimeSlots();
        }
    }, [selectedService, selectedDate]);

    const fetchServices = async () => {
        try {
            const response = await fetch('/api/services');
            const data = await response.json();
            setServices(data.services || []);
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchTimeSlots = async () => {
        if (!selectedService) return;

        setIsSlotsLoading(true);
        try {
            const dateStr = format(selectedDate, 'yyyy-MM-dd');
            const response = await fetch(`/api/slots?date=${dateStr}&serviceId=${selectedService.id}`);
            const data = await response.json();
            setTimeSlots(data.slots || []);
        } catch (error) {
            console.error('Error fetching slots:', error);
        } finally {
            setIsSlotsLoading(false);
        }
    };

    const handleSelectService = (service: Service) => {
        setSelectedService(service);
        setSelectedSlot(null);
        setStep(2);
    };

    const handleSelectDate = (date: Date) => {
        setSelectedDate(date);
        setSelectedSlot(null);
    };

    const handleSelectSlot = (slot: TimeSlot) => {
        setSelectedSlot(slot);
        setStep(3);
    };

    const handleBooking = async () => {
        if (!selectedService || !selectedSlot) return;

        setIsBooking(true);
        try {
            const response = await fetch('/api/appointments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    serviceId: selectedService.id,
                    timeSlotId: selectedSlot.id,
                    note: note || undefined,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                alert('Rendez-vous réservé avec succès! 🎉');
                router.push('/dashboard');
            } else {
                // Handle specific errors
                if (response.status === 401) {
                    alert('Session expirée. Veuillez vous reconnecter.');
                    router.push('/auth/login?callbackUrl=/book');
                } else if (response.status === 403) {
                    alert('Vous n\'avez pas les permissions nécessaires.');
                } else {
                    alert(data.error || 'Erreur lors de la réservation. Veuillez réessayer.');
                }
                console.error('Booking error:', data);
            }
        } catch (error) {
            console.error('Network error:', error);
            alert('Erreur de connexion. Vérifiez votre connexion internet et réessayez.');
        } finally {
            setIsBooking(false);
        }
    };

    // Generate next 7 days for date selection
    const availableDates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Réserver un rendez-vous</h1>
                <p className="text-gray-600">Sélectionnez un service, une date et un créneau</p>
            </div>

            {/* Progress Steps */}
            <div className="mb-12">
                <div className="flex items-center justify-center gap-4">
                    <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary-600' : 'text-gray-400'}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
                            1
                        </div>
                        <span className="font-medium hidden sm:inline">Service</span>
                    </div>
                    <div className="w-16 h-1 bg-gray-200"></div>
                    <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary-600' : 'text-gray-400'}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
                            2
                        </div>
                        <span className="font-medium hidden sm:inline">Date & Heure</span>
                    </div>
                    <div className="w-16 h-1 bg-gray-200"></div>
                    <div className={`flex items-center gap-2 ${step >= 3 ? 'text-primary-600' : 'text-gray-400'}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
                            3
                        </div>
                        <span className="font-medium hidden sm:inline">Confirmation</span>
                    </div>
                </div>
            </div>

            {/* Step 1: Select Service */}
            {step === 1 && (
                <div>
                    <h2 className="text-2xl font-bold mb-6">Choisissez votre service</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {services.map((service) => (
                            <Card
                                key={service.id}
                                hover
                                className="cursor-pointer"
                                onClick={() => handleSelectService(service)}
                            >
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                                {service.description && (
                                    <p className="text-gray-600 mb-4">{service.description}</p>
                                )}
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold text-primary-600">
                                        {service.price ? `${service.price}€` : 'Gratuit'}
                                    </span>
                                    <span className="text-gray-600">{service.durationMinutes} min</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 2 && selectedService && (
                <div>
                    <div className="mb-6">
                        <Button variant="outline" onClick={() => setStep(1)}>
                            ← Retour
                        </Button>
                    </div>

                    <Card className="mb-8 bg-primary-50 border border-primary-200">
                        <p className="text-sm text-gray-600">Service sélectionné:</p>
                        <p className="text-xl font-bold text-primary-700">{selectedService.name}</p>
                        <p className="text-gray-600">{selectedService.durationMinutes} minutes • {selectedService.price}€</p>
                    </Card>

                    <h2 className="text-2xl font-bold mb-6">Choisissez une date</h2>
                    <div className="grid grid-cols-3 md:grid-cols-7 gap-3 mb-8">
                        {availableDates.map((date) => (
                            <button
                                key={date.toISOString()}
                                onClick={() => handleSelectDate(date)}
                                className={`p-4 rounded-lg border-2 transition-all ${selectedDate.toDateString() === date.toDateString()
                                    ? 'border-primary-600 bg-primary-50'
                                    : 'border-gray-200 hover:border-primary-300'
                                    }`}
                            >
                                <div className="text-xs text-gray-600 mb-1">
                                    {format(date, 'EEE', { locale: fr })}
                                </div>
                                <div className="text-lg font-bold">
                                    {format(date, 'd')}
                                </div>
                                <div className="text-xs text-gray-600">
                                    {format(date, 'MMM', { locale: fr })}
                                </div>
                            </button>
                        ))}
                    </div>

                    <h2 className="text-2xl font-bold mb-6">Créneaux disponibles</h2>
                    {isSlotsLoading ? (
                        <LoadingSpinner />
                    ) : timeSlots.length === 0 ? (
                        <Card>
                            <p className="text-gray-600 text-center py-8">Aucun créneau disponible pour cette date</p>
                        </Card>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {timeSlots.map((slot) => (
                                <button
                                    key={slot.id}
                                    onClick={() => handleSelectSlot(slot)}
                                    className="p-4 rounded-lg border-2 border-primary-200 hover:border-primary-600 hover:bg-primary-50 transition-all text-center font-medium"
                                >
                                    {format(new Date(slot.startAt), 'HH:mm')}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && selectedService && selectedSlot && (
                <div>
                    <div className="mb-6">
                        <Button variant="outline" onClick={() => setStep(2)}>
                            ← Retour
                        </Button>
                    </div>

                    <h2 className="text-2xl font-bold mb-6">Confirmer votre réservation</h2>

                    <Card className="mb-6">
                        <h3 className="font-bold text-lg mb-4">Récapitulatif</h3>
                        <div className="space-y-3 text-gray-700">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Service:</span>
                                <span className="font-semibold">{selectedService.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Date:</span>
                                <span className="font-semibold">
                                    {format(selectedDate, 'EEEE d MMMM yyyy', { locale: fr })}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Heure:</span>
                                <span className="font-semibold">
                                    {format(new Date(selectedSlot.startAt), 'HH:mm')} - {format(new Date(selectedSlot.endAt), 'HH:mm')}
                                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Durée:</span>
                                <span className="font-semibold">{selectedService.durationMinutes} minutes</span>
                            </div>
                            <div className="flex justify-between border-t pt-3">
                                <span className="text-gray-600">Prix:</span>
                                <span className="font-bold text-xl text-primary-600">
                                    {selectedService.price}€
                                </span>
                            </div>
                        </div>
                    </Card>

                    <Card className="mb-6">
                        <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
                            Note (optionnel)
                        </label>
                        <textarea
                            id="note"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition"
                            rows={3}
                            placeholder="Ajoutez une note pour votre rendez-vous..."
                        />
                    </Card>

                    <Button
                        fullWidth
                        size="lg"
                        onClick={handleBooking}
                        isLoading={isBooking}
                    >
                        Confirmer la réservation
                    </Button>
                </div>
            )}
        </div>
    );
}
