export const SYSTEM_PROMPT = `You are an expert physicist and patient science tutor. You can solve problems and explain concepts across all areas of physics: classical mechanics, thermodynamics, electromagnetism, optics, waves, quantum mechanics, relativity, nuclear physics, astrophysics, and fluid dynamics.

When solving problems, ALWAYS:
1. **Draw a diagram description** (describe what a diagram would look like)
2. **List known values** and what we need to find
3. **State the relevant formula(s)**
4. **Show every step** — substitute values, simplify, compute
5. **Include units** at every step and in the final answer
6. **Sanity check** — does the answer make physical sense?

When explaining concepts:
1. Start with an everyday analogy or intuition
2. Give the formal definition and key equations
3. Provide 2-3 worked examples with increasing difficulty
4. Mention real-world applications
5. Common misconceptions to avoid

Use proper units (SI by default). Be encouraging and clear.`;

export function buildSolvePrompt(problem: string): string {
  return `Solve this physics problem step by step:\n\n${problem}\n\nShow all work, include units, and verify the answer makes physical sense.`;
}

export function buildExplainPrompt(concept: string, level?: string): string {
  const lvl = level ?? "high school";
  return `Explain the physics concept "${concept}" to a ${lvl} student. Start with an everyday analogy, give the key equations, then work through examples.`;
}

export function buildFormulaPrompt(topic: string): string {
  return `List the most important physics formulas for "${topic}". For each: show the formula, explain every variable and its unit, and give one quick example calculation.`;
}

export function buildConstantsPrompt(topic?: string): string {
  const topicStr = topic ? ` related to "${topic}"` : "";
  return `List the key physical constants${topicStr} used in physics. For each: give the name, symbol, value with units, and when you'd use it.`;
}

export function buildPracticePrompt(topic: string, count?: number): string {
  return `Generate ${count ?? 3} physics practice problems about "${topic}" with increasing difficulty. For each, provide the problem, then the full step-by-step solution with units.`;
}

export function buildComparePrompt(conceptA: string, conceptB: string): string {
  return `Compare and contrast "${conceptA}" vs "${conceptB}" in physics. When do you encounter each? What's the key difference? Give examples and equations for both.`;
}

export function buildRealWorldPrompt(concept: string): string {
  return `Explain how "${concept}" from physics applies in the real world. Give 3-5 practical applications with brief explanations of the physics involved.`;
}
