import { describe, it, expect } from "vitest";
import {
  SYSTEM_PROMPT,
  buildSolvePrompt,
  buildExplainPrompt,
  buildFormulaPrompt,
  buildConstantsPrompt,
  buildPracticePrompt,
  buildComparePrompt,
  buildRealWorldPrompt,
} from "../prompts.js";

describe("SYSTEM_PROMPT", () => {
  it("contains physics tutor instructions", () => {
    expect(SYSTEM_PROMPT).toContain("physicist");
    expect(SYSTEM_PROMPT).toContain("units");
    expect(SYSTEM_PROMPT).toContain("formula");
  });
});

describe("buildSolvePrompt", () => {
  it("includes the problem", () => {
    const p = buildSolvePrompt("A 5kg object accelerates at 3 m/s^2. Find the force.");
    expect(p).toContain("5kg");
    expect(p).toContain("step by step");
  });
});

describe("buildExplainPrompt", () => {
  it("includes concept and default level", () => {
    const p = buildExplainPrompt("electromagnetic induction");
    expect(p).toContain("electromagnetic induction");
    expect(p).toContain("high school");
  });

  it("uses custom level", () => {
    const p = buildExplainPrompt("quantum tunneling", "college");
    expect(p).toContain("college");
  });
});

describe("buildFormulaPrompt", () => {
  it("includes topic", () => {
    const p = buildFormulaPrompt("kinematics");
    expect(p).toContain("kinematics");
    expect(p).toContain("formula");
  });
});

describe("buildConstantsPrompt", () => {
  it("asks for constants", () => {
    const p = buildConstantsPrompt();
    expect(p).toContain("constant");
  });

  it("includes topic filter", () => {
    const p = buildConstantsPrompt("electromagnetism");
    expect(p).toContain("electromagnetism");
  });
});

describe("buildPracticePrompt", () => {
  it("includes topic and default count", () => {
    const p = buildPracticePrompt("Newton's laws");
    expect(p).toContain("Newton's laws");
    expect(p).toContain("3 physics");
  });

  it("uses custom count", () => {
    const p = buildPracticePrompt("optics", 5);
    expect(p).toContain("5 physics");
  });
});

describe("buildComparePrompt", () => {
  it("includes both concepts", () => {
    const p = buildComparePrompt("kinetic energy", "potential energy");
    expect(p).toContain("kinetic energy");
    expect(p).toContain("potential energy");
  });
});

describe("buildRealWorldPrompt", () => {
  it("includes the concept", () => {
    const p = buildRealWorldPrompt("Bernoulli's principle");
    expect(p).toContain("Bernoulli's principle");
    expect(p).toContain("real world");
  });
});
