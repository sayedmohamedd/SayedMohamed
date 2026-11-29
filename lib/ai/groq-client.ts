import OpenAI, { APIError } from "openai";
import { buildSystemPrompt } from "./system-prompt";
import type { ChatMessage } from "./types";

const DEFAULT_GROQ_BASE_URL = "https://api.groq.com/openai/v1";
const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";

const MAX_COMPLETION_TOKENS = 450;
const TEMPERATURE = 0.5;

/**
 * Caches models that returned an unsupported-endpoint/model error on the
 * Responses API so subsequent requests use Chat Completions directly.
 */
const responsesUnsupportedModels = new Set<string>();

export class LlmConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LlmConfigError";
  }
}

export class LlmUpstreamError extends Error {
  status: number;

  constructor(message: string, status = 502) {
    super(message);
    this.name = "LlmUpstreamError";
    this.status = status;
  }
}

function getGroqConfig(): {
  apiKey: string;
  baseURL: string;
  model: string;
} {
  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    throw new LlmConfigError("GROQ_API_KEY is not configured on the server.");
  }

  const baseURL = process.env.GROQ_API_URL?.trim() || DEFAULT_GROQ_BASE_URL;
  const model = process.env.GROQ_API_MODEL?.trim() || DEFAULT_GROQ_MODEL;

  return { apiKey, baseURL, model };
}

function isResponsesUnsupportedError(error: unknown): boolean {
  if (!(error instanceof APIError)) {
    return false;
  }

  // Auth / rate-limit / server-down errors should not silently fall back.
  if (error.status === 401 || error.status === 403 || error.status === 429) {
    return false;
  }

  if (
    error.status === 400 ||
    error.status === 404 ||
    error.status === 405 ||
    error.status === 422 ||
    error.status === 501
  ) {
    return true;
  }

  const msg = error.message.toLowerCase();
  return (
    msg.includes("responses") ||
    msg.includes("not supported") ||
    msg.includes("unsupported") ||
    msg.includes("not found")
  );
}

async function createWithResponsesApi(
  client: OpenAI,
  model: string,
  instructions: string,
  messages: ChatMessage[],
): Promise<string> {
  const response = await client.responses.create({
    model,
    instructions,
    input: messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
    temperature: TEMPERATURE,
    max_output_tokens: MAX_COMPLETION_TOKENS,
  });

  const text = response.output_text?.trim();
  if (!text) {
    throw new LlmUpstreamError(
      "Empty response received from Groq Responses API.",
    );
  }
  return text;
}

async function createWithChatCompletions(
  client: OpenAI,
  model: string,
  instructions: string,
  messages: ChatMessage[],
): Promise<string> {
  const completion = await client.chat.completions.create({
    model,
    messages: [
      { role: "system", content: instructions },
      ...messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    ],
    temperature: TEMPERATURE,
    max_tokens: MAX_COMPLETION_TOKENS,
  });

  const text = completion.choices[0]?.message?.content?.trim();
  if (!text) {
    throw new LlmUpstreamError(
      "Empty response received from Groq Chat Completions API.",
    );
  }
  return text;
}

/**
 * Generates an assistant reply using Groq via the OpenAI SDK.
 * Prefers the Responses API when supported by the configured model,
 * and falls back to Chat Completions otherwise.
 */
export async function generatePortfolioReply(
  messages: ChatMessage[],
): Promise<string> {
  const { apiKey, baseURL, model } = getGroqConfig();
  const instructions = buildSystemPrompt();

  const client = new OpenAI({
    apiKey,
    baseURL,
  });

  if (!responsesUnsupportedModels.has(model)) {
    try {
      return await createWithResponsesApi(
        client,
        model,
        instructions,
        messages,
      );
    } catch (error) {
      if (!isResponsesUnsupportedError(error)) {
        if (error instanceof APIError && error.status === 429) {
          throw new LlmUpstreamError(
            "The assistant is receiving too many requests right now. Please try again in a moment.",
            429,
          );
        }
        throw new LlmUpstreamError(
          "Failed to generate a response from the AI service.",
          error instanceof APIError && error.status ? error.status : 502,
        );
      }
      responsesUnsupportedModels.add(model);
    }
  }

  try {
    return await createWithChatCompletions(
      client,
      model,
      instructions,
      messages,
    );
  } catch (error) {
    if (error instanceof LlmUpstreamError) {
      throw error;
    }
    if (error instanceof APIError && error.status === 429) {
      throw new LlmUpstreamError(
        "The assistant is receiving too many requests right now. Please try again in a moment.",
        429,
      );
    }
    throw new LlmUpstreamError(
      "Failed to generate a response from the AI service.",
      error instanceof APIError && error.status ? error.status : 502,
    );
  }
}
