import { StructuredUIResponse } from "../types";

const sendMessage = async (input: string) => {
    const response = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: input }),
    });
    const data: StructuredUIResponse = await response.json();
    return data;
  } 

export { sendMessage };

