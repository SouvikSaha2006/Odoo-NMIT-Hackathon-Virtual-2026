import prisma from '../config/db.js';
import { triageLeave } from '../services/aiService.js';

export async function applyLeave(req, res) {
    try {
        const userId = req.user?.userId || req.body.userId;
        const { type, startDate, endDate, reason } = req.body;

        if (!userId || !type || !startDate || !endDate || !reason) {
            return res.status(400).json({ error: 'Missing required fields (type, startDate, endDate, reason)' });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { profile: true },
        });

        if (!user) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        const aiDecision = await triageLeave({
            employeeId: user.employeeId,
            type,
            startDate,
            endDate,
            reason,
        });

        let initialStatus = 'PENDING';
        if (aiDecision && aiDecision.recommended_action === 'Auto-Approve' && aiDecision.confidence_score >= 0.90) {
            initialStatus = 'APPROVED';
        }

        const newLeave = await prisma.leaveRequest.create({
            data: {
                userId: user.id,
                type,
                startDate,
                endDate,
                reason,
                status: initialStatus,
                adminRemarks: initialStatus === 'APPROVED' ? (aiDecision.suggested_hr_comment || 'Auto-Approved by Gemini AI Triage') : null,
                aiSummary: aiDecision?.summary || null,
                aiCategory: aiDecision?.category || null,
                aiUrgency: aiDecision?.urgency || 'Medium',
                aiRecommendation: aiDecision?.recommended_action || 'Review-Manually',
                aiConfidenceScore: aiDecision?.confidence_score || null,
                aiRiskFactors: aiDecision ? JSON.stringify(aiDecision.risk_factors) : '[]',
                aiSuggestedComment: aiDecision?.suggested_hr_comment || null,
            },
        });

        return res.status(201).json({
            message: initialStatus === 'APPROVED' ? 'Leave auto-approved by AI Triage' : 'Leave submitted for HR review',
            leave: newLeave,
            aiTriage: aiDecision,
        });
    } catch (error) {
        console.error('Error applying leave:', error);
        return res.status(500).json({ error: error.message || 'Internal server error' });
    }
}

export async function getPendingLeaves(req, res) {
    try {
        const leaves = await prisma.leaveRequest.findMany({
            include: {
                user: {
                    include: { profile: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        const urgencyWeight = { High: 3, Medium: 2, Low: 1 };
        const sorted = leaves.sort((a, b) => {
            const weightA = urgencyWeight[a.aiUrgency] || 0;
            const weightB = urgencyWeight[b.aiUrgency] || 0;
            return weightB - weightA;
        });

        return res.json(sorted);
    } catch (error) {
        console.error('Error fetching leaves:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}

export async function updateLeaveStatus(req, res) {
    try {
        const { id } = req.params;
        const { status, adminRemarks } = req.body;

        if (status && !['APPROVED', 'REJECTED', 'PENDING'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const updated = await prisma.leaveRequest.update({
            where: { id },
            data: {
                status: status || undefined,
                adminRemarks: adminRemarks !== undefined ? adminRemarks : undefined,
            },
            include: {
                user: { include: { profile: true } }
            }
        });

        return res.json(updated);
    } catch (error) {
        console.error('Error updating leave status:', error);
        return res.status(500).json({ error: 'Failed to update leave status' });
    }
}

export async function getMyLeaves(req, res) {
    try {
        const userId = req.user.userId;
        const leaves = await prisma.leaveRequest.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        return res.json(leaves);
    } catch (error) {
        console.error('Error fetching my leaves:', error);
        return res.status(500).json({ error: error.message });
    }
}