const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Clearing old data...');
    await prisma.burnoutAnalysis.deleteMany();
    await prisma.leaveRequest.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.profile.deleteMany();
    await prisma.user.deleteMany();

    console.log('Seeding employees...');

    const user1 = await prisma.user.create({
        data: {
            employeeId: 'EMP-101',
            email: 'alex.chen@company.com',
            passwordHash: 'hashed_pw_123',
            role: 'EMPLOYEE',
            profile: {
                create: {
                    firstName: 'Alex',
                    lastName: 'Chen',
                    jobTitle: 'Frontend Engineer',
                    department: 'Engineering',
                    baseSalary: 75000,
                },
            },
            attendances: {
                create: [
                    { date: '2026-08-17', totalHours: 8.0, status: 'PRESENT' },
                    { date: '2026-08-18', totalHours: 8.5, status: 'PRESENT' },
                    { date: '2026-08-19', totalHours: 8.0, status: 'PRESENT' },
                    { date: '2026-08-20', totalHours: 7.5, status: 'PRESENT' },
                    { date: '2026-08-21', totalHours: 8.0, status: 'PRESENT' },
                ],
            },
            leaveRequests: {
                create: [
                    {
                        type: 'SICK',
                        startDate: '2026-08-25',
                        endDate: '2026-08-26',
                        reason: 'High fever and severe throat infection. Doctor advised 2 days bed rest.',
                        status: 'PENDING',
                    },
                ],
            },
        },
    });

    const user2 = await prisma.user.create({
        data: {
            employeeId: 'EMP-102',
            email: 'sarah.miller@company.com',
            passwordHash: 'hashed_pw_456',
            role: 'EMPLOYEE',
            profile: {
                create: {
                    firstName: 'Sarah',
                    lastName: 'Miller',
                    jobTitle: 'Backend Tech Lead',
                    department: 'Engineering',
                    baseSalary: 95000,
                },
            },
            attendances: {
                create: [
                    { date: '2026-08-17', totalHours: 12.5, status: 'PRESENT' },
                    { date: '2026-08-18', totalHours: 11.5, status: 'PRESENT' },
                    { date: '2026-08-19', totalHours: 13.0, status: 'PRESENT' },
                    { date: '2026-08-20', totalHours: 12.0, status: 'PRESENT' },
                    { date: '2026-08-21', totalHours: 10.5, status: 'PRESENT' },
                ],
            },
            leaveRequests: {
                create: [
                    {
                        type: 'PAID',
                        startDate: '2026-08-28',
                        endDate: '2026-08-28',
                        reason: 'personal work',
                        status: 'PENDING',
                    },
                ],
            },
        },
    });

    await prisma.user.create({
        data: {
            employeeId: 'ADM-001',
            email: 'hr.admin@company.com',
            passwordHash: 'admin_pw_root',
            role: 'HR_ADMIN',
            profile: {
                create: {
                    firstName: 'Rachel',
                    lastName: 'Green',
                    jobTitle: 'Head of Human Resources',
                    department: 'People Operations',
                    baseSalary: 110000,
                },
            },
        },
    });

    console.log('Database seeded successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });