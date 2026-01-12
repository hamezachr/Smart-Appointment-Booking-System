import Link from 'next/link';
import Button from '@/components/Button';
import Card from '@/components/Card';

export default function HomePage() {
    return (
        <div className="animate-fadeIn">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            Réservez vos rendez-vous en toute simplicité
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
                            Un système de réservation moderne et efficace pour gérer vos consultations,
                            coachings et formations professionnelles
                        </p>
                        <div className="flex gap-4 justify-center">
                            <Link href="/auth/register">
                                <Button size="lg" className="bg-white text-primary-700 hover:bg-gray-100">
                                    Commencer maintenant
                                </Button>
                            </Link>
                            <Link href="/auth/login">
                                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                                    Se connecter
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Decorative wave */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full">
                        <path fill="#ffffff" fillOpacity="1" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
                    </svg>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Pourquoi choisir notre système ?
                    </h2>
                    <p className="text-xl text-gray-600">
                        Des fonctionnalités pensées pour simplifier votre quotidien
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <Card hover>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Réservation facile</h3>
                            <p className="text-gray-600">
                                Consultez les disponibilités en temps réel et réservez en quelques clics
                            </p>
                        </div>
                    </Card>

                    <Card hover>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Sécurisé & Fiable</h3>
                            <p className="text-gray-600">
                                Vos données sont protégées et vos rendez-vous garantis sans double réservation
                            </p>
                        </div>
                    </Card>

                    <Card hover>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Gestion efficace</h3>
                            <p className="text-gray-600">
                                Tableau de bord complet pour suivre et gérer tous vos rendez-vous
                            </p>
                        </div>
                    </Card>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Nos services
                        </h2>
                        <p className="text-xl text-gray-600">
                            Choisissez le service adapté à vos besoins
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <Card>
                            <h3 className="text-2xl font-bold mb-3 text-primary-700">Consultation Médicale</h3>
                            <p className="text-gray-600 mb-4">Consultation générale avec un médecin qualifié</p>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-3xl font-bold text-gray-900">50€</span>
                                <span className="text-gray-500">/ 30 min</span>
                            </div>
                            <Link href="/auth/register">
                                <Button fullWidth>Réserver</Button>
                            </Link>
                        </Card>

                        <Card>
                            <h3 className="text-2xl font-bold mb-3 text-secondary-700">Séance de Coaching</h3>
                            <p className="text-gray-600 mb-4">Coaching personnel pour atteindre vos objectifs</p>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-3xl font-bold text-gray-900">80€</span>
                                <span className="text-gray-500">/ 1 heure</span>
                            </div>
                            <Link href="/auth/register">
                                <Button fullWidth>Réserver</Button>
                            </Link>
                        </Card>

                        <Card>
                            <h3 className="text-2xl font-bold mb-3 text-green-700">Formation Professionnelle</h3>
                            <p className="text-gray-600 mb-4">Formation sur mesure pour vos compétences</p>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-3xl font-bold text-gray-900">150€</span>
                                <span className="text-gray-500">/ 2 heures</span>
                            </div>
                            <Link href="/auth/register">
                                <Button fullWidth>Réserver</Button>
                            </Link>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        Prêt à commencer ?
                    </h2>
                    <p className="text-xl mb-8 text-primary-100">
                        Créez votre compte gratuitement et réservez votre premier rendez-vous en moins de 2 minutes
                    </p>
                    <Link href="/auth/register">
                        <Button size="lg" className="bg-white text-primary-700 hover:bg-gray-100">
                            Créer un compte maintenant
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}
