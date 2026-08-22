const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database with custom demo accounts...');
    await prisma.attendance.deleteMany();
    await prisma.leaveRequest.deleteMany();
    await prisma.profile.deleteMany();
    await prisma.user.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const defaultPasswordHash = await bcrypt.hash('password123', salt);
    const admin = await prisma.user.create({
        data: {
            employeeId: 'ADM-001',
            email: 'souvik@dayflow.com',
            passwordHash: defaultPasswordHash,
            role: 'HR_ADMIN',
            profile: {
                create: {
                    firstName: 'Souvik',
                    lastName: 'Saha',
                    phone: '+91 9876543210',
                    address: 'Building 4, Cyber City, Bengaluru',
                    jobTitle: 'HR Director & Tech Lead',
                    department: 'Management',
                    baseSalary: 120000,
                    allowances: 15000,
                    deductions: 5000
                }
            }
        }
    });
    const emp1 = await prisma.user.create({
        data: {
            employeeId: 'EMP-101',
            email: 'rohit@dayflow.com',
            passwordHash: defaultPasswordHash,
            role: 'EMPLOYEE',
            profile: {
                create: {
                    firstName: 'Rohit',
                    lastName: 'Roy',
                    phone: '+91 9123456780',
                    address: 'Flat 302, Green Glen Layout, Bengaluru',
                    jobTitle: 'Senior Fullstack Engineer',
                    department: 'Engineering',
                    baseSalary: 85000,
                    allowances: 10000,
                    deductions: 4000
                }
            }
        }
    });
    const emp2 = await prisma.user.create({
        data: {
            employeeId: 'EMP-102',
            email: 'shriya@dayflow.com',
            passwordHash: defaultPasswordHash,
            role: 'EMPLOYEE',
            profile: {
                create: {
                    firstName: 'Shriya',
                    lastName: 'M',
                    phone: '+91 9988776655',
                    address: '42 Orchid Residency, Whitefield, Bengaluru',
                    jobTitle: 'Product Designer',
                    department: 'Product & Design',
                    baseSalary: 75000,
                    allowances: 8000,
                    deductions: 3000
                }
            }
        }
    });
    const today = new Date().toISOString().split('T')[0];
    await prisma.attendance.create({
        data: {
            userId: emp1.id,
            date: today,
            checkIn: new Date(new Date().setHours(9, 30, 0, 0)),
            status: 'PRESENT'
        }
    });
    await prisma.leaveRequest.create({
        data: {
            userId: emp2.id,
            type: 'PAID',
            startDate: '2026-08-25',
            endDate: '2026-08-27',
            reason: 'Attending Design & Tech Summit',
            status: 'PENDING'
        }
    });

    console.log('✅ Seeding complete!');
    console.log('---------------------------------------------------------');
    console.log('Admin (Souvik):  souvik@dayflow.com / password123');
    console.log('Emp 1 (Rohit):   rohit@dayflow.com  / password123');
    console.log('Emp 2 (Shriya):  shriya@dayflow.com / password123');
    console.log('---------------------------------------------------------');
}
main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });