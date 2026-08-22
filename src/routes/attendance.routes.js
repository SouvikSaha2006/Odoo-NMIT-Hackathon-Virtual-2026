const express = require('express');
const prisma = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
router.post('/check-in', authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;
        const today = new Date().toISOString().split('T')[0];
        const existing = await prisma.attendance.findUnique({
            where: { userId_date: { userId, date: today } }
        });
        if (existing && existing.checkIn) {
            return res.status(400).json({ error: 'Already checked in today' });
        }
        const attendance = await prisma.attendance.upsert({
            where: { userId_date: { userId, date: today } },
            update: { checkIn: new Date(), status: 'PRESENT' },
            create: { userId, date: today, checkIn: new Date(), status: 'PRESENT' }
        });
        res.status(201).json(attendance);
    } catch (err) {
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
            return res.status(400).json({ error: 'You must check in first' });
        }
        const checkOutTime = new Date();
        const totalHours = Number(((checkOutTime - new Date(existing.checkIn)) / (1000 * 60 * 60)).toFixed(2));
        let status = 'ABSENT';
        if (totalHours >= 7) status = 'PRESENT';
        else if (totalHours >= 4) status = 'HALF_DAY';
        const attendance = await prisma.attendance.update({
            where: { userId_date: { userId, date: today } },
            data: { checkOut: checkOutTime, totalHours, status }
        });
        res.json(attendance);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.get('/my-history', authenticateToken, async (req, res) => {
    try {
        const records = await prisma.attendance.findMany({
            where: { userId: req.user.userId },
            orderBy: { date: 'desc' }
        });
        res.json(records);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;