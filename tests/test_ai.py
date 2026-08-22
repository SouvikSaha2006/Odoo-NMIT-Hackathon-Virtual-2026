from ai_service.ai_client import triage_leave_request

def test_sick_leave_triage():
    sample_request = {
        "employee_id": "EMP-041",
        "leave_type": "Sick",
        "start_date": "2026-08-25",
        "end_date": "2026-08-26",
        "remarks": "High fever (102F) and severe body ache. Doctor advised 2 days bed rest."
    }
    result = triage_leave_request(sample_request)
    assert result is not None
    assert result.category == "Medical"
    assert result.urgency in ["High", "Medium", "Low"]
    print("\n--- Sick Leave Test Result ---")
    print(result.model_dump_json(indent=2))

def test_suspicious_leave_triage():
    sample_request = {
        "employee_id": "EMP-109",
        "leave_type": "Paid",
        "start_date": "2026-08-28",
        "end_date": "2026-08-28",
        "remarks": "personal work"
    }
    result = triage_leave_request(sample_request)
    assert result is not None
    assert result.recommended_action in ["Review-Manually", "Reject", "Auto-Approve"]
    print("\n--- Suspicious/Casual Leave Test Result ---")
    print(result.model_dump_json(indent=2))