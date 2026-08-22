const express = require('express');
const prisma = require('../config/db');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

router.post('/apply', authenticateToken, async (req, res) => {
    try {
        const { type, startDate, endDate, reason } = req.body;
        if (!type || !startDate || !endDate || !reason) {
            return res.status(400).json({ error: 'All fields (type, startDate, endDate, reason) are required' });
        }
        const leave = await prisma.leaveRequest.create({
            data: {
                userId: req.user.userId,
                type,
                startDate,
                endDate,
                reason,
                status: 'PENDING'
            }
        });
        res.status(201).json(leave);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.get('/my-leaves', authenticateToken, async (req, res) => {
    try {
        const leaves = await prisma.leaveRequest.findMany({
            where: { userId: req.user.userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(leaves);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;