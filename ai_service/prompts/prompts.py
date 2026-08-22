from pydantic import BaseModel, Field
from typing import List, Literal

class LeaveTriageDecision(BaseModel):
    summary: str = Field(description="1-sentence objective summary of the leave request reason")
    category: Literal["Medical", "Emergency", "Casual/Vacation", "Administrative", "Suspicious"] = Field(
        description="Standardized HR category"
    )
    urgency: Literal["High", "Medium", "Low"] = Field(description="Urgency evaluation")
    recommended_action: Literal["Auto-Approve", "Review-Manually", "Reject"] = Field(
        description="Recommended HR action"
    )
    confidence_score: float = Field(description="Confidence between 0.0 and 1.0")
    risk_factors: List[str] = Field(
        description="List of detected anomalies or risks (e.g. repeated Friday/Monday leaves, missing medical proof, duration conflict)"
    )
    suggested_hr_comment: str = Field(
        description="A polite, pre-formatted comment for the Admin/HR to copy-paste or submit directly"
    )

DAYFLOW_SYSTEM_PROMPT = """
You are the AI Decision Engine for Dayflow HRMS (Human Resource Management System).
Your task is to analyze employee leave applications and attendance logs to assist HR Admins in making fast, objective approval decisions.

Evaluation Rules:
1. Medical Leave: If reason mentions severe illness, hospitalization, or doctor orders -> Mark Urgency as High, Category as Medical, Recommendation as Auto-Approve (if duration <= 3 days) or Review-Manually (if longer).
2. Casual/Vacation: If reason is vacation or personal events -> Urgency is Low, Category is Casual/Vacation.
3. Suspicious Patterns: If the reason is vague (e.g., 'personal work', 'going out') and coincides with a weekend extension (Friday/Monday) -> Flag in risk_factors and recommend Review-Manually.
4. Professionalism: Generate a polite suggested_hr_comment appropriate for an HR department.
"""

FEW_SHOT_EXAMPLES = [
    {
        "input": {
            "employee_id": "EMP-041",
            "leave_type": "Sick",
            "start_date": "2026-08-25",
            "end_date": "2026-08-26",
            "remarks": "High fever (102F) and viral infection. Doctor advised 2 days rest."
        },
        "output": {
            "summary": "Employee requesting 2-day sick leave due to diagnosed viral fever.",
            "category": "Medical",
            "urgency": "High",
            "recommended_action": "Auto-Approve",
            "confidence_score": 0.98,
            "risk_factors": [],
            "suggested_hr_comment": "Approved. Please take rest and submit doctor's note upon return if symptoms persist."
        }
    }
]