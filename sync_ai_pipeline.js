const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const AI_SERVICE_BASE_URL = 'http://127.0.0.1:8000';

async function syncLeaveTriage() {
    console.log('\n--- Checking Pending Leave Requests for AI Triage ---');
    const pendingLeaves = await prisma.leaveRequest.findMany({
        where: { aiRecommendation: null },
        include: { user: true }
    });

    if (pendingLeaves.length === 0) {
        console.log('No un-triaged leave requests found.');
        return;
    }

    for (const leave of pendingLeaves) {
        console.log(`Processing triage for ${leave.user.employeeId} (${leave.type})...`);

        try {
            const response = await fetch(`${AI_SERVICE_BASE_URL}/api/ai/triage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    employee_id: leave.user.employeeId,
                    leave_type: leave.type,
                    start_date: leave.startDate,
                    end_date: leave.endDate,
                    remarks: leave.reason
                })
            });

            if (!response.ok) throw new Error(`API Error: ${response.statusText}`);

            const aiDecision = await response.json();

            await prisma.leaveRequest.update({
                where: { id: leave.id },
                data: {
                    aiSummary: aiDecision.summary,
                    aiCategory: aiDecision.category,
                    aiUrgency: aiDecision.urgency,
                    aiRecommendation: aiDecision.recommended_action,
                    aiConfidenceScore: aiDecision.confidence_score,
                    aiRiskFactors: JSON.stringify(aiDecision.risk_factors),
                    aiSuggestedComment: aiDecision.suggested_hr_comment,
                    status: aiDecision.recommended_action === 'Auto-Approve' ? 'APPROVED' : 'PENDING'
                }
            });

            console.log(`-> Updated Leave [${leave.id}]: Action=${aiDecision.recommended_action}, Urgency=${aiDecision.urgency}`);
        } catch (err) {
            console.error(`Failed to triage leave ${leave.id}:`, err.message);
        }
    }
}

async function syncBurnoutAnalysis() {
    console.log('\n--- Running Attendance & Burnout Risk Analysis ---');
    const users = await prisma.user.findMany({
        where: { role: 'EMPLOYEE' },
        include: { attendances: true }
    });

    for (const user of users) {
        if (user.attendances.length === 0) continue;

        console.log(`Analyzing burnout risk for ${user.employeeId}...`);
        const records = user.attendances.map(a => ({
            date: a.date,
            hours_worked: a.totalHours
        }));

        try {
            const response = await fetch(`${AI_SERVICE_BASE_URL}/api/ai/burnout-analysis`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    employee_id: user.employeeId,
                    records: records
                })
            });

            if (!response.ok) throw new Error(`API Error: ${response.statusText}`);

            const analysis = await response.json();

            await prisma.burnoutAnalysis.create({
                data: {
                    userId: user.id,
                    burnoutRiskLevel: analysis.burnout_risk_level,
                    burnoutScore: analysis.burnout_score,
                    averageDailyHours: analysis.average_daily_hours,
                    totalOvertimeHours: analysis.total_overtime_hours,
                    anomaliesJson: JSON.stringify(analysis.anomalies),
                    hrRecommendation: analysis.hr_recommendation
                }
            });

            console.log(`-> Saved Burnout Report for ${user.employeeId}: Risk=${analysis.burnout_risk_level} (Score: ${analysis.burnout_score})`);
        } catch (err) {
            console.error(`Failed burnout analysis for ${user.employeeId}:`, err.message);
        }
    }
}

async function runPipeline() {
    try {
        await syncLeaveTriage();
        await syncBurnoutAnalysis();
        console.log('\nAll AI data successfully synchronized with SQLite database!');
    } finally {
        await prisma.$disconnect();
    }
}

runPipeline();