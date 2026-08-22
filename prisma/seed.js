import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding Dayflow HRMS database with Live Demo Profiles...');

    // Clear existing data in correct relation order
    await prisma.burnoutAnalysis.deleteMany();
    await prisma.leaveRequest.deleteMany();
    await prisma.attendance.deleteMany();
    await prisma.profile.deleteMany();
    await prisma.user.deleteMany();

    const hashedPassword = await bcrypt.hash('password123', 10);

    // Profile 1: Shriya M (EMP-101) - Frontend Engineer
    const shriya = await prisma.user.create({
        data: {
            employeeId: 'EMP-101',
            email: 'shriya@dayflow.com',
            passwordHash: hashedPassword,
            role: 'EMPLOYEE',
            profile: {
                create: {
                    firstName: 'Shriya',
                    lastName: 'M',
                    phone: '+91 98765 43210',
                    address: 'Bengaluru, Karnataka',
                    jobTitle: 'Frontend Engineer',
                    department: 'Engineering',
                    baseSalary: 65000,
                    allowances: 7500,
                    deductions: 3000
                }
            }
        }
    });

    // Profile 2: Rohit Roy (EMP-102) - Backend Tech Lead
    const rohit = await prisma.user.create({
        data: {
            employeeId: 'EMP-102',
            email: 'rohit@dayflow.com',
            passwordHash: hashedPassword,
            role: 'EMPLOYEE',
            profile: {
                create: {
                    firstName: 'Rohit',
                    lastName: 'Roy',
                    phone: '+91 98765 43211',
                    address: 'Bengaluru, Karnataka',
                    jobTitle: 'Backend Tech Lead',
                    department: 'Engineering',
                    baseSalary: 85000,
                    allowances: 10000,
                    deductions: 4000
                }
            }
        }
    });

    // Profile 3: Souvik Saha (ADM-001) - Head of HR (Admin)
    const souvik = await prisma.user.create({
        data: {
            employeeId: 'ADM-001',
            email: 'souvik@dayflow.com',
            passwordHash: hashedPassword,
            role: 'HR_ADMIN',
            profile: {
                create: {
                    firstName: 'Souvik',
                    lastName: 'Saha',
                    phone: '+91 98765 43212',
                    address: 'Bengaluru, Karnataka',
                    jobTitle: 'Head of Human Resources',
                    department: 'Human Resources',
                    baseSalary: 95000,
                    allowances: 12000,
                    deductions: 5000
                }
            }
        }
    });

    console.log('✅ Created users: Shriya M (EMP-101), Rohit Roy (EMP-102), Souvik Saha (ADM-001)');

    // Seed Attendance for Shriya (Normal 8-hour days)
    const datesShriya = ['2026-08-18', '2026-08-19', '2026-08-20', '2026-08-21', '2026-08-22'];
    for (const d of datesShriya) {
        await prisma.attendance.create({
            data: {
                userId: shriya.id,
                date: d,
                checkIn: new Date(`${d}T09:00:00Z`),
                checkOut: new Date(`${d}T17:30:00Z`),
                totalHours: 8.5,
                status: 'PRESENT'
            }
        });
    }

    // Seed Attendance for Rohit (Sustained Overtime: 11-12.5 hour days)
    const rohitWorkDays = [
        { date: '2026-08-15', hours: 11.5 },
        { date: '2026-08-16', hours: 10.5 },
        { date: '2026-08-17', hours: 12.0 },
        { date: '2026-08-18', hours: 11.0 },
        { date: '2026-08-19', hours: 11.8 },
        { date: '2026-08-20', hours: 12.5 },
        { date: '2026-08-21', hours: 11.2 },
        { date: '2026-08-22', hours: 10.8 }
    ];
    for (const item of rohitWorkDays) {
        await prisma.attendance.create({
            data: {
                userId: rohit.id,
                date: item.date,
                checkIn: new Date(`${item.date}T08:30:00Z`),
                checkOut: new Date(`${item.date}T20:30:00Z`),
                totalHours: item.hours,
                status: 'PRESENT'
            }
        });
    }

    // Seed Attendance for Souvik
    await prisma.attendance.create({
        data: {
            userId: souvik.id,
            date: '2026-08-22',
            checkIn: new Date('2026-08-22T09:00:00Z'),
            checkOut: new Date('2026-08-22T18:00:00Z'),
            totalHours: 9.0,
            status: 'PRESENT'
        }
    });

    console.log('✅ Seeded attendance records for demo profiles');

    // Seed Leave Request for Shriya (Medical Emergency - AI Triaged: Auto-Approve)
    await prisma.leaveRequest.create({
        data: {
            userId: shriya.id,
            type: 'SICK',
            startDate: '2026-08-25',
            endDate: '2026-08-26',
            reason: 'High fever and severe throat infection. Doctor advised 2 days bed rest.',
            status: 'APPROVED',
            adminRemarks: 'Auto-Approved by Gemini AI Triage: Genuine medical emergency with low risk.',
            aiSummary: 'Shriya requested 2 days sick leave due to high fever and doctor-advised bed rest.',
            aiCategory: 'Medical',
            aiUrgency: 'High',
            aiRecommendation: 'Auto-Approve',
            aiConfidenceScore: 0.96,
            aiRiskFactors: JSON.stringify(['No conflicting team deliverables', 'Low annual sick leave balance usage']),
            aiSuggestedComment: 'Medical leave request validated. Auto-approved for 2 days.'
        }
    });

    // Seed Leave Request for Rohit (Casual Leave - AI Triaged: Review-Manually)
    await prisma.leaveRequest.create({
        data: {
            userId: rohit.id,
            type: 'PAID',
            startDate: '2026-08-28',
            endDate: '2026-08-30',
            reason: 'Attending family function out of station.',
            status: 'PENDING',
            aiSummary: 'Rohit requested 3 days paid leave for a family event.',
            aiCategory: 'Casual/Vacation',
            aiUrgency: 'Medium',
            aiRecommendation: 'Review-Manually',
            aiConfidenceScore: 0.89,
            aiRiskFactors: JSON.stringify(['High critical backend task workload scheduled during sprint']),
            aiSuggestedComment: 'Verify backend deployment schedule before approving 3-day absence.'
        }
    });

    console.log('✅ Seeded AI-triaged leave requests');

    // Seed Burnout Analysis for Rohit Roy (High Risk Score > 0.80)
    await prisma.burnoutAnalysis.create({
        data: {
            userId: rohit.id,
            burnoutRiskLevel: 'High',
            burnoutScore: 0.88,
            averageDailyHours: 11.4,
            totalOvertimeHours: 27.2,
            anomaliesJson: JSON.stringify([
                { date: '2026-08-20', issue_type: 'Excessive Overtime', detail: 'Worked 12.5 hours (4.5 hours overtime)' },
                { date: '2026-08-17', issue_type: 'Excessive Overtime', detail: 'Worked 12.0 hours (4.0 hours overtime)' },
                { date: '2026-08-15 to 2026-08-22', issue_type: 'Irregular Hours', detail: '8 consecutive heavy workdays averaging 11.4 hours' }
            ]),
            hrRecommendation: 'CRITICAL BURNOUT RISK: Mandate a 2-day paid rest period, reassign sprint critical path tickets, and schedule a mental wellness 1:1 session immediately.'
        }
    });

    console.log('✅ Seeded Burnout Analysis for Rohit Roy');
    console.log('🚀 Dayflow HRMS Database Seeding Complete!');
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });