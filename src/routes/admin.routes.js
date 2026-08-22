const express = require('express');
const prisma = require('../config/db');
const { authenticateToken, authorizeRole } = require('../middleware/auth');
const router = express.Router();

router.use(authenticateToken, authorizeRole('HR_ADMIN'));
router.get('/employees', async (req, res) => {
    try {
        const employees = await prisma.user.findMany({
            include: { profile: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(employees);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.get('/attendance', async (req, res) => {
    try {
        const { date } = req.query;
        const filter = date ? { date } : {};

        const records = await prisma.attendance.findMany({
            where: filter,
            include: {
                user: {
                    select: {
                        employeeId: true,
                        email: true,
                        profile: { select: { firstName: true, lastName: true, department: true } }
                    }
                }
            },
            orderBy: { date: 'desc' }
        });
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.get('/leaves', async (req, res) => {
    try {
        const requests = await prisma.leaveRequest.findMany({
            include: {
                user: {
                    select: {
                        employeeId: true,
                        email: true,
                        profile: { select: { firstName: true, lastName: true, department: true } }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.patch('/leaves/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, adminRemarks } = req.body;

        if (!['APPROVED', 'REJECTED'].includes(status)) {
            return res.status(400).json({ error: 'Status must be APPROVED or REJECTED' });
        }
        const updated = await prisma.leaveRequest.update({
            where: { id },
            data: { status, adminRemarks }
        });
        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.patch('/employees/:userId/salary', async (req, res) => {
    try {
        const { userId } = req.params;
        const { baseSalary, allowances, deductions } = req.body;

        const updatedProfile = await prisma.profile.update({
            where: { userId },
            data: {
                baseSalary: Number(baseSalary),
                allowances: Number(allowances),
                deductions: Number(deductions)
            }
        });
        res.json(updatedProfile);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;