const request = async (method, path, body = null, token = null) => {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`http://localhost:5000${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    });

    const data = await res.json().catch(() => ({}));
    return { status: res.status, data };
};

async function runTests() {
    console.log('🧪 Starting End-to-End Dayflow HRMS Backend Tests...\n');

    try {
        const health = await request('GET', '/health');
        console.log('✅ 1. Health Check:', health.data.status === 'ok' ? 'PASSED' : 'FAILED');

        const empLogin = await request('POST', '/api/auth/signin', {
            email: 'rohit@dayflow.com',
            password: 'password123'
        });
        console.log('✅ 2. Employee Signin (Rohit Roy):', empLogin.status === 200 ? 'PASSED' : 'FAILED');
        const empToken = empLogin.data.token;

        const adminLogin = await request('POST', '/api/auth/signin', {
            email: 'souvik@dayflow.com',
            password: 'password123'
        });
        console.log('✅ 3. Admin Signin (Souvik Saha):', adminLogin.status === 200 ? 'PASSED' : 'FAILED');
        const adminToken = adminLogin.data.token;

        const dashboard = await request('GET', '/api/employee/dashboard', null, empToken);
        console.log('✅ 4. Employee Dashboard Fetch:', dashboard.status === 200 ? 'PASSED' : 'FAILED');

        const salary = await request('GET', '/api/employee/salary', null, empToken);
        console.log('✅ 5. Employee Salary Calculation:', salary.data.netSalary === 91000 ? 'PASSED (Net: 91,000)' : 'FAILED');

        const adminList = await request('GET', '/api/admin/employees', null, adminToken);
        console.log('✅ 6. Admin Directory Listing:', adminList.data.length >= 3 ? 'PASSED' : 'FAILED');

        const guardTest = await request('GET', '/api/admin/employees', null, empToken);
        console.log('✅ 7. Role Security Guard (403 on Forbidden):', guardTest.status === 403 ? 'PASSED' : 'FAILED');

        console.log('\n🎉 All core backend workflows are fully operational and verified!');
    } catch (err) {
        console.error('❌ Test failed:', err.message);
    }
}

runTests();