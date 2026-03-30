export interface InferenceApi {
  chat(opts: {
    model?: string;
    messages: { role: string; content: string }[];
    maxTokens?: number;
  }): Promise<{ text: string }>;
}

export async function askAI(
  inference: InferenceApi,
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const result = await inference.chat({
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    maxTokens: 3072,
  });
  return result.text;
}
