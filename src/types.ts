/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum MLParadigm {
  SUPERVISED = "Supervised",
  UNSUPERVISED = "Unsupervised",
  REINFORCEMENT = "Reinforcement Learning",
}

export interface Scenario {
  id: number;
  title: string;
  description: string;
  correctParadigm: MLParadigm;
  explanation: string;
  imagePrompt: string;
}

export interface GameState {
  currentScenarioIndex: number;
  score: number;
  answers: { scenarioId: number; chosenParadigm: MLParadigm; isCorrect: boolean }[];
  isFinished: boolean;
}
