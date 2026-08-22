from typing import List
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

from ai_service.ai_client import triage_leave_request, analyze_attendance_burnout
from ai_service.prompts.prompts import LeaveTriageDecision, AttendanceBurnoutAnalysis

app = FastAPI(title="HRMS AI Engine", version="1.0.0")


class LeaveRequestInput(BaseModel):
    employee_id: str
    leave_type: str
    start_date: str
    end_date: str
    remarks: str


class AttendanceRecord(BaseModel):
    date: str
    check_in: str = "09:00"
    check_out: str = "18:00"
    hours_worked: float


class AttendanceBatchInput(BaseModel):
    employee_id: str
    records: List[AttendanceRecord]


@app.get("/")
def health_check():
    return {"status": "healthy", "service": "HRMS AI Engine"}


@app.post("/api/ai/triage", response_model=LeaveTriageDecision)
def triage_endpoint(payload: LeaveRequestInput):
    decision = triage_leave_request(payload.model_dump())
    if not decision:
        raise HTTPException(status_code=500, detail="Failed to process leave triage via Gemini.")
    return decision


@app.post("/api/ai/burnout-analysis", response_model=AttendanceBurnoutAnalysis)
def burnout_endpoint(payload: AttendanceBatchInput):
    records_dict = [r.model_dump() for r in payload.records]
    analysis = analyze_attendance_burnout(payload.employee_id, records_dict)
    if not analysis:
        raise HTTPException(status_code=500, detail="Failed to analyze attendance logs via Gemini.")
    return analysis