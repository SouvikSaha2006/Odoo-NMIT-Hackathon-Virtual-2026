import pytest
from ai_service.ai_client import triage_leave_request, analyze_attendance_burnout

def test_leave_triage_shriya():
    sample_request = {
        "employee_id": "EMP-101",
        "employee_name": "Shriya M",
        "leave_type": "SICK",
        "start_date": "2026-08-25",
        "end_date": "2026-08-26",
        "remarks": "High fever and severe throat infection. Doctor advised 2 days bed rest."
    }
    result = triage_leave_request(sample_request)
    assert result is not None
    assert result.category in ["Medical", "Sick", "Health"]
    assert result.urgency in ["High", "Medium"]
    assert result.confidence_score >= 0.80

def test_burnout_analysis_rohit():
    sample_attendance = [
        {"date": "2026-08-17", "hours_worked": 12.5},
        {"date": "2026-08-18", "hours_worked": 11.5},
        {"date": "2026-08-19", "hours_worked": 13.0},
        {"date": "2026-08-20", "hours_worked": 12.0},
        {"date": "2026-08-21", "hours_worked": 10.5},
    ]
    result = analyze_attendance_burnout("EMP-102", sample_attendance)
    assert result is not None
    assert result.burnout_risk_level in ["High", "Critical"]
    assert result.average_daily_hours > 9.0