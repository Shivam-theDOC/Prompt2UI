from tools.camera_api import get_camera_specs
from tools.rag_search import search_documents

TOOLS = {
    "get_camera_specs": get_camera_specs,
    "search_documents": search_documents
}

def get_tool(name):
    return TOOLS.get(name)