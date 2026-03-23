# Project Architecture

## Overview
This project is a prototype structured AI workflow system with a three-layer architecture:

1. Frontend UI (React)
2. Node.js Workflow Engine (router + executor + UI planner + A2UI protocol)
3. Python AI Agent Service (ReAct + tools)

### Data Flow

User Message -> Frontend -> Node /chat -> Workflow Router -> (Password flow or Agent flow)
-> Agent Client -> Python Agent -> Tools -> Agent output -> UI Planner -> A2UI output -> Frontend renderer

---

## Component Roles

### Frontend 
- `frontend/src/components/ChatPage.tsx`: collects user message and POST to Node backend.
- `frontend/src/components/AIResponseRenderer.tsx`: receives structured UI blocks and renders with UI block components.
- Block components: `TextBlock`, `TableBlock`, `CardListBlock`, `FormBlock`.
- `frontend/src/types/index.ts`: typed UI block definitions.

### Node Backend Workflow Engine
- Entrypoint: `backend/server.js` exposes `/chat`.
- Router: `backend/workflow/router.js` decides intent:
  - if message includes "change password" -> direct password response.
  - else -> send to Python agent.
- Executor: `backend/workflow/executor.js` handles end-to-end logic:
  - `handlePasswordPolicy(message)` returns TEXT UI block.
  - `handleAgent(message)` calls `agentClient.runAgent(message)` and returns planner output.
- Agent Client: `backend/services/agentClient.js` calls Python agent endpoint `http://localhost:8000/agent/run`.
- UI Planner: `backend/ui_planner/planner.js` maps output types:
  - `comparison` -> TEXT + TABLE
  - `documents` -> CARD_LIST
  - fallback -> TEXT
- A2UI Builder: `backend/protocol/a2uiBuilder.js` creates final response object with `version`, `requestId`, `timestamp`, `ui`, `meta`.

### Python Agent Service
- API server: `agent-python/main.py` (FastAPI), endpoint `POST /agent/run`.
- ReAct agent: `agent-python/agent/react_agent.py`:
  - `call_llm(prompt)` calls Ollama API.
  - `format_tools()` reads tool schema.
  - `run_agent(question)` performs reasoning (+ deterministic quick-handles for test scenarios) and tool execution.
  - Returns structured result: `resultType`, `text`, `data`.
- Tool schema: `agent-python/tools/tool_schema.py` defines available tools.
- Tool registry: `agent-python/tools/registry.py` maps name to function.
- Executor: `agent-python/tools/executor.py` executes tools.
- Tool implementations:
  - `agent-python/tools/camera_api.py` returns mocked comparison data.
  - `agent-python/tools/rag_search.py` returns mocked documents.

---

## Supported End-to-End Scenarios

1. `change password` -> Node password path -> TEXT response.
2. `compare camera A and B` -> Node agent path -> Python tool compare -> UI TABLE response.
3. `search password policy` -> Node agent path -> Python RAG tool -> CARD_LIST response.

---

## Important Design Constraints

- Agent returns structured JSON only (no HTML).
- Agent stateless and includes limited reasoning tool usage.
- Node workflow separates UI planning from agent logic.
- Modular architecture allows future extension of tools and planners.
