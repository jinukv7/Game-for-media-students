/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MLParadigm, Scenario } from "./types";

export const SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: "Predicting House Prices",
    description: "A real estate company wants to predict the market price of houses using historical data that includes features like square footage, location, and the actual final selling price.",
    correctParadigm: MLParadigm.SUPERVISED,
    explanation: "This is Supervised Learning because the model is trained on 'labeled' data—where both the input features (house size) and the target output (selling price) are already known.",
    imagePrompt: "A minimalist isometric 3D render of a modern house with a floating price tag above it, architectural style, clean lines, technical blue background",
  },
  {
    id: 2,
    title: "Customer Segmentation",
    description: "An e-commerce site wants to group its thousands of customers into distinct categories based on their purchase patterns, without any prior labels like 'loyal' or 'window-shopper'.",
    correctParadigm: MLParadigm.UNSUPERVISED,
    explanation: "This is Unsupervised Learning because the goal is to find hidden structures or 'clusters' in data that doesn't have predefined labels or categories.",
    imagePrompt: "An abstract visualization of floating spheres in different colors gathering into clusters, clean minimalist design, technical aesthetic, soft glow",
  },
  {
    id: 3,
    title: "Teaching a Robot to Walk",
    description: "A robotics lab is training a bipedal robot to walk. The robot receives a positive reward for every meter it moves forward without falling and a negative penalty if it tips over.",
    correctParadigm: MLParadigm.REINFORCEMENT,
    explanation: "This is Reinforcement Learning. The 'agent' (robot) learns through trial and error by interacting with its environment to maximize 'rewards'.",
    imagePrompt: "A sleek humanoid robot leg taking a step forward in a high-tech white laboratory, focus on the joint, cinematic lighting, 8k resolution",
  },
  {
    id: 4,
    title: "Email Spam Detection",
    description: "A mail server needs to automatically flag emails as 'Spam' or '@Inbox' by analyzing millions of emails previously tagged by human users.",
    correctParadigm: MLParadigm.SUPERVISED,
    explanation: "This is Supervised Learning. The system 'learns' from a dataset where every email is already labeled as spam or not, allowing it to classify new incoming mail.",
    imagePrompt: "A digital envelope being split into two streams: one clear and one crossed out with a red mark, minimalist tech style, 3D render",
  },
  {
    id: 5,
    title: "Topic Discovery in News",
    description: "A news aggregator wants to process 10,000 articles and automatically group them into topics (like 'Politics', 'Sports', 'Tech') without being told what the topics are beforehand.",
    correctParadigm: MLParadigm.UNSUPERVISED,
    explanation: "This is Unsupervised Learning. The algorithm analyzes the frequency of words to naturally group articles, discovering patterns without explicit guidance.",
    imagePrompt: "A stack of floating newspapers transforming into colored blocks of data, digital art, high tech, clean background",
  },
  {
    id: 6,
    title: "Learning to Play Chess",
    description: "An AI program plays millions of games against itself. It receives a +1 score for a win, 0 for a draw, and -1 for a loss, gradually figuring out which moves are best.",
    correctParadigm: MLParadigm.REINFORCEMENT,
    explanation: "This is Reinforcement Learning. The AI explores different strategies (moves) and improves its policy based on the delayed rewards (game outcome).",
    imagePrompt: "A glass chess board with glowing blue and white pieces, a robotic arm reaching for a queen, technical blueprints in the background, sharp focus",
  },
  {
    id: 7,
    title: "Handwritten Digit Recognition",
    description: "A post office uses a machine to scan zip codes on envelopes. The machine was trained on thousands of images of digits (0-9) where each image was paired with its actual numeric value.",
    correctParadigm: MLParadigm.SUPERVISED,
    explanation: "This is Supervised Learning. The input (the image) is mapped to an output (the digit) based on a labeled training set.",
    imagePrompt: "A glowing digital screen showing hand-drawn numbers being scanned and converted into clean vector fonts, cyan and white palette",
  },
  {
    id: 8,
    title: "Genomic Data Patterns",
    description: "Biologists analyze thousands of gene sequences from different patients to see if any unknown groups emerge that might suggest a shared underlying condition.",
    correctParadigm: MLParadigm.UNSUPERVISED,
    explanation: "This is Unsupervised Learning. Researchers are looking for naturally occurring associations or clusters in the DNA data without knowing what to look for.",
    imagePrompt: "A double helix DNA strand made of glowing data points, separating into distinct color-coded regions, scientific visualization, dark background",
  },
  {
    id: 9,
    title: "Self-Driving Maneuvers",
    description: "An autonomous car learns to merge into highway traffic smoothly. It gets 'points' for maintaining safety distance and speed, and loses points for sudden braking or lane violations.",
    correctParadigm: MLParadigm.REINFORCEMENT,
    explanation: "This is Reinforcement Learning. The car learns a sequence of actions through continuous feedback from its environment to achieve a complex goal.",
    imagePrompt: "A futuristic car merging onto a neon-lit highway, top-down view, glowing trajectory lines, technical HUD elements",
  },
  {
    id: 10,
    title: "Bank Fraud Detection",
    description: "A bank monitors credit card transactions. Thousands of historical transactions were previously reviewed by analysts and marked as either 'Normal' or 'Fraudulent'.",
    correctParadigm: MLParadigm.SUPERVISED,
    explanation: "This is Supervised Learning. The model uses the 'Normal/Fraud' classification from the past to predict if a new transaction is suspicious.",
    imagePrompt: "A digital credit card with a shield icon glowing over a stream of binary data, red and green indicators, high-tech security vibe",
  },
];
