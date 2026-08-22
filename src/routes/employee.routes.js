const express = require('express');
const prisma = require('../config/db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.get('/dashboard', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const today = new Date().toISOString().split('T')[0];

        const [profile, todayAttendance, pendingLeaves] = await Promise.all([
            prisma.profile.findUnique({ where: { userId } }),
            prisma.attendance.findUnique({ where: { userId_date: { userId, date: today } } }),
            prisma.leaveRequest.count({ where: { userId, status: 'PENDING' } })
        ]);
        res.json({
            name: profile ? `${profile.firstName} ${profile.lastName}` : 'Employee',
            jobTitle: profile?.jobTitle || 'Staff',
            department: profile?.department || 'General',
            todayAttendance: todayAttendance || { status: 'NOT_CHECKED_IN' },
            pendingLeavesCount: pendingLeaves
        });
    } catch (err) {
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
        const { phone, address, profilePicture } = req.body;
        const updated = await prisma.profile.update({
            where: { userId: req.user.userId },
            data: { phone, address, profilePicture }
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

        const netSalary = profile.baseSalary + profile.allowances - profile.deductions;
        res.json({
            baseSalary: profile.baseSalary,
            allowances: profile.allowances,
            deductions: profile.deductions,
            netSalary
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;