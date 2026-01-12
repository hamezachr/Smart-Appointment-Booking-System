'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import LoadingSpinner from '@/components/LoadingSpinner';

interface Service {
    id: string;
    name: string;
    description?: string;
    durationMinutes: number;
    price?: number;
}

export default function AdminServicesPage() {
    const [services, setServices] = useState<Service[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingService, setEditingService] = useState<Service | null>(null);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        durationMinutes: 30,
        price: 0,
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const response = await fetch('/api/services');
            const data = await response.json();
            setServices(data.services || []);
        } catch (error) {
            console.error('Error fetching services:', error);
            alert('Erreur lors du chargement des services');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const url = '/api/services';
            const method = editingService ? 'PUT' : 'POST';
            const body = editingService
                ? { id: editingService.id, ...formData }
                : formData;

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message);
                resetForm();
                fetchServices();
            } else {
                alert(data.error || 'Erreur lors de la sauvegarde');
            }
        } catch (error) {
            alert('Erreur lors de la sauvegarde');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleEdit = (service: Service) => {
        setEditingService(service);
        setFormData({
            name: service.name,
            description: service.description || '',
            durationMinutes: service.durationMinutes,
            price: service.price || 0,
        });
        setShowForm(true);
    };

    const handleDelete = async (service: Service) => {
        if (!confirm(`Êtes-vous sûr de vouloir supprimer "${service.name}" ?`)) {
            return;
        }

        try {
            const response = await fetch(`/api/services?id=${service.id}`, {
                method: 'DELETE',
            });

            const data = await response.json();

            if (response.ok) {
                alert(data.message);
                fetchServices();
            } else {
                alert(data.error || 'Erreur lors de la suppression');
            }
        } catch (error) {
            alert('Erreur lors de la suppression');
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            durationMinutes: 30,
            price: 0,
        });
        setEditingService(null);
        setShowForm(false);
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-2">Gestion des services 🛠️</h1>
                <p className="text-gray-600">Créez et gérez les services disponibles</p>
            </div>

            {/* Create/Edit Button */}
            <div className="mb-8">
                <Button onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Masquer le formulaire' : '+ Créer un service'}
                </Button>
            </div>

            {/* Create/Edit Form */}
            {showForm && (
                <Card className="mb-8">
                    <h2 className="text-2xl font-bold mb-6">
                        {editingService ? 'Modifier le service' : 'Créer un service'}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                                Nom du service *
                            </label>
                            <input
                                type="text"
                                id="name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                placeholder="Ex: Consultation Médicale"
                            />
                        </div>

                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                                Description
                            </label>
                            <textarea
                                id="description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                rows={3}
                                placeholder="Description du service..."
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-2">
                                    Durée (minutes) *
                                </label>
                                <input
                                    type="number"
                                    id="duration"
                                    required
                                    min="1"
                                    value={formData.durationMinutes}
                                    onChange={(e) => setFormData({ ...formData, durationMinutes: parseInt(e.target.value) })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>

                            <div>
                                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                                    Prix (€)
                                </label>
                                <input
                                    type="number"
                                    id="price"
                                    min="0"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button type="submit" isLoading={isSubmitting}>
                                {editingService ? 'Mettre à jour' : 'Créer le service'}
                            </Button>
                            <Button type="button" variant="outline" onClick={resetForm}>
                                Annuler
                            </Button>
                        </div>
                    </form>
                </Card>
            )}

            {/* Services List */}
            <div>
                <h2 className="text-2xl font-bold mb-6">Services existants</h2>

                {services.length === 0 ? (
                    <Card>
                        <p className="text-gray-600 text-center py-8">Aucun service créé</p>
                    </Card>
                ) : (
                    <div className="grid gap-4">
                        {services.map((service) => (
                            <Card key={service.id}>
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <h3 className="font-bold text-xl text-gray-900 mb-2">
                                            {service.name}
                                        </h3>
                                        {service.description && (
                                            <p className="text-gray-600 mb-3">{service.description}</p>
                                        )}
                                        <div className="flex items-center gap-6 text-sm">
                                            <span className="text-gray-600">
                                                ⏱️ {service.durationMinutes} minutes
                                            </span>
                                            <span className="text-2xl font-bold text-primary-600">
                                                {service.price ? `${service.price}€` : 'Gratuit'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleEdit(service)}
                                        >
                                            ✏️ Modifier
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => handleDelete(service)}
                                        >
                                            🗑️ Supprimer
                                        </Button>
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
