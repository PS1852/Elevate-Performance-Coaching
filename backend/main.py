from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="Elevate Performance API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LeadCapture(BaseModel):
    name: str
    email: str
    phone: str
    goals: str

# In-memory database for demo purposes
leads_db = []

@app.post("/api/contact")
async def capture_lead(lead: LeadCapture):
    leads_db.append(lead.model_dump())
    print(f"New lead captured: {lead.name} - {lead.email}")
    return {"status": "success", "message": "Lead captured successfully!"}

@app.get("/api/leads")
async def get_leads():
    return leads_db

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
