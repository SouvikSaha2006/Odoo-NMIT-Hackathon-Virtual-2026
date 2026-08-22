import prisma from '../config/db.js';
import { analyzeBurnout } from '../services/aiService.js';

export async function evaluateEmployeeBurnout(req, res) {
    try {
        const { userId } = req.params;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: { attendances: true, profile: true },
        });

        if (!user) {
            return res.status(404).json({ error: 'Employee not found' });
        }

        if (user.attendances.length === 0) {
            return res.status(400).json({ error: 'No attendance records found for this employee to evaluate' });
        }

        const aiReport = await analyzeBurnout(user.employeeId, user.attendances);

        if (!aiReport) {
            return res.status(500).json({ error: 'Failed to generate burnout analysis' });
        }

        const savedAnalysis = await prisma.burnoutAnalysis.create({
            data: {
                userId: user.id,
                burnoutRiskLevel: aiReport.burnout_risk_level,
                burnoutScore: aiReport.burnout_score,
                averageDailyHours: aiReport.average_daily_hours,
                totalOvertimeHours: aiReport.total_overtime_hours,
                anomaliesJson: JSON.stringify(aiReport.anomalies || []),
                hrRecommendation: aiReport.hr_recommendation,
            },
        });

        return res.status(201).json({
            employee: {
                id: user.id,
                employeeId: user.employeeId,
                name: `${user.profile?.firstName || ''} ${user.profile?.lastName || ''}`.trim(),
                department: user.profile?.department || 'General',
                jobTitle: user.profile?.jobTitle || 'Staff',
            },
            analysis: savedAnalysis,
        });
    } catch (error) {
        console.error('Error running burnout analysis:', error);
        return res.status(500).json({ error: error.message || 'Internal server error' });
    }
}

export async function getBurnoutDashboard(req, res) {
    try {
        const reports = await prisma.burnoutAnalysis.findMany({
            include: {
                user: {
                    include: { profile: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        return res.json(reports);
    } catch (error) {
        console.error('Error fetching burnout dashboard:', error);
        return res.status(500).json({ error: error.message || 'Internal server error' });
    }
}