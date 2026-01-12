import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { z } from 'zod';

const updateAppointmentSchema = z.object({
    status: z.enum(['CONFIRMED', 'REJECTED', 'CANCELLED']),
});

// PATCH /api/appointments/[id] - Update appointment status
export async function PATCH(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth();

        if (!session) {
            return NextResponse.json(
                { error: 'Non authentifié' },
                { status: 401 }
            );
        }

        const body = await request.json();
        const validatedData = updateAppointmentSchema.parse(body);

        // Get the appointment
        const appointment = await prisma.appointment.findUnique({
            where: { id: params.id },
            include: {
                timeSlot: true,
            },
        });

        if (!appointment) {
            return NextResponse.json(
                { error: 'Rendez-vous introuvable' },
                { status: 404 }
            );
        }

        // Check permissions
        const isAdmin = session.user?.role === 'ADMIN';
        const isOwner = appointment.userId === session.user?.id;

        // Users can only cancel their own appointments
        if (!isAdmin && (!isOwner || validatedData.status !== 'CANCELLED')) {
            return NextResponse.json(
                { error: 'Non autorisé' },
                { status: 403 }
            );
        }

        // Users cannot cancel past appointments
        if (!isAdmin && appointment.timeSlot.startAt < new Date()) {
            return NextResponse.json(
                { error: 'Impossible d\'annuler un rendez-vous passé' },
                { status: 400 }
            );
        }

        // Update appointment using transaction
        const result = await prisma.$transaction(async (tx) => {
            const updatedAppointment = await tx.appointment.update({
                where: { id: params.id },
                data: { status: validatedData.status },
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

            // If cancelled or rejected, make the slot available again
            if (validatedData.status === 'CANCELLED' || validatedData.status === 'REJECTED') {
                await tx.timeSlot.update({
                    where: { id: appointment.timeSlotId },
                    data: { isAvailable: true },
                });
            }

            return updatedAppointment;
        });

        return NextResponse.json({
            message: 'Rendez-vous mis à jour avec succès',
            appointment: result,
        });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Données invalides', details: error.errors },
                { status: 400 }
            );
        }

        console.error('Update appointment error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la mise à jour du rendez-vous' },
            { status: 500 }
        );
    }
}

// GET /api/appointments/[id] - Get single appointment
export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const session = await auth();

        if (!session) {
            return NextResponse.json(
                { error: 'Non authentifié' },
                { status: 401 }
            );
        }

        const appointment = await prisma.appointment.findUnique({
            where: { id: params.id },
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

        if (!appointment) {
            return NextResponse.json(
                { error: 'Rendez-vous introuvable' },
                { status: 404 }
            );
        }

        // Check permissions
        const isAdmin = session.user?.role === 'ADMIN';
        const isOwner = appointment.userId === session.user?.id;

        if (!isAdmin && !isOwner) {
            return NextResponse.json(
                { error: 'Non autorisé' },
                { status: 403 }
            );
        }

        return NextResponse.json({ appointment });
    } catch (error) {
        console.error('Get appointment error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la récupération du rendez-vous' },
            { status: 500 }
        );
    }
}
