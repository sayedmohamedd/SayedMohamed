import { NextRequest, NextResponse } from "next/server";
import {
  generatePortfolioReply,
  LlmConfigError,
  LlmUpstreamError,
} from "@/lib/ai/groq-client";
import type { ChatMessage } from "@/lib/ai/types";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 12;
const MAX_REQUEST_MESSAGES = 30;

function validateAndSanitizeMessages(
  rawMessages: unknown,
): { ok: true; messages: ChatMessage[] } | { ok: false; error: string } {
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { ok: false, error: "Messages array is required and cannot be empty." };
  }

  if (rawMessages.length > MAX_REQUEST_MESSAGES) {
    return {
      ok: false,
      error: `Too many messages in request. Maximum allowed is ${MAX_REQUEST_MESSAGES}.`,
    };
  }

  const sanitized: ChatMessage[] = [];

  for (const item of rawMessages) {
    if (!item || typeof item !== "object") {
      return { ok: false, error: "Each message must be an object." };
    }

    const { role, content } = item as { role?: unknown; content?: unknown };

    // Never accept client-supplied system/developer roles.
    if (role !== "user" && role !== "assistant") {
      return {
        ok: false,
        error: "Invalid message role. Only 'user' and 'assistant' are allowed.",
      };
    }

    if (typeof content !== "string") {
      return { ok: false, error: "Message content must be a string." };
    }

    const trimmed = content.trim();
    if (!trimmed) {
      return { ok: false, error: "Message content cannot be empty." };
    }

    if (trimmed.length > MAX_MESSAGE_LENGTH) {
      return {
        ok: false,
        error: `Message exceeds the ${MAX_MESSAGE_LENGTH}-character limit.`,
      };
    }

    sanitized.push({ role, content: trimmed });
  }

  const lastMessage = sanitized[sanitized.length - 1];
  if (lastMessage.role !== "user") {
    return { ok: false, error: "The last message must be from the user." };
  }

  // Keep only the most recent window of conversation history.
  const boundedHistory = sanitized.slice(-MAX_HISTORY_MESSAGES);

  return { ok: true, messages: boundedHistory };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Request body must be a JSON object." },
      { status: 400 },
    );
  }

  const { messages } = body as { messages?: unknown };
  const validation = validateAndSanitizeMessages(messages);

  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const reply = await generatePortfolioReply(validation.messages);
    return NextResponse.json({ reply }, { status: 200 });
  } catch (error) {
    if (error instanceof LlmConfigError) {
      console.error("Chat API configuration error:", error.message);
      return NextResponse.json(
        { error: "AI assistant is currently unavailable." },
        { status: 503 },
      );
    }

    if (error instanceof LlmUpstreamError) {
      console.error("Chat API upstream error:", error.message);
      const clientStatus = error.status === 429 ? 429 : 502;
      return NextResponse.json(
        {
          error:
            error.status === 429
              ? error.message
              : "Unable to get a response right now. Please try again.",
        },
        { status: clientStatus },
      );
    }

    console.error("Unexpected error in /api/chat:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 },
    );
  }
}
