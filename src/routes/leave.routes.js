import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import {
    applyLeave,
    getPendingLeaves,
    updateLeaveStatus,
    getMyLeaves,
} from '../controllers/leaveController.js';

const router = express.Router();

router.post('/apply', authenticateToken, applyLeave);
router.get('/my-leaves', authenticateToken, getMyLeaves);
router.get('/pending', getPendingLeaves);
router.patch('/:id/status', updateLeaveStatus);

export default router;