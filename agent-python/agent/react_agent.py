
import requests
import json
from tools.executor import execute_tool
from tools.tool_schema import TOOLS_SCHEMA

OLLAMA_URL = "http://localhost:11434/api/generate"


# ------------------- LLM CALL -------------------
def call_llm(prompt):
    try:
        resp = requests.post(
            OLLAMA_URL,
            json={
                "model": "llama3",
                "prompt": prompt,
                "stream": False  
            },
            timeout=60           
        )

        resp.raise_for_status()
        data = resp.json()

        return data.get("response", "")

    except Exception as e:
        return f"LLM Error: {str(e)}"


# ------------------- TOOL FORMAT -------------------
def format_tools():
    return "\n".join([
        f"{tool['name']}: {tool['description']}"
        for tool in TOOLS_SCHEMA
    ])


# ------------------- AGENT -------------------
def run_agent(question):
    try:
        q = (question or '').lower()

        # -------- Deterministic flows --------
        if 'compare' in q and 'and' in q:
            parts = q.replace('compare', '').replace('camera', '').split('and')
            modelA = parts[0].strip().title() if len(parts) > 0 else 'Camera A'
            modelB = parts[1].strip().title() if len(parts) > 1 else 'Camera B'

            observation = execute_tool('get_camera_specs', {
                'modelA': modelA,
                'modelB': modelB
            })

            return {
                'resultType': 'comparison',
                'text': f'Compared {modelA} vs {modelB}',
                'data': {
                    'columns': [
                        {'key': 'feature', 'label': 'Feature'},
                        {'key': 'cameraA', 'label': modelA},
                        {'key': 'cameraB', 'label': modelB}
                    ],
                    'rows': [
                        {'feature': f, 'cameraA': a, 'cameraB': b}
                        for f, a, b in zip(
                            observation['feature'],
                            observation['cameraA'],
                            observation['cameraB']
                        )
                    ]
                }
            }

        if 'search' in q or 'document' in q:
            observation = execute_tool('search_documents', {'query': question})

            return {
                'resultType': 'documents',
                'text': f'Found {len(observation)} documents.',
                'data': {
                    'items': [
                        {
                            'title': doc.get('title', ''),
                            'description': doc.get('content', '')
                        }
                        for doc in observation
                    ]
                }
            }

        # -------- LLM Agent --------
        tools_text = format_tools()

        prompt = f"""
You are a strict AI agent.

You MUST follow EXACTLY one of these formats:

1. Final Answer:
Final Answer: <your answer>

2. Tool usage:
Action: <tool_name>
Action Input: <valid JSON>

Rules:
- Do NOT write explanations
- Do NOT write "Action: None"
- Do NOT add extra text
- Always return ONLY one block

Available tools:
{tools_text}

Question: {question}
"""

        context = prompt
        max_steps = 2

        for step in range(max_steps):
            llm_output = call_llm(context)

            print("LLM OUTPUT:", llm_output)

            if not llm_output or "LLM Error" in llm_output:
                return {
                    "resultType": "text",
                    "text": llm_output or "LLM returned empty response",
                    "data": {}
                }

            # -------- Final Answer --------
            if "Final Answer:" in llm_output:
                final_text = llm_output.split("Final Answer:")[-1].strip()

                return {
                    "resultType": "text",
                    "text": final_text,
                    "data": {}
                }

            # -------- Handle Action None --------
            if "Action: None" in llm_output:
                return {
                    "resultType": "text",
                    "text": llm_output,
                    "data": {}
                }

            # -------- Parse Action --------
            action = None
            action_input = None

            for line in llm_output.splitlines():
                if line.strip().startswith("Action:"):
                    action = line.split("Action:", 1)[1].strip()

                if line.strip().startswith("Action Input:"):
                    input_text = line.split("Action Input:", 1)[1].strip()

                    try:
                        action_input = json.loads(input_text)
                    except Exception:
                        action_input = None

            # -------- Execute Tool --------
            if action and action_input is not None:
                try:
                    observation = execute_tool(action, action_input)
                except Exception as e:
                    return {
                        "resultType": "text",
                        "text": f"Tool execution failed: {str(e)}",
                        "data": {}
                    }

                if action == "get_camera_specs":
                    return {
                        "resultType": "comparison",
                        "text": f"Compared {action_input.get('modelA')} vs {action_input.get('modelB')}",
                        "data": {
                            "columns": [
                                {"key": "feature", "label": "Feature"},
                                {"key": "cameraA", "label": action_input.get("modelA", "A")},
                                {"key": "cameraB", "label": action_input.get("modelB", "B")}
                            ],
                            "rows": [
                                {"feature": f, "cameraA": a, "cameraB": b}
                                for f, a, b in zip(
                                    observation["feature"],
                                    observation["cameraA"],
                                    observation["cameraB"]
                                )
                            ]
                        }
                    }

                if action == "search_documents":
                    cards = [
                        {
                            "title": d.get("title", ""),
                            "description": d.get("content", "")
                        }
                        for d in observation
                    ]

                    return {
                        "resultType": "documents",
                        "text": f"Found {len(cards)} documents.",
                        "data": {"items": cards}
                    }

                # Continue reasoning
                context += f"\n{llm_output}\nObservation: {json.dumps(observation)}\nThought:"
                continue

            # -------- Fallback (NO MORE PARSE FAIL ERROR) --------
            return {
                "resultType": "text",
                "text": llm_output,
                "data": {}
            }

        return {
            "resultType": "text",
            "text": "Reached max reasoning steps without final answer.",
            "data": {}
        }

    except Exception as e:
        return {
            "resultType": "text",
            "text": f"Agent crashed: {str(e)}",
            "data": {}
        }