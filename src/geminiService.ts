/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";
import { MLParadigm, Scenario } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generatePersonalisedSummary(
  score: number,
  total: number,
  answers: { scenarioId: number; chosenParadigm: MLParadigm; isCorrect: boolean }[],
  scenarios: Scenario[]
) {
  const model = "gemini-3-flash-preview";
  
  const incorrectScenarios = answers
    .filter(a => !a.isCorrect)
    .map(a => {
      const s = scenarios.find(sc => sc.id === a.scenarioId);
      return `- Scenario: ${s?.title}\n  - You chose: ${a.chosenParadigm}\n  - Correct: ${s?.correctParadigm}\n  - Why: ${s?.explanation}`;
    })
    .join("\n");

  const prompt = `
    You are an encouraging and wise Machine Learning Professor. 
    A student has just finished a quiz on the 3 paradigms of ML (Supervised, Unsupervised, Reinforcement Learning).
    
    Stats:
    - Score: ${score} out of ${total}
    
    Incorrect identifies:
    ${incorrectScenarios || "None! They got everything correct."}
    
    Write a short (2-3 paragraphs), personalised summary for the student.
    - If they did well (8-10), praise their sharp intuition.
    - If they struggled (below 5), provide a very clear, simple analogy for the 3 paradigms to help them remember.
    - If they are in the middle (5-7), highlight their strengths but suggest where to focus.
    - Be conversational, academic yet accessible.
    - Do not use markdown headers (like # or ##).
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Failed to generate summary. You did great anyway!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The Professor is currently offline, but your effort is noted! Great job completing the quest.";
  }
}
