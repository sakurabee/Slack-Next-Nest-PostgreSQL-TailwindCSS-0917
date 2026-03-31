import { MessageContext } from "@/providers/messageProvider";
import { useContext } from "react";

export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error("useMessage must be used inside MessageProvider");
  }
  return context;
};
