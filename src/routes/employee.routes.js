import express from 'express';
import prisma from '../config/db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const today = new Date().toISOString().split('T')[0];

        const [profile, todayAttendance, pendingLeaves, recentLeaves, burnout] = await Promise.all([
            prisma.profile.findUnique({ where: { userId } }),
            prisma.attendance.findUnique({ where: { userId_date: { userId, date: today } } }),
            prisma.leaveRequest.count({ where: { userId, status: 'PENDING' } }),
            prisma.leaveRequest.findMany({
                where: { userId },
                orderBy: { createdAt: 'desc' },
                take: 5
            }),
            prisma.burnoutAnalysis.findFirst({
                where: { userId },
                orderBy: { createdAt: 'desc' }
            })
        ]);

        res.json({
            name: profile ? `${profile.firstName} ${profile.lastName}` : 'Employee',
            firstName: profile?.firstName || 'Employee',
            lastName: profile?.lastName || '',
            jobTitle: profile?.jobTitle || 'Staff',
            department: profile?.department || 'General',
            todayAttendance: todayAttendance || { status: 'NOT_CHECKED_IN' },
            pendingLeavesCount: pendingLeaves,
            recentLeaves,
            burnoutAnalysis: burnout,
            leaveBalance: {
                casual: 6,
                sick: 4,
                paid: 2,
                total: 12
            }
        });
    } catch (err) {
        console.error('Employee dashboard error:', err);
        res.status(500).json({ error: err.message });
    }
});

router.get('/profile', authenticateToken, async (req, res) => {
    try {
        const profile = await prisma.profile.findUnique({
            where: { userId: req.user.userId },
            include: { user: { select: { email: true, employeeId: true, role: true } } }
        });
        if (!profile) return res.status(404).json({ error: 'Profile not found' });
        res.json(profile);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.patch('/profile', authenticateToken, async (req, res) => {
    try {
        const { phone, address, profilePicture, firstName, lastName } = req.body;
        const updated = await prisma.profile.update({
            where: { userId: req.user.userId },
            data: {
                phone: phone !== undefined ? phone : undefined,
                address: address !== undefined ? address : undefined,
                profilePicture: profilePicture !== undefined ? profilePicture : undefined,
                firstName: firstName !== undefined ? firstName : undefined,
                lastName: lastName !== undefined ? lastName : undefined,
            }
        });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/salary', authenticateToken, async (req, res) => {
    try {
        const profile = await prisma.profile.findUnique({
            where: { userId: req.user.userId }
        });
        if (!profile) return res.status(404).json({ error: 'Profile not found' });

        const baseSalary = profile.baseSalary || 50000;
        const allowances = profile.allowances || 5000;
        const deductions = profile.deductions || 2000;
        const netSalary = baseSalary + allowances - deductions;

        res.json({
            baseSalary,
            allowances,
            deductions,
            netSalary,
            hra: Math.round(allowances * 0.5),
            travel: Math.round(allowances * 0.25),
            other: Math.round(allowances * 0.25),
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;