import { PrismaClient, UserRole, AppointmentStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { addDays, setHours, setMinutes } from 'date-fns';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting seed...');

    // Clean existing data
    await prisma.appointment.deleteMany();
    await prisma.timeSlot.deleteMany();
    await prisma.service.deleteMany();
    await prisma.user.deleteMany();

    console.log('✅ Cleaned existing data');

    // 1. Create Users
    const adminPassword = await bcrypt.hash('Admin123!', 10);
    const userPassword = await bcrypt.hash('User123!', 10);

    const admin = await prisma.user.create({
        data: {
            name: 'Administrateur',
            email: 'admin@example.com',
            passwordHash: adminPassword,
            role: UserRole.ADMIN,
        },
    });

    const user1 = await prisma.user.create({
        data: {
            name: 'Jean Dupont',
            email: 'user@example.com',
            passwordHash: userPassword,
            role: UserRole.USER,
        },
    });

    const user2 = await prisma.user.create({
        data: {
            name: 'Marie Martin',
            email: 'marie@example.com',
            passwordHash: userPassword,
            role: UserRole.USER,
        },
    });

    console.log('✅ Created users (admin@example.com, user@example.com, marie@example.com)');

    // 2. Create Services
    const consultation = await prisma.service.create({
        data: {
            name: 'Consultation Médicale',
            description: 'Consultation médicale générale avec un médecin qualifié',
            durationMinutes: 30,
            price: 50.00,
        },
    });

    const coaching = await prisma.service.create({
        data: {
            name: 'Séance de Coaching',
            description: 'Coaching personnel pour atteindre vos objectifs',
            durationMinutes: 60,
            price: 80.00,
        },
    });

    const formation = await prisma.service.create({
        data: {
            name: 'Formation Professionnelle',
            description: 'Formation sur mesure pour développer vos compétences',
            durationMinutes: 120,
            price: 150.00,
        },
    });

    console.log('✅ Created 3 services');

    // 3. Create Time Slots for next 7 days
    const timeSlots: any[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Create slots for next 7 days
    for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
        const currentDay = addDays(today, dayOffset);

        // Skip weekends (Saturday = 6, Sunday = 0)
        if (currentDay.getDay() === 0 || currentDay.getDay() === 6) {
            continue;
        }

        // Create slots from 9:00 to 17:00 for each service
        const workHours = [9, 10, 11, 14, 15, 16, 17];

        for (const hour of workHours) {
            // Consultation slots (30 min)
            const consultSlot = await prisma.timeSlot.create({
                data: {
                    serviceId: consultation.id,
                    startAt: setMinutes(setHours(currentDay, hour), 0),
                    endAt: setMinutes(setHours(currentDay, hour), 30),
                    isAvailable: true,
                },
            });
            timeSlots.push(consultSlot);

            // Coaching slots (60 min) - every 2 hours
            if (hour % 2 === 0 && hour < 17) {
                const coachSlot = await prisma.timeSlot.create({
                    data: {
                        serviceId: coaching.id,
                        startAt: setMinutes(setHours(currentDay, hour), 0),
                        endAt: setMinutes(setHours(currentDay, hour + 1), 0),
                        isAvailable: true,
                    },
                });
                timeSlots.push(coachSlot);
            }

            // Formation slots (120 min) - mornings only
            if (hour === 9 || hour === 14) {
                const formSlot = await prisma.timeSlot.create({
                    data: {
                        serviceId: formation.id,
                        startAt: setMinutes(setHours(currentDay, hour), 0),
                        endAt: setMinutes(setHours(currentDay, hour + 2), 0),
                        isAvailable: true,
                    },
                });
                timeSlots.push(formSlot);
            }
        }
    }

    console.log(`✅ Created ${timeSlots.length} time slots for next 7 days`);

    // 4. Create Sample Appointments
    // Get some slots from tomorrow and day after
    const tomorrow = addDays(today, 1);
    const tomorrowSlots = await prisma.timeSlot.findMany({
        where: {
            startAt: {
                gte: tomorrow,
                lt: addDays(tomorrow, 1),
            },
        },
        take: 3,
    });

    if (tomorrowSlots.length > 0) {
        // Confirmed appointment
        await prisma.appointment.create({
            data: {
                userId: user1.id,
                serviceId: tomorrowSlots[0].serviceId,
                timeSlotId: tomorrowSlots[0].id,
                status: AppointmentStatus.CONFIRMED,
                note: 'Rendez-vous important',
            },
        });

        // Update slot availability
        await prisma.timeSlot.update({
            where: { id: tomorrowSlots[0].id },
            data: { isAvailable: false },
        });
    }

    if (tomorrowSlots.length > 1) {
        // Pending appointment
        await prisma.appointment.create({
            data: {
                userId: user2.id,
                serviceId: tomorrowSlots[1].serviceId,
                timeSlotId: tomorrowSlots[1].id,
                status: AppointmentStatus.PENDING,
                note: 'En attente de confirmation',
            },
        });

        // Update slot availability
        await prisma.timeSlot.update({
            where: { id: tomorrowSlots[1].id },
            data: { isAvailable: false },
        });
    }

    // Get a past slot for cancelled appointment demo
    const pastSlots = await prisma.timeSlot.findMany({
        where: {
            startAt: {
                lt: today,
            },
        },
        take: 1,
    });

    if (pastSlots.length > 0) {
        await prisma.appointment.create({
            data: {
                userId: user1.id,
                serviceId: pastSlots[0].serviceId,
                timeSlotId: pastSlots[0].id,
                status: AppointmentStatus.CANCELLED,
                note: 'Annulé par le client',
            },
        });
    }

    console.log('✅ Created sample appointments');

    console.log('\n🎉 Seed completed successfully!');
    console.log('\n📧 Login credentials:');
    console.log('  Admin: admin@example.com / Admin123!');
    console.log('  User:  user@example.com / User123!');
    console.log('  User:  marie@example.com / User123!');
}

main()
    .catch((e) => {
        console.error('❌ Seed failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
