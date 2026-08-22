const API_BASE = '/api';

async function request(endpoint, options = {}) {
    const token = localStorage.getItem('dayflow_token');
    const headers = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
    };

    const config = {
        ...options,
        headers,
    };

    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, config);
        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.error || `Request failed with status ${response.status}`);
        }

        return data;
    } catch (err) {
        throw err;
    }
}

export const api = {
    // Auth
    signin: (credentials) => request('/auth/signin', { method: 'POST', body: credentials }),
    signup: (userData) => request('/auth/signup', { method: 'POST', body: userData }),
    getMe: () => request('/auth/me'),

    // Employee
    getDashboard: () => request('/employee/dashboard'),
    getProfile: () => request('/employee/profile'),
    updateProfile: (profileData) => request('/employee/profile', { method: 'PATCH', body: profileData }),
    getSalary: () => request('/employee/salary'),

    // Attendance
    checkIn: () => request('/attendance/check-in', { method: 'POST' }),
    checkOut: () => request('/attendance/check-out', { method: 'POST' }),
    getTodayAttendance: () => request('/attendance/today'),
    getMyAttendanceHistory: () => request('/attendance/my-history'),

    // Leaves
    applyLeave: (leaveData) => request('/leaves/apply', { method: 'POST', body: leaveData }),
    getMyLeaves: () => request('/leaves/my-leaves'),

    // Admin
    getAdminStats: () => request('/admin/dashboard-stats'),
    getEmployees: () => request('/admin/employees'),
    getEmployeeDetail: (id) => request('/admin/employees/' + id),
    updateEmployee: (id, data) => request('/admin/employees/' + id, { method: 'PATCH', body: data }),
    getAdminAttendance: (date) => request(`/admin/attendance${date ? `?date=${date}` : ''}`),
    getAdminLeaves: () => request('/admin/leaves'),
    updateLeaveStatus: (id, data) => request(`/admin/leaves/${id}/status`, { method: 'PATCH', body: data }),
    updateSalary: (userId, data) => request(`/admin/employees/${userId}/salary`, { method: 'PATCH', body: data }),

    // AI & Burnout
    getBurnoutDashboard: () => request('/admin/burnout-dashboard'),
    runBurnoutDiagnostic: (userId) => request(`/admin/burnout/${userId}`, { method: 'POST' }),
};

export default api;
