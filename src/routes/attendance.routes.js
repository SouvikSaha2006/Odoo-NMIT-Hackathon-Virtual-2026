import express from 'express';
import prisma from '../config/db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/check-in', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const today = new Date().toISOString().split('T')[0];

        const existing = await prisma.attendance.findUnique({
            where: { userId_date: { userId, date: today } }
        });

        if (existing && existing.checkIn) {
            return res.status(400).json({ error: 'Already checked in today', attendance: existing });
        }

        const now = new Date();
        const attendance = await prisma.attendance.upsert({
            where: { userId_date: { userId, date: today } },
            update: { checkIn: now, status: 'PRESENT' },
            create: { userId, date: today, checkIn: now, status: 'PRESENT' }
        });

        res.status(201).json({ message: 'Checked in successfully', attendance });
    } catch (err) {
        console.error('Check-in error:', err);
        res.status(500).json({ error: err.message });
    }
});

router.post('/check-out', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const today = new Date().toISOString().split('T')[0];

        const existing = await prisma.attendance.findUnique({
            where: { userId_date: { userId, date: today } }
        });

        if (!existing || !existing.checkIn) {
            return res.status(400).json({ error: 'You must check in first before checking out' });
        }

        const checkOutTime = new Date();
        const checkInTime = new Date(existing.checkIn);
        const diffHours = (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60 * 60);
        const totalHours = Number(Math.max(0.1, diffHours).toFixed(2));

        let status = 'ABSENT';
        if (totalHours >= 7.0) status = 'PRESENT';
        else if (totalHours >= 3.5) status = 'HALF_DAY';
        else status = 'PRESENT'; // default present if worked

        const attendance = await prisma.attendance.update({
            where: { userId_date: { userId, date: today } },
            data: { checkOut: checkOutTime, totalHours, status }
        });

        res.json({ message: 'Checked out successfully', attendance });
    } catch (err) {
        console.error('Check-out error:', err);
        res.status(500).json({ error: err.message });
    }
});

router.get('/today', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const today = new Date().toISOString().split('T')[0];

        const record = await prisma.attendance.findUnique({
            where: { userId_date: { userId, date: today } }
        });

        res.json(record || { date: today, status: 'NOT_CHECKED_IN', totalHours: 0 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/my-history', authenticateToken, async (req, res) => {
    try {
        const records = await prisma.attendance.findMany({
            where: { userId: req.user.userId },
            orderBy: { date: 'desc' },
            take: 30,
        });
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;