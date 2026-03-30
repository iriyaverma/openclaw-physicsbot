import { describe, it, expect, vi } from "vitest";
import { askAI } from "../inference.js";

describe("askAI", () => {
  it("sends system and user prompts", async () => {
    const mock = { chat: vi.fn().mockResolvedValue({ text: "F = 15 N" }) };
    const result = await askAI(mock, "system", "solve F=ma");
    expect(result).toBe("F = 15 N");
    expect(mock.chat).toHaveBeenCalledWith({
      messages: [
        { role: "system", content: "system" },
        { role: "user", content: "solve F=ma" },
      ],
      maxTokens: 3072,
    });
  });

  it("propagates errors", async () => {
    const mock = { chat: vi.fn().mockRejectedValue(new Error("timeout")) };
    await expect(askAI(mock, "s", "u")).rejects.toThrow("timeout");
  });
});
