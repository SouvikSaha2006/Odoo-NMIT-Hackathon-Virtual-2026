# HRMS AI Microservice Documentation

## Live Demo Test Profiles

1. **Shriya M (`EMP-101`)**
   - **Role**: Frontend Engineer
   - **Scenario**: Medical Emergency Leave Request
   - **Expected AI Output**: High urgency, Auto-Approve, Low risk.

2. **Rohit Roy (`EMP-102`)**
   - **Role**: Backend Tech Lead
   - **Scenario**: Sustained Overtime & Burnout Detection
   - **Expected AI Output**: High Burnout Risk score (>0.80), overtime anomaly warnings, wellness intervention recommendation.

3. **Souvik Saha (`ADM-001`)**
   - **Role**: Head of Human Resources
   - **Scenario**: HR Admin portal reviewer.

---

### Sample Triage API Request
```json
POST /api/ai/triage
{
  "employee_id": "EMP-101",
  "employee_name": "Shriya M",
  "leave_type": "SICK",
  "start_date": "2026-08-25",
  "end_date": "2026-08-26",
  "remarks": "High fever and severe throat infection. Doctor advised 2 days bed rest."
}