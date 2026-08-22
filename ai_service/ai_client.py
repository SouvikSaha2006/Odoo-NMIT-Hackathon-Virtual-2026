import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types

from ai_service.prompts.prompts import (
    LeaveTriageDecision,
    AttendanceBurnoutAnalysis,
    AttendanceAnomaly,
    SYSTEM_PROMPT,
    ATTENDANCE_SYSTEM_PROMPT,
    FEW_SHOT_EXAMPLES,
)

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key) if (api_key and api_key.strip()) else None


def _heuristic_leave_triage(request_data: dict) -> LeaveTriageDecision:
    """Intelligent heuristic fallback for leave triage when API key is unavailable."""
    remarks = (request_data.get("remarks") or request_data.get("reason") or "").lower()
    leave_type = (request_data.get("leave_type") or request_data.get("type") or "").upper()
    start_date = request_data.get("start_date") or request_data.get("startDate") or ""
    end_date = request_data.get("end_date") or request_data.get("endDate") or ""

    # Check medical patterns
    medical_keywords = ["fever", "doctor", "hospital", "throat", "infection", "sick", "surgery", "rest", "medical", "pain", "flu", "cough"]
    is_medical = leave_type == "SICK" or any(kw in remarks for kw in medical_keywords)

    # Check emergency patterns
    emergency_keywords = ["emergency", "accident", "bereavement", "funeral", "urgent", "hospitalized", "critical"]
    is_emergency = any(kw in remarks for kw in emergency_keywords)

    # Check vague/suspicious patterns
    is_vague = len(remarks.strip()) < 15 or remarks in ["personal", "personal work", "work", "outing", "travel", "urgent work", "leave"]

    if is_medical:
        return LeaveTriageDecision(
            summary=f"Employee requesting sick leave for medical recovery ({start_date} to {end_date}).",
            category="Medical",
            urgency="High",
            recommended_action="Auto-Approve",
            confidence_score=0.96,
            risk_factors=[],
            suggested_hr_comment="Auto-approved by AI. Verified health reason. Wishing you a speedy recovery!"
        )
    elif is_emergency:
        return LeaveTriageDecision(
            summary=f"Employee submitted an urgent emergency leave notice ({start_date} to {end_date}).",
            category="Emergency",
            urgency="High",
            recommended_action="Auto-Approve",
            confidence_score=0.94,
            risk_factors=[],
            suggested_hr_comment="Emergency leave recorded and auto-approved. Please take care."
        )
    elif is_vague:
        return LeaveTriageDecision(
            summary=f"Employee requested leave with minimal context: '{remarks}'.",
            category="Suspicious",
            urgency="Low",
            recommended_action="Review-Manually",
            confidence_score=0.88,
            risk_factors=["Vague or minimal reason provided", "Requires manager clarification"],
            suggested_hr_comment="Please clarify the specific nature of your leave request with your manager."
        )
    else:
        return LeaveTriageDecision(
            summary=f"Employee requested {leave_type.lower()} leave for: {remarks[:60]}.",
            category="Casual/Vacation",
            urgency="Medium",
            recommended_action="Review-Manually",
            confidence_score=0.91,
            risk_factors=["Verify active sprint commitments and team coverage"],
            suggested_hr_comment="Please ensure handover of active project deliverables before proceeding on leave."
        )


def _heuristic_burnout_analysis(employee_id: str, attendance_logs: list[dict]) -> AttendanceBurnoutAnalysis:
    """Intelligent heuristic fallback for attendance burnout analysis."""
    total_hours = 0.0
    overtime_hours = 0.0
    anomalies: list[AttendanceAnomaly] = []
    consecutive_long_days = 0

    for log in attendance_logs:
        hrs = float(log.get("hours_worked", 0.0) or log.get("totalHours", 0.0))
        date_str = str(log.get("date", "Unknown"))
        total_hours += hrs
        
        if hrs > 8.5:
            ot = round(hrs - 8.0, 2)
            overtime_hours += ot
            if hrs >= 10.0:
                consecutive_long_days += 1
                anomalies.append(
                    AttendanceAnomaly(
                        date=date_str,
                        issue_type="Excessive Overtime",
                        detail=f"Worked {hrs} hours ({ot} hours beyond standard 8h shift)."
                    )
                )
            else:
                consecutive_long_days = 0
        else:
            consecutive_long_days = 0

    count = len(attendance_logs) if attendance_logs else 1
    avg_hours = round(total_hours / count, 2)
    overtime_hours = round(overtime_hours, 2)

    if avg_hours >= 10.0 or overtime_hours >= 15.0 or len(anomalies) >= 3:
        risk_level = "High"
        score = min(0.96, round(0.75 + (avg_hours - 8.0) * 0.04 + len(anomalies) * 0.02, 2))
        hr_rec = (
            "CRITICAL BURNOUT RISK: Sustained extreme overtime detected. "
            "Mandate a 2-day paid rest period, reassign sprint critical path tickets, "
            "and schedule a wellness check-in session immediately."
        )
    elif avg_hours >= 8.8 or overtime_hours >= 6.0:
        risk_level = "Medium"
        score = round(0.50 + (avg_hours - 8.0) * 0.05, 2)
        hr_rec = (
            "MODERATE WORKLOAD FATIGUE: Notable overtime accumulated. "
            "Recommend team lead rebalances task distribution and avoids late evening meetings."
        )
    else:
        risk_level = "Low"
        score = max(0.08, round(0.15 + (avg_hours - 8.0) * 0.02, 2))
        hr_rec = "HEALTHY WORKLOAD: Daily working hours within optimal bounds. No intervention required."

    return AttendanceBurnoutAnalysis(
        employee_id=employee_id,
        burnout_risk_level=risk_level,
        burnout_score=score,
        average_daily_hours=avg_hours,
        total_overtime_hours=overtime_hours,
        anomalies=anomalies,
        hr_recommendation=hr_rec,
    )


def triage_leave_request(request_data: dict) -> LeaveTriageDecision | None:
    if not client:
        return _heuristic_leave_triage(request_data)

    few_shot_prompt_parts = [
        f"Input: {json.dumps(ex['input'])}\nOutput: {json.dumps(ex['output'])}"
        for ex in FEW_SHOT_EXAMPLES
    ]
    examples_context = "\n\n---\n\n".join(few_shot_prompt_parts)

    user_content = f"""Here are reference examples of how to triage leave requests:

{examples_context}

---
Now evaluate the following leave request according to the same standards:
{json.dumps(request_data)}"""

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=user_content,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                response_mime_type="application/json",
                response_schema=LeaveTriageDecision,
                temperature=0.1,
            ),
        )
        return LeaveTriageDecision.model_validate_json(response.text)
    except Exception as e:
        print(f"Gemini API error during leave triage: {e}. Falling back to heuristic rule engine.")
        return _heuristic_leave_triage(request_data)


def analyze_attendance_burnout(employee_id: str, attendance_logs: list[dict]) -> AttendanceBurnoutAnalysis | None:
    if not client:
        return _heuristic_burnout_analysis(employee_id, attendance_logs)

    user_content = f"""Analyze the following attendance records for Employee {employee_id}:
{json.dumps(attendance_logs, indent=2)}"""

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=user_content,
            config=types.GenerateContentConfig(
                system_instruction=ATTENDANCE_SYSTEM_PROMPT,
                response_mime_type="application/json",
                response_schema=AttendanceBurnoutAnalysis,
                temperature=0.1,
            ),
        )
        return AttendanceBurnoutAnalysis.model_validate_json(response.text)
    except Exception as e:
        print(f"Gemini API error during burnout analysis: {e}. Falling back to heuristic rule engine.")
        return _heuristic_burnout_analysis(employee_id, attendance_logs)