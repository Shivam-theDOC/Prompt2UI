import { useState } from "react";
import { sendMessage } from "../services/chatService";
import { StructuredUIResponse } from "../types";

export const useChat = () => {
  const [response, setResponse] = useState<StructuredUIResponse>();

  const send = async (message: string) => {
    const data: StructuredUIResponse = await sendMessage(message);
    setResponse(data);
  };
  return { response, send };
};
