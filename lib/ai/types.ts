export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export interface ChatApiSuccessResponse {
  reply: string;
}

export interface ChatApiErrorResponse {
  error: string;
}
