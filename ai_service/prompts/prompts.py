from typing import List, Literal
from pydantic import BaseModel, Field

# ==========================================
# 1. Leave Triage Schemas & Prompts
# ==========================================

class LeaveTriageDecision(BaseModel):
    summary: str = Field(description="1-sentence objective overview of the leave request.")
    category: Literal["Medical", "Emergency", "Casual/Vacation", "Administrative", "Suspicious"] = Field(
        description="Categorization of the leave request."
    )
    urgency: Literal["High", "Medium", "Low"] = Field(
        description="Urgency level based on time sensitivity and medical/personal criticalness."
    )
    recommended_action: Literal["Auto-Approve", "Review-Manually", "Reject"] = Field(
        description="Decision recommendation for the HR manager."
    )
    confidence_score: float = Field(
        description="Confidence score between 0.0 and 1.0 regarding the recommendation."
    )
    risk_factors: List[str] = Field(
        default_factory=list,
        description="List of detected anomalies (e.g., vague reasons, pattern abuse, short notice)."
    )
    suggested_hr_comment: str = Field(
        description="Pre-drafted note for HR to include in the approval or clarification response."
    )

SYSTEM_PROMPT = """You are an expert HR Operations and Leave Triage AI for an enterprise HRMS platform.
Your task is to analyze employee leave requests and produce structured evaluation decisions for HR administrators.

Evaluation Guidelines:
1. Medical/Health: Prioritize quickly. If clear doctor note or severe symptoms mentioned, mark High urgency and recommend Auto-Approve or Review-Manually with polite comments.
2. Emergency: Family emergencies or bereavement should be handled with High urgency and Auto-Approve/Review-Manually.
3. Casual/Vacation: Planned personal time off. Check if reason is reasonable.
4. Suspicious/Anomalies: Flag vague single-word reasons (e.g. 'work', 'outing'), extreme short notice without emergency context, or repetitive Monday/Friday patterns as 'Suspicious' with 'Review-Manually'.

Always return responses adhering to the required JSON schema."""

FEW_SHOT_EXAMPLES = [
    {
        "input": {
            "employee_id": "EMP-101",
            "leave_type": "Sick",
            "start_date": "2026-08-25",
            "end_date": "2026-08-26",
            "remarks": "High fever and severe throat infection. Doctor advised 2 days bed rest."
        },
        "output": {
            "summary": "Employee requesting 2-day sick leave due to fever and throat infection with medical advice.",
            "category": "Medical",
            "urgency": "High",
            "recommended_action": "Auto-Approve",
            "confidence_score": 0.98,
            "risk_factors": [],
            "suggested_hr_comment": "Approved. Get well soon! Please attach a medical note upon return if required."
        }
    },
    {
        "input": {
            "employee_id": "EMP-204",
            "leave_type": "Paid",
            "start_date": "2026-08-28",
            "end_date": "2026-08-28",
            "remarks": "personal work"
        },
        "output": {
            "summary": "Employee requesting 1-day leave citing generic personal work on a Friday.",
            "category": "Suspicious",
            "urgency": "Low",
            "recommended_action": "Review-Manually",
            "confidence_score": 0.92,
            "risk_factors": ["Vague reason provided ('personal work')", "Friday weekend extension"],
            "suggested_hr_comment": "Please provide a brief clarification regarding the nature of your request."
        }
    }
]


# ==========================================
# 2. Attendance & Burnout Analyzer Schemas & Prompts
# ==========================================

class AttendanceAnomaly(BaseModel):
    date: str = Field(description="Date of the detected anomaly (YYYY-MM-DD).")
    issue_type: Literal["Excessive Overtime", "Chronic Late Arrival", "Early Exit", "Missing Clock-Out", "Irregular Hours"] = Field(
        description="Type of attendance anomaly detected."
    )
    detail: str = Field(description="Brief explanation of the specific issue on that date.")

class AttendanceBurnoutAnalysis(BaseModel):
    employee_id: str = Field(description="ID of the evaluated employee.")
    burnout_risk_level: Literal["High", "Medium", "Low"] = Field(
        description="Assessed risk of employee fatigue or burnout."
    )
    burnout_score: float = Field(
        description="Numeric risk score between 0.0 (healthy) and 1.0 (extreme burnout risk)."
    )
    average_daily_hours: float = Field(
        description="Calculated average daily working hours."
    )
    total_overtime_hours: float = Field(
        description="Total overtime accumulated beyond standard working hours."
    )
    anomalies: List[AttendanceAnomaly] = Field(
        default_factory=list,
        description="List of specific attendance anomalies detected in the period."
    )
    hr_recommendation: str = Field(
        description="Actionable advice for the HR manager or team lead to support this employee."
    )

ATTENDANCE_SYSTEM_PROMPT = """You are an expert HR Operations and Workforce Wellness AI for an enterprise HRMS.
Your task is to analyze employee attendance logs (timestamps of check-in, check-out, and total hours) and generate a structured Burnout & Anomaly Risk report.

Evaluation Rules:
1. Standard workday is 8.0 hours. Anything above 9.5 hours per day accumulates overtime.
2. High Burnout Risk: Total overtime > 15 hrs in a pay period, or consecutive days working > 10 hours.
3. Medium Burnout Risk: Frequent late stays with irregular check-in times.
4. Low Burnout Risk: Consistent 8-hour workdays with proper rest intervals.
5. Always output strictly valid JSON matching the AttendanceBurnoutAnalysis schema."""