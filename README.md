# Odoo-NMIT-Hackathon-Virtual-2026
Repository for storing all files and codes regarding the problem statement
Dayflow - HR Management System

A modern, role-based Human Resource Management System built for the Odoo × NMIT Hackathon 2026 Virtual Round. Dayflow simplifies everyday HR operations by providing employees and HR administrators with dedicated dashboards for attendance, leave management, employee profiles, and payroll.

Features
Employee Portal
Employees can:
- Sign up and sign in
- View their personal and professional profile
- Manage permitted profile information
- Check in and check out
- View attendance records
- Apply for leave
- Track leave requests and approval status
- View leave history
- View payroll information
- Access salary details in read-only mode

 Admin / HR Portal
HR administrators can:
- View HR dashboard
- Manage employees
- View and edit employee information
- Monitor attendance records
- Review leave requests
- Approve or reject leave applications
- Add comments to leave decisions
- Manage employee salary structures
- View payroll information
- Monitor workforce information

AI Integration
Dayflow includes an AI microservice designed to assist HR operations.
Current AI capabilities include:
- Leave request triage
- Leave urgency classification
- AI recommendation
- Confidence scoring
- Risk-factor identification
- Suggested HR comments
- Burnout analysis
AI functionality is designed to assist HR decision-making while keeping the core HR workflow functional independently.

# requirements.txt
npm install
npx prisma generate
npx prisma db push
node src/app.js

python -m uvicorn ai_service.api:app --reload --port 8000
npm run dev
http://localhost:5173

SIGN UP
   ↓
SIGN IN
   ↓
JWT TOKEN
   ↓
EMPLOYEE DASHBOARD
   ↓
CHECK IN / CHECK OUT
   ↓
DATABASE
   ↓
APPLY LEAVE
   ↓
NODE BACKEND
   ↓
PYTHON AI
   ↓
GEMINI
   ↓
AI ANALYSIS
   ↓
LEAVE REQUEST + AI DATA
   ↓
HR DASHBOARD
   ↓
APPROVE / REJECT
