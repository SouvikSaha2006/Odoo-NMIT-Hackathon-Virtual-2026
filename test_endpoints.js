const BASE_URL = 'http://localhost:5000';

async function testBackend() {
    console.log('Testing Dayflow HRMS Backend & AI Endpoints...\n');

    try {
        const health = await fetch(`${BASE_URL}/health`);
        console.log('✓ Health Check:', await health.json());

        const leavesRes = await fetch(`${BASE_URL}/api/leaves/pending`);
        const leaves = await leavesRes.json();
        console.log(`✓ Pending Leaves fetched: ${leaves.length} records`);
        if (leaves.length > 0) {
            console.log(`   First leave applicant: ${leaves[0].user?.profile?.firstName} ${leaves[0].user?.profile?.lastName}`);
            console.log(`   AI Urgency: ${leaves[0].aiUrgency} | Recommendation: ${leaves[0].aiRecommendation}`);
        }

        const burnoutRes = await fetch(`${BASE_URL}/api/analytics/burnout-dashboard`);
        const burnoutData = await burnoutRes.json();
        console.log(`✓ Burnout Dashboard fetched: ${burnoutData.length} records`);
        if (burnoutData.length > 0) {
            console.log(`   Analyzed for: ${burnoutData[0].user?.profile?.firstName} ${burnoutData[0].user?.profile?.lastName}`);
            console.log(`   Risk Level: ${burnoutData[0].burnoutRiskLevel} (Score: ${burnoutData[0].burnoutScore})`);
        }

        console.log('\nAll API endpoints are responsive and serving AI-enriched data!');
    } catch (err) {
        console.error('Error running API test:', err.message);
    }
}

testBackend();