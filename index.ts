import { definePluginEntry } from "openclaw/plugin-sdk/plugin-entry";
import { Type } from "@sinclair/typebox";
import {
  SYSTEM_PROMPT,
  buildSolvePrompt,
  buildExplainPrompt,
  buildFormulaPrompt,
  buildConstantsPrompt,
  buildPracticePrompt,
  buildComparePrompt,
  buildRealWorldPrompt,
} from "./src/prompts.js";
import { askAI } from "./src/inference.js";

export default definePluginEntry({
  id: "physicsbot",
  name: "PhysicsBot",
  description:
    "AI-powered physics helper — solve problems, explain concepts, and get step-by-step solutions.",
  register(api) {
    api.registerCli(
      ({ program }) => {
        program
          .command("physicsbot")
          .description("AI-powered physics helper")
          .action(() => {
            console.log(
              "Use agent tools (physics_solve, physics_explain, physics_formulas, physics_constants, physics_practice, physics_compare, physics_realworld) for AI-powered physics help.",
            );
          });
      },
      { commands: ["physicsbot"] },
    );

    if (api.registrationMode === "cli-metadata") return;

    const inference = api.runtime.inference;

    api.registerTool(
      "physics_solve",
      {
        description: "Solve any physics problem step by step with units and sanity checks.",
        parameters: Type.Object({
          problem: Type.String({ description: "The physics problem to solve. Include all known values and what to find." }),
        }),
      },
      async ({ problem }) => askAI(inference, SYSTEM_PROMPT, buildSolvePrompt(problem)),
    );

    api.registerTool(
      "physics_explain",
      {
        description: "Get a clear explanation of any physics concept with analogies and examples.",
        parameters: Type.Object({
          concept: Type.String({ description: "The physics concept to explain (e.g. 'electromagnetic induction', 'entropy', 'special relativity')" }),
          level: Type.Optional(Type.String({ description: "Target level: middle school, high school, college, graduate (default: high school)" })),
        }),
      },
      async ({ concept, level }) => askAI(inference, SYSTEM_PROMPT, buildExplainPrompt(concept, level)),
    );

    api.registerTool(
      "physics_formulas",
      {
        description: "Get the key physics formulas for any topic with explanations and units.",
        parameters: Type.Object({
          topic: Type.String({ description: "Physics topic to get formulas for" }),
        }),
      },
      async ({ topic }) => askAI(inference, SYSTEM_PROMPT, buildFormulaPrompt(topic)),
    );

    api.registerTool(
      "physics_constants",
      {
        description: "Get physical constants used in physics — values, units, and when to use them.",
        parameters: Type.Object({
          topic: Type.Optional(Type.String({ description: "Optional topic to filter constants" })),
        }),
      },
      async ({ topic }) => askAI(inference, SYSTEM_PROMPT, buildConstantsPrompt(topic)),
    );

    api.registerTool(
      "physics_practice",
      {
        description: "Generate practice physics problems with full step-by-step solutions.",
        parameters: Type.Object({
          topic: Type.String({ description: "Topic for practice problems" }),
          count: Type.Optional(Type.Number({ description: "Number of problems (default 3)" })),
        }),
      },
      async ({ topic, count }) => askAI(inference, SYSTEM_PROMPT, buildPracticePrompt(topic, count)),
    );

    api.registerTool(
      "physics_compare",
      {
        description: "Compare two physics concepts side by side.",
        parameters: Type.Object({
          conceptA: Type.String({ description: "First concept" }),
          conceptB: Type.String({ description: "Second concept" }),
        }),
      },
      async ({ conceptA, conceptB }) => askAI(inference, SYSTEM_PROMPT, buildComparePrompt(conceptA, conceptB)),
    );

    api.registerTool(
      "physics_realworld",
      {
        description: "See how a physics concept applies in the real world — practical applications explained.",
        parameters: Type.Object({
          concept: Type.String({ description: "The physics concept to find real-world applications for" }),
        }),
      },
      async ({ concept }) => askAI(inference, SYSTEM_PROMPT, buildRealWorldPrompt(concept)),
    );
  },
});
