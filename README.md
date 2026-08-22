# Dayflow HRMS & AI Intelligence Engine

> Enterprise Human Resources Management System with Real-Time Gemini AI Leave Triage & Predictive Workforce Burnout Radar.

---

## 🌟 Live Demo Personas (1-Click Switchers)

The application includes 3 interactive live demo personas pre-configured on the login page:

1. **Shriya M (`EMP-101` / `shriya@dayflow.com` / `password123`)**
   - **Role**: Frontend Engineer
   - **Scenario**: Medical Emergency Leave Request
   - **Expected AI Output**: High urgency, Auto-Approve, 96% confidence, zero risk flags.

2. **Rohit Roy (`EMP-102` / `rohit@dayflow.com` / `password123`)**
   - **Role**: Backend Tech Lead
   - **Scenario**: Sustained Overtime & Burnout Detection (8 consecutive 11-13h workdays)
   - **Expected AI Output**: High Burnout Risk Score (`>0.85`), overtime anomaly warnings, wellness rest mandate.

3. **Souvik Saha (`ADM-001` / `souvik@dayflow.com` / `password123`)**
   - **Role**: Head of Human Resources (HR Admin)
   - **Scenario**: HR Admin Portal, AI Leave Approvals Hub, AI Burnout Radar, Salary Structure Manager.

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
pip install fastapi uvicorn pydantic google-genai python-dotenv pytest
```

### 2. Setup SQLite Database & Seed Data
```bash
npx prisma generate
npx prisma db push
npm run seed
```

### 3. Launch Full-Stack Application
You can run all three services concurrently with a single command:
```bash
npm start
```
Or run individually:
- **Frontend (Vite)**: `npm run dev` (http://localhost:5173)
- **Backend (Express)**: `npm run server` (http://localhost:5000)
- **AI Service (FastAPI)**: `npm run ai` (http://127.0.0.1:8000)

---

## 🧪 Testing

```bash
# Run End-to-End Full-Stack Test Suite
node test-fullstack-e2e.js

# Run Python Gemini AI Tests
npm run test:ai

# Run Backend Integration Tests
npm run test:api
```

---

## 📐 Architecture & Feature Highlights

- **AI Leave Triage**: Powered by Gemini 2.5 Flash with few-shot evaluation for auto-approvals, risk factor detection, and pre-drafted HR notes.
- **Workforce Burnout Radar**: Detects sustained shift overtime and computes risk scores with automated HR wellness interventions.
- **Role-Based Security**: Strict JWT authentication with separate Employee and HR Admin capabilities.
- **Interactive Compensation & Payslip**: Real-time salary structure calculation with printable digital payslips.
