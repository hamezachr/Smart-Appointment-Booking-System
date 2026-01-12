import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { z } from 'zod';

const createSlotSchema = z.object({
    serviceId: z.string(),
    startAt: z.string().datetime(),
    endAt: z.string().datetime(),
});

// GET /api/slots - Get available slots (public)
export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const date = searchParams.get('date');
        const serviceId = searchParams.get('serviceId');

        let whereClause: any = {
            isAvailable: true,
        };

        // Filter by date if provided (format: YYYY-MM-DD)
        if (date) {
            const startOfDay = new Date(date);
            startOfDay.setHours(0, 0, 0, 0);
            const endOfDay = new Date(date);
            endOfDay.setHours(23, 59, 59, 999);

            whereClause.startAt = {
                gte: startOfDay,
                lte: endOfDay,
            };
        } else {
            // Only show future slots if no date filter
            whereClause.startAt = {
                gte: new Date(),
            };
        }

        // Filter by service if provided
        if (serviceId) {
            whereClause.serviceId = serviceId;
        }

        const slots = await prisma.timeSlot.findMany({
            where: whereClause,
            include: {
                service: true,
            },
            orderBy: {
                startAt: 'asc',
            },
        });

        return NextResponse.json({ slots });
    } catch (error) {
        console.error('Get slots error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la récupération des créneaux' },
            { status: 500 }
        );
    }
}

// POST /api/slots - Create time slot (admin only)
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
        const validatedData = createSlotSchema.parse(body);

        const slot = await prisma.timeSlot.create({
            data: {
                serviceId: validatedData.serviceId,
                startAt: new Date(validatedData.startAt),
                endAt: new Date(validatedData.endAt),
                isAvailable: true,
            },
            include: {
                service: true,
            },
        });

        return NextResponse.json(
            { message: 'Créneau créé avec succès', slot },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Données invalides', details: error.errors },
                { status: 400 }
            );
        }

        console.error('Create slot error:', error);
        return NextResponse.json(
            { error: 'Erreur lors de la création du créneau' },
            { status: 500 }
        );
    }
}
