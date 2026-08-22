const express = require('express');
const cors = require('cors');
require('dotenv').config();

const {
    applyLeave,
    getPendingLeaves,
    updateLeaveStatus,
} = require('./controllers/leaveController');

const {
    evaluateEmployeeBurnout,
    getBurnoutDashboard,
} = require('./controllers/analyticsController');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


app.get('/', (req, res) => {
    res.json({ message: 'HRMS Node.js Backend API is running' });
});


app.post('/api/leaves/apply', applyLeave);
app.get('/api/leaves/pending', getPendingLeaves);
app.patch('/api/leaves/:id/status', updateLeaveStatus);


app.post('/api/analytics/burnout/:userId', evaluateEmployeeBurnout);
app.get('/api/analytics/burnout-dashboard', getBurnoutDashboard);

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});