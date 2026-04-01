import { sendMessage } from "../services/chatService";
import { StructuredUIResponse } from "../types";

export const useChat = () => {
  const send = async (message: any) => {
    const data: StructuredUIResponse = await sendMessage(message);

    return data;
  };

  return { send };
};
