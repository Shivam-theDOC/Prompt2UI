import { StructuredUIResponse } from "../types";
import getUserId from "../utils/userId";

const sendMessage = async (input: string) => {
  const userId = getUserId();
  const response = await fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ userId, message: input }),
  });
  const data: StructuredUIResponse = await response.json();

  console.log("Received response from server:", data);

  return data;
};

export { sendMessage };
