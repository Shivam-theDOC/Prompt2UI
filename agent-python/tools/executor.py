from tools.registry import get_tool;

def execute_tool(tool_name, params):
    tool=get_tool(tool_name)
    if not tool:
        raise Exception(f"Tool '{tool_name}' not found.")
    return tool(**params)