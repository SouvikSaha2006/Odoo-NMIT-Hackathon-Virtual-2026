import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import employeeRoutes from './routes/employee.routes.js';
import attendanceRoutes from './routes/attendance.routes.js';
import leaveRoutes from './routes/leave.routes.js';
import adminRoutes from './routes/admin.routes.js';
import { evaluateEmployeeBurnout, getBurnoutDashboard } from './controllers/analyticsController.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/employee', employeeRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/admin', adminRoutes);

// Direct analytics endpoints
app.use('/api/analytics/burnout-dashboard', getBurnoutDashboard);
app.use('/api/analytics/burnout/:userId', evaluateEmployeeBurnout);

// Health Check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'Dayflow HRMS Backend API',
        timestamp: new Date().toISOString()
    });
});

app.get('/', (req, res) => {
    res.json({
        message: 'Dayflow HRMS Backend API is running with AI Intelligence Engine',
        docs: '/health'
    });
});

// Start Server
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`🚀 Dayflow HRMS Backend running on http://localhost:${PORT}`);
    });
}

export default app;