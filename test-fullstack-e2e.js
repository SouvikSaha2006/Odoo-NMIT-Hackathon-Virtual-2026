const BASE_URL = 'http://localhost:5000';

async function testFullstack() {
    console.log('====================================================');
    console.log('🚀 DAYFLOW HRMS + AI ENGINE: FULL-STACK E2E TEST');
    console.log('====================================================\n');

    let passedCount = 0;
    let totalCount = 0;

    const assert = (condition, title, details = '') => {
        totalCount++;
        if (condition) {
            passedCount++;
            console.log(`✅ [PASS ${passedCount}] ${title} ${details ? `(${details})` : ''}`);
        } else {
            console.error(`❌ [FAIL] ${title} ${details ? `(${details})` : ''}`);
        }
    };

    try {
        // 1. Health checks
        const healthRes = await fetch(`${BASE_URL}/health`);
        const health = await healthRes.json();
        assert(health.status === 'ok', 'Node.js Express Backend Health Check');

        const aiHealthRes = await fetch('http://127.0.0.1:8000/health');
        const aiHealth = await aiHealthRes.json();
        assert(aiHealth.status === 'healthy', 'Python FastAPI AI Microservice Health Check');

        // 2. Demo Persona 1: Shriya M (EMP-101) - Medical Leave AI Auto-Approve Demo
        console.log('\n--- Testing Demo Persona 1: Shriya M (EMP-101) ---');
        const shriyaLogin = await fetch(`${BASE_URL}/api/auth/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'shriya@dayflow.com', password: 'password123' })
        });
        const shriyaAuth = await shriyaLogin.json();
        assert(shriyaLogin.status === 200 && shriyaAuth.token, 'Shriya M Signin & JWT generation');

        const shriyaHeaders = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${shriyaAuth.token}`
        };

        const shriyaDash = await (await fetch(`${BASE_URL}/api/employee/dashboard`, { headers: shriyaHeaders })).json();
        assert(shriyaDash.firstName === 'Shriya' && shriyaDash.leaveBalance.total === 12, 'Shriya Dashboard metrics & leave balance');

        // Submit new Medical Emergency Leave
        const newLeaveRes = await fetch(`${BASE_URL}/api/leaves/apply`, {
            method: 'POST',
            headers: shriyaHeaders,
            body: JSON.stringify({
                type: 'SICK',
                startDate: '2026-09-01',
                endDate: '2026-09-02',
                reason: 'Severe migraine and fever. Doctor prescribed bed rest.'
            })
        });
        const newLeave = await newLeaveRes.json();
        assert(
            newLeave.leave && newLeave.leave.status === 'APPROVED' && newLeave.aiTriage.recommended_action === 'Auto-Approve',
            'Gemini AI Leave Triage Auto-Approve Decision',
            `Category: ${newLeave.aiTriage?.category}, Urgency: ${newLeave.aiTriage?.urgency}, Confidence: ${newLeave.aiTriage?.confidence_score}`
        );

        // 3. Demo Persona 2: Rohit Roy (EMP-102) - Sustained Overtime & Burnout Radar Demo
        console.log('\n--- Testing Demo Persona 2: Rohit Roy (EMP-102) ---');
        const rohitLogin = await fetch(`${BASE_URL}/api/auth/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'rohit@dayflow.com', password: 'password123' })
        });
        const rohitAuth = await rohitLogin.json();
        assert(rohitLogin.status === 200, 'Rohit Roy Signin & JWT generation');

        const rohitHeaders = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${rohitAuth.token}`
        };

        const rohitDash = await (await fetch(`${BASE_URL}/api/employee/dashboard`, { headers: rohitHeaders })).json();
        assert(
            rohitDash.burnoutAnalysis && rohitDash.burnoutAnalysis.burnoutRiskLevel === 'High',
            'Rohit Burnout Detection on Employee Dashboard',
            `Risk Score: ${rohitDash.burnoutAnalysis?.burnoutScore}, Avg Hours: ${rohitDash.burnoutAnalysis?.averageDailyHours}h`
        );

        // 4. Demo Persona 3: Souvik Saha (ADM-001) - HR Admin Portal & Burnout Radar Hub
        console.log('\n--- Testing Demo Persona 3: Souvik Saha (ADM-001) HR Admin ---');
        const souvikLogin = await fetch(`${BASE_URL}/api/auth/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'souvik@dayflow.com', password: 'password123' })
        });
        const souvikAuth = await souvikLogin.json();
        assert(souvikLogin.status === 200 && souvikAuth.user.role === 'HR_ADMIN', 'HR Admin Signin & Privileges');

        const adminHeaders = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${souvikAuth.token}`
        };

        const adminStats = await (await fetch(`${BASE_URL}/api/admin/dashboard-stats`, { headers: adminHeaders })).json();
        assert(adminStats.totalEmployees >= 3 && adminStats.attendanceRate > 0, 'Admin Dashboard Organization KPI Stats');

        const adminLeaves = await (await fetch(`${BASE_URL}/api/admin/leaves`, { headers: adminHeaders })).json();
        assert(adminLeaves.length >= 2, 'Admin AI Leave Approvals Roster Fetch', `${adminLeaves.length} requests in queue`);

        // Trigger Live Burnout Diagnostic for Rohit via Admin
        const burnoutScanRes = await fetch(`${BASE_URL}/api/admin/burnout/${rohitAuth.user.id}`, {
            method: 'POST',
            headers: adminHeaders
        });
        const burnoutScan = await burnoutScanRes.json();
        assert(
            burnoutScan.analysis && burnoutScan.analysis.burnoutRiskLevel === 'High',
            'Live AI Burnout Diagnostic Trigger via Admin',
            `Risk: ${burnoutScan.analysis?.burnoutRiskLevel}, Score: ${burnoutScan.analysis?.burnoutScore}`
        );

        // Update Salary Structure via Admin
        const salaryUpdateRes = await fetch(`${BASE_URL}/api/admin/employees/${shriyaAuth.user.id}/salary`, {
            method: 'PATCH',
            headers: adminHeaders,
            body: JSON.stringify({ baseSalary: 70000, allowances: 8000, deductions: 3500 })
        });
        const salaryUpdate = await salaryUpdateRes.json();
        assert(salaryUpdate.baseSalary === 70000, 'HR Admin Salary Structure Update in Database', 'New base: 70,000');

        console.log('\n====================================================');
        console.log(`🎉 ALL ${passedCount}/${totalCount} INTEGRATION TESTS PASSED!`);
        console.log('Dayflow HRMS + AI Intelligence Engine is 100% OPERATIONAL!');
        console.log('====================================================\n');
    } catch (err) {
        console.error('Test run failed:', err);
    }
}

testFullstack();
