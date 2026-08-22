import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/db.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dayflow-hackathon-super-secret-key';

router.post('/signup', async (req, res) => {
    try {
        const { employeeId, email, password, role, firstName, lastName, jobTitle, department } = req.body;

        if (!employeeId || !email || !password) {
            return res.status(400).json({ error: 'Employee ID, email, and password are required' });
        }

        const existingUser = await prisma.user.findFirst({
            where: { OR: [{ email }, { employeeId }] }
        });

        if (existingUser) {
            return res.status(400).json({ error: 'User with this email or Employee ID already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const user = await prisma.user.create({
            data: {
                employeeId,
                email,
                passwordHash,
                role: role || 'EMPLOYEE',
                profile: {
                    create: {
                        firstName: firstName || 'New',
                        lastName: lastName || 'Employee',
                        jobTitle: jobTitle || 'Staff',
                        department: department || 'General',
                        baseSalary: 50000,
                        allowances: 5000,
                        deductions: 2000,
                    }
                }
            },
            include: { profile: true }
        });

        const token = jwt.sign(
            { userId: user.id, employeeId: user.employeeId, role: user.role },
            JWT_SECRET,
            { expiresIn: '12h' }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: user.id,
                employeeId: user.employeeId,
                email: user.email,
                role: user.role,
                firstName: user.profile?.firstName,
                lastName: user.profile?.lastName,
                jobTitle: user.profile?.jobTitle,
                department: user.profile?.department,
            }
        });
    } catch (err) {
        console.error('Signup error:', err);
        res.status(500).json({ error: err.message });
    }
});

router.post('/signin', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = await prisma.user.findFirst({
            where: {
                OR: [
                    { email: email.trim().toLowerCase() },
                    { employeeId: email.trim() }
                ]
            },
            include: { profile: true }
        });

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials. User not found.' });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { userId: user.id, employeeId: user.employeeId, role: user.role },
            JWT_SECRET,
            { expiresIn: '12h' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                employeeId: user.employeeId,
                email: user.email,
                role: user.role,
                firstName: user.profile?.firstName,
                lastName: user.profile?.lastName,
                jobTitle: user.profile?.jobTitle,
                department: user.profile?.department,
            }
        });
    } catch (err) {
        console.error('Signin error:', err);
        res.status(500).json({ error: err.message });
    }
});

router.get('/me', authenticateToken, async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.user.userId },
            include: { profile: true }
        });

        if (!user) return res.status(404).json({ error: 'User not found' });

        res.json({
            id: user.id,
            employeeId: user.employeeId,
            email: user.email,
            role: user.role,
            firstName: user.profile?.firstName,
            lastName: user.profile?.lastName,
            jobTitle: user.profile?.jobTitle,
            department: user.profile?.department,
            phone: user.profile?.phone,
            address: user.profile?.address,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

export default router;