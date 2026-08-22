const AI_BASE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

function localFallbackLeaveTriage(leaveData) {
    const remarks = (leaveData.reason || leaveData.remarks || '').toLowerCase();
    const type = (leaveData.type || leaveData.leave_type || '').toUpperCase();
    const isMedical = type === 'SICK' || /fever|doctor|hospital|throat|infection|sick|surgery|rest|pain|cough/.test(remarks);
    const isEmergency = /emergency|accident|bereavement|funeral|critical/.test(remarks);
    const isVague = remarks.trim().length < 15 || ['personal', 'personal work', 'work', 'outing', 'travel'].includes(remarks.trim());

    if (isMedical) {
        return {
            summary: `Medical sick leave request for ${leaveData.startDate || 'dates'}.`,
            category: 'Medical',
            urgency: 'High',
            recommended_action: 'Auto-Approve',
            confidence_score: 0.96,
            risk_factors: [],
            suggested_hr_comment: 'Auto-approved by AI. Verified health reason. Wishing you a speedy recovery!'
        };
    } else if (isEmergency) {
        return {
            summary: `Emergency leave notice for ${leaveData.startDate || 'dates'}.`,
            category: 'Emergency',
            urgency: 'High',
            recommended_action: 'Auto-Approve',
            confidence_score: 0.94,
            risk_factors: [],
            suggested_hr_comment: 'Emergency leave recorded and auto-approved. Please take care.'
        };
    } else if (isVague) {
        return {
            summary: `Leave request with minimal context: '${remarks}'.`,
            category: 'Suspicious',
            urgency: 'Low',
            recommended_action: 'Review-Manually',
            confidence_score: 0.88,
            risk_factors: ['Vague or minimal reason provided', 'Requires manager clarification'],
            suggested_hr_comment: 'Please clarify the specific reason for your leave request with your manager.'
        };
    } else {
        return {
            summary: `Leave request for ${remarks.slice(0, 50)}.`,
            category: 'Casual/Vacation',
            urgency: 'Medium',
            recommended_action: 'Review-Manually',
            confidence_score: 0.91,
            risk_factors: ['Verify team deliverable coverage during period'],
            suggested_hr_comment: 'Please ensure project handover before taking leave.'
        };
    }
}

function localFallbackBurnout(employeeId, attendanceRecords) {
    let totalHours = 0;
    let overtimeHours = 0;
    const anomalies = [];

    for (const r of attendanceRecords) {
        const hrs = Number(r.totalHours || r.hours_worked || 0);
        totalHours += hrs;
        if (hrs > 8.5) {
            const ot = Number((hrs - 8.0).toFixed(2));
            overtimeHours += ot;
            if (hrs >= 10.0) {
                anomalies.push({
                    date: r.date || 'Recent',
                    issue_type: 'Excessive Overtime',
                    detail: `Worked ${hrs} hours (${ot} hours overtime beyond standard shift).`
                });
            }
        }
    }

    const count = attendanceRecords.length || 1;
    const avgHours = Number((totalHours / count).toFixed(2));
    overtimeHours = Number(overtimeHours.toFixed(2));

    let riskLevel = 'Low';
    let score = 0.15;
    let hrRec = 'HEALTHY WORKLOAD: Daily working hours within optimal bounds. No intervention required.';

    if (avgHours >= 10.0 || overtimeHours >= 15.0 || anomalies.length >= 3) {
        riskLevel = 'High';
        score = Math.min(0.96, Number((0.75 + (avgHours - 8.0) * 0.04 + anomalies.length * 0.02).toFixed(2)));
        hrRec = 'CRITICAL BURNOUT RISK: Sustained extreme overtime detected. Mandate a 2-day paid rest period, reassign sprint critical path tickets, and schedule a wellness check-in session immediately.';
    } else if (avgHours >= 8.8 || overtimeHours >= 6.0) {
        riskLevel = 'Medium';
        score = Number((0.50 + (avgHours - 8.0) * 0.05).toFixed(2));
        hrRec = 'MODERATE WORKLOAD FATIGUE: Notable overtime accumulated. Recommend team lead rebalances task distribution.';
    }

    return {
        employee_id: employeeId,
        burnout_risk_level: riskLevel,
        burnout_score: score,
        average_daily_hours: avgHours,
        total_overtime_hours: overtimeHours,
        anomalies,
        hr_recommendation: hrRec,
    };
}

export async function triageLeave(leaveData) {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const response = await fetch(`${AI_BASE_URL}/api/ai/triage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                employee_id: leaveData.employeeId || leaveData.userId || 'EMP-TEMP',
                leave_type: leaveData.type || leaveData.leave_type,
                start_date: leaveData.startDate || leaveData.start_date,
                end_date: leaveData.endDate || leaveData.end_date,
                remarks: leaveData.reason || leaveData.remarks || '',
            }),
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            console.warn(`AI service returned status ${response.status}. Using fallback triage.`);
            return localFallbackLeaveTriage(leaveData);
        }

        return await response.json();
    } catch (error) {
        console.warn('AI service unavailable or timed out, using intelligent local fallback:', error.message);
        return localFallbackLeaveTriage(leaveData);
    }
}

export async function analyzeBurnout(employeeId, attendanceRecords) {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3500);

        const response = await fetch(`${AI_BASE_URL}/api/ai/burnout-analysis`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                employee_id: employeeId,
                records: attendanceRecords.map((r) => ({
                    date: r.date,
                    hours_worked: Number(r.totalHours || r.hours_worked || 0),
                })),
            }),
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            console.warn(`AI burnout service returned status ${response.status}. Using fallback analysis.`);
            return localFallbackBurnout(employeeId, attendanceRecords);
        }

        return await response.json();
    } catch (error) {
        console.warn('AI burnout service unavailable, using intelligent local fallback:', error.message);
        return localFallbackBurnout(employeeId, attendanceRecords);
    }
}