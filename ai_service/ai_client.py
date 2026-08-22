import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types

from ai_service.prompts.prompts import (
    LeaveTriageDecision,
    AttendanceBurnoutAnalysis,
    SYSTEM_PROMPT,
    ATTENDANCE_SYSTEM_PROMPT,
    FEW_SHOT_EXAMPLES,
)

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key) if api_key else None


def triage_leave_request(request_data: dict) -> LeaveTriageDecision | None:
    if not client:
        raise ValueError("GEMINI_API_KEY environment variable is not set.")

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
        print(f"Error during AI leave triage: {e}")
        return None


def analyze_attendance_burnout(employee_id: str, attendance_logs: list[dict]) -> AttendanceBurnoutAnalysis | None:
    if not client:
        raise ValueError("GEMINI_API_KEY environment variable is not set.")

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
        print(f"Error during AI attendance analysis: {e}")
        return None