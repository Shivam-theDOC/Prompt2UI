from fastapi import FastAPI
from pydantic import BaseModel
from agent.react_agent import run_agent

app = FastAPI()

class AgentRequest(BaseModel):
    message: str

@app.post("/agent/run")
def agent_run(req: AgentRequest):
    result = run_agent(req.message)
    return {
        "success": True,
        "message": req.message,
        "result": result
    }
