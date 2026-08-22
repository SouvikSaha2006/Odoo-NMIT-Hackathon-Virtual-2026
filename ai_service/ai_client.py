import os
import json
from pathlib import Path
from typing import Dict, Any
from dotenv import load_dotenv
from google import genai
from google.genai import types
from ai_service.prompts.prompts import (
    DAYFLOW_SYSTEM_PROMPT,
    FEW_SHOT_EXAMPLES,
    LeaveTriageDecision,
)

env_path = Path(__file__).resolve().parent.parent / ".env"
load_dotenv(dotenv_path=env_path)

api_key = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=api_key)

def triage_leave_request(leave_payload: Dict[str, Any]) -> LeaveTriageDecision | None:
    """
    Evaluates employee leave application and returns structured HR triage decision.
    """
    full_prompt = (
        f"{DAYFLOW_SYSTEM_PROMPT}\n\n"
        f"Few-Shot Reference Examples:\n{json.dumps(FEW_SHOT_EXAMPLES, indent=2)}\n\n"
        f"Analyze this new request:\n{json.dumps(leave_payload)}"
    )

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=full_prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=LeaveTriageDecision,
                temperature=0.1,
            ),
        )
        return response.parsed
    except Exception as err:
        print(f"[AI Service Failure]: {err}")
        return None