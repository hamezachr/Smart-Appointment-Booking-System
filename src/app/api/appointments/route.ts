import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { z } from 'zod';

const createAppointmentSchema = z.object({
    serviceId: z.string(),
    timeSlotId: z.string(),
    note: z.string().optional(),
});

// GET /api/appointments - List appointments
export async function GET(request: NextRequest) {
    try {
        const session = await auth();

        if (!session) {
            return NextResponse.json(
                { error: 'Non authentifié' },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const userId = searchParams.get('userId');

        let whereClause: any = {};

        // Admin can see all appointments, users only see their own
        if (session.user?.role === 'ADMIN') {
            if (userId) {
                whereClause.userId = userId;
            }
        } else {
            whereClause.userId = session.user?.id;
        }

        // Filter by status if provided
        if (status) {
            whereClause.status = status;
        }

        const appointments = await prisma.appointment.findMany({
            where: whereClause,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                service: true,
                timeSlot: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });

        return NextResponse.json({ appointments });
    } catch (error) {
        console.error('Get appointments error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la récupération des rendez-vous' },
            { status: 500 }
        );
    }
}

// POST /api/appointments - Book appointment
export async function POST(request: NextRequest) {
    try {
        const session = await auth();

        if (!session) {
            return NextResponse.json(
                { error: 'Non authentifié' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const validatedData = createAppointmentSchema.parse(body);

        // Use transaction to prevent double booking
        const result = await prisma.$transaction(async (tx) => {
            // Check if slot is available
            const slot = await tx.timeSlot.findUnique({
                where: { id: validatedData.timeSlotId },
                include: { service: true },
            });

            if (!slot) {
                throw new Error('Créneau introuvable');
            }

            if (!slot.isAvailable) {
                throw new Error('Ce créneau n\'est plus disponible');
            }

            // Check if there's already an appointment for this slot
            const existingAppointment = await tx.appointment.findUnique({
                where: { timeSlotId: validatedData.timeSlotId },
            });

            if (existingAppointment) {
                throw new Error('Ce créneau est déjà réservé');
            }

            // Create appointment
            const appointment = await tx.appointment.create({
                data: {
                    userId: session.user!.id!,
                    serviceId: validatedData.serviceId,
                    timeSlotId: validatedData.timeSlotId,
                    note: validatedData.note,
                    status: 'PENDING',
                },
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                    service: true,
                    timeSlot: true,
                },
            });

            // Mark slot as unavailable
            await tx.timeSlot.update({
                where: { id: validatedData.timeSlotId },
                data: { isAvailable: false },
            });

            return appointment;
        });

        return NextResponse.json(
            { message: 'Rendez-vous créé avec succès', appointment: result },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof z.ZodError) {
            console.error('Validation error:', error.errors);
            return NextResponse.json(
                { error: 'Données invalides', details: error.errors },
                { status: 400 }
            );
        }

        if (error instanceof Error) {
            console.error('Booking validation failed:', error.message);
            return NextResponse.json(
                { error: error.message },
                { status: 400 }
            );
        }

        console.error('Create appointment error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la création du rendez-vous' },
            { status: 500 }
        );
    }
}
