const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/db');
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
            department: department || 'General'
          }
        }
      },
      include: { profile: true }
    });

    res.status(201).json({ message: 'User registered successfully', userId: user.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    const user = await prisma.user.findUnique({
      where: { email },
      include: { profile: true }
    });

    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign(
      { userId: user.id, employeeId: user.employeeId, role: user.role },
      JWT_SECRET,
      { expiresIn: '8h' }
    );
    res.json({
      token,
      user: {
        id: user.id,
        employeeId: user.employeeId,
        email: user.email,
        role: user.role,
        firstName: user.profile?.firstName,
        lastName: user.profile?.lastName
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;