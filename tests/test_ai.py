from ai_service.ai_client import analyze_attendance_burnout

def test_burnout_risk_detection():
    sample_logs = [
        {"date": "2026-08-17", "check_in": "09:00", "check_out": "21:30", "hours_worked": 12.5},
        {"date": "2026-08-18", "check_in": "08:45", "check_out": "20:00", "hours_worked": 11.25},
        {"date": "2026-08-19", "check_in": "09:15", "check_out": "22:00", "hours_worked": 12.75},
        {"date": "2026-08-20", "check_in": "09:00", "check_out": "20:30", "hours_worked": 11.5},
        {"date": "2026-08-21", "check_in": "09:00", "check_out": "18:00", "hours_worked": 9.0},
    ]
    result = analyze_attendance_burnout("EMP-101", sample_logs)
    assert result is not None
    assert result.burnout_risk_level in ["High", "Medium"]
    print("\n--- Burnout Analysis Result ---")
    print(result.model_dump_json(indent=2))