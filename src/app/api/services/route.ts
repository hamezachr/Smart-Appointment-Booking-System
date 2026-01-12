import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { z } from 'zod';

const createServiceSchema = z.object({
    name: z.string().min(1, 'Le nom est requis'),
    description: z.string().optional(),
    durationMinutes: z.number().int().positive('La durée doit être positive'),
    price: z.number().nonnegative('Le prix doit être positif ou nul').optional(),
});

const updateServiceSchema = z.object({
    id: z.string(),
    name: z.string().min(1, 'Le nom est requis').optional(),
    description: z.string().optional(),
    durationMinutes: z.number().int().positive('La durée doit être positive').optional(),
    price: z.number().nonnegative('Le prix doit être positif ou nul').optional(),
});

// GET /api/services - List all services
export async function GET(request: NextRequest) {
    try {
        const services = await prisma.service.findMany({
            orderBy: {
                name: 'asc',
            },
        });

        return NextResponse.json({ services });
    } catch (error) {
        console.error('Get services error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la récupération des services' },
            { status: 500 }
        );
    }
}

// POST /api/services - Create service (admin only)
export async function POST(request: NextRequest) {
    try {
        const session = await auth();

        if (!session || session.user?.role !== 'ADMIN') {
            return NextResponse.json(
                { error: 'Non autorisé' },
                { status: 403 }
            );
        }

        const body = await request.json();
        const validatedData = createServiceSchema.parse(body);

        const service = await prisma.service.create({
            data: {
                name: validatedData.name,
                description: validatedData.description,
                durationMinutes: validatedData.durationMinutes,
                price: validatedData.price,
            },
        });

        return NextResponse.json(
            { message: 'Service créé avec succès', service },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Données invalides', details: error.errors },
                { status: 400 }
            );
        }

        console.error('Create service error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la création du service' },
            { status: 500 }
        );
    }
}

// PUT /api/services - Update service (admin only)
export async function PUT(request: NextRequest) {
    try {
        const session = await auth();

        if (!session || session.user?.role !== 'ADMIN') {
            return NextResponse.json(
                { error: 'Non autorisé' },
                { status: 403 }
            );
        }

        const body = await request.json();
        const validatedData = updateServiceSchema.parse(body);

        // Check if service exists
        const existingService = await prisma.service.findUnique({
            where: { id: validatedData.id },
        });

        if (!existingService) {
            return NextResponse.json(
                { error: 'Service introuvable' },
                { status: 404 }
            );
        }

        const { id, ...updateData } = validatedData;
        const service = await prisma.service.update({
            where: { id },
            data: updateData,
        });

        return NextResponse.json(
            { message: 'Service mis à jour avec succès', service },
            { status: 200 }
        );
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Données invalides', details: error.errors },
                { status: 400 }
            );
        }

        console.error('Update service error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la mise à jour du service' },
            { status: 500 }
        );
    }
}

// DELETE /api/services - Delete service (admin only)
export async function DELETE(request: NextRequest) {
    try {
        const session = await auth();

        if (!session || session.user?.role !== 'ADMIN') {
            return NextResponse.json(
                { error: 'Non autorisé' },
                { status: 403 }
            );
        }

        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json(
                { error: 'ID du service requis' },
                { status: 400 }
            );
        }

        // Check if service exists
        const existingService = await prisma.service.findUnique({
            where: { id },
            include: {
                appointments: true,
                timeSlots: true,
            },
        });

        if (!existingService) {
            return NextResponse.json(
                { error: 'Service introuvable' },
                { status: 404 }
            );
        }

        // Check if service has appointments
        if (existingService.appointments.length > 0) {
            return NextResponse.json(
                { error: 'Impossible de supprimer un service avec des rendez-vous existants' },
                { status: 400 }
            );
        }

        // Delete service (will cascade delete time slots)
        await prisma.service.delete({
            where: { id },
        });

        return NextResponse.json(
            { message: 'Service supprimé avec succès' },
            { status: 200 }
        );
    } catch (error) {
        console.error('Delete service error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la suppression du service' },
            { status: 500 }
        );
    }
}
