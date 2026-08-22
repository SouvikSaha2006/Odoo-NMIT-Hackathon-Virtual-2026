from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from ai_service.ai_client import triage_leave_request
from ai_service.prompts.prompts import LeaveTriageDecision

app = FastAPI(title="  HRMS AI Engine", version="1.0.0")

class LeaveRequestInput(BaseModel):
    employee_id: str
    leave_type: str
    start_date: str
    end_date: str
    remarks: str

@app.get("/")
def health_check():
    return {"status": "healthy", "service": "  AI Triage API"}

@app.post("/api/ai/triage", response_model=LeaveTriageDecision)
def triage_endpoint(payload: LeaveRequestInput):
    decision = triage_leave_request(payload.model_dump())
    if not decision:
        raise HTTPException(status_code=500, detail="Failed to process leave triage via Gemini.")
    return decision