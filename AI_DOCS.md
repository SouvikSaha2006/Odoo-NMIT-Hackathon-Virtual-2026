# Dayflow HRMS - AI Decision & Triage Engine

## 1. Feature Purpose
Provides real-time decision support and automated risk evaluation for Admin/HR officers reviewing employee leave applications.

## 2. Architecture & Tech Stack
- **Engine:** Google Gemini (`gemini-2.5-flash`)
- **Schema Validation:** Pydantic (`BaseModel`)
- **Technique:** Few-Shot In-Context Prompt Engineering with deterministic output (`temperature: 0.1`)

## 3. Schema Contract

### Input Payload
```json
{
  "employee_id": "EMP-041",
  "leave_type": "Sick | Paid | Unpaid",
  "start_date": "YYYY-MM-DD",
  "end_date": "YYYY-MM-DD",
  "remarks": "String description"
}