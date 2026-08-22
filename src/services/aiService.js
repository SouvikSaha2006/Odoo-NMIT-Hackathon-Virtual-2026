const AI_BASE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:8000';

async function triageLeave(leaveData) {
    try {
        const response = await fetch(`${AI_BASE_URL}/api/ai/triage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                employee_id: leaveData.employeeId,
                leave_type: leaveData.type,
                start_date: leaveData.startDate,
                end_date: leaveData.endDate,
                remarks: leaveData.reason,
            }),
        });

        if (!response.ok) {
            console.error(`AI triage failed with status ${response.status}`);
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('Error connecting to AI service:', error.message);
        return null;
    }
}

async function analyzeBurnout(employeeId, attendanceRecords) {
    try {
        const response = await fetch(`${AI_BASE_URL}/api/ai/burnout-analysis`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                employee_id: employeeId,
                records: attendanceRecords.map((r) => ({
                    date: r.date,
                    hours_worked: r.totalHours,
                })),
            }),
        });

        if (!response.ok) {
            console.error(`AI burnout analysis failed with status ${response.status}`);
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error('Error connecting to AI service:', error.message);
        return null;
    }
}

module.exports = {
    triageLeave,
    analyzeBurnout,
};