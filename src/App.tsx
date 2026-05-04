/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SCENARIOS } from "./constants";
import { MLParadigm, GameState } from "./types";
import { Brain, RefreshCw, Trophy, ChevronRight, CheckCircle2, XCircle, Info } from "lucide-react";
import { generatePersonalisedSummary } from "./geminiService";

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    currentScenarioIndex: -1, // -1 means Splash Screen
    score: 0,
    answers: [],
    isFinished: false,
  });

  const [selectedParadigm, setSelectedParadigm] = useState<MLParadigm | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [personalisedSummary, setPersonalisedSummary] = useState<string | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  const currentScenario = SCENARIOS[gameState.currentScenarioIndex];

  const startGame = () => {
    setGameState({
      currentScenarioIndex: 0,
      score: 0,
      answers: [],
      isFinished: false,
    });
    setPersonalisedSummary(null);
  };

  const handleSelect = (paradigm: MLParadigm) => {
    if (showFeedback) return;
    setSelectedParadigm(paradigm);
    setShowFeedback(true);

    const isCorrect = paradigm === currentScenario.correctParadigm;
    if (isCorrect) {
      setGameState(prev => ({ ...prev, score: prev.score + 1 }));
    }

    setGameState(prev => ({
      ...prev,
      answers: [
        ...prev.answers,
        { scenarioId: currentScenario.id, chosenParadigm: paradigm, isCorrect }
      ],
    }));
  };

  const nextScenario = () => {
    const nextIndex = gameState.currentScenarioIndex + 1;
    if (nextIndex < SCENARIOS.length) {
      setGameState(prev => ({ ...prev, currentScenarioIndex: nextIndex }));
      setShowFeedback(false);
      setSelectedParadigm(null);
    } else {
      finishGame();
    }
  };

  const finishGame = async () => {
    setGameState(prev => ({ ...prev, isFinished: true }));
    setIsGeneratingSummary(true);
    const summary = await generatePersonalisedSummary(
      gameState.score + (selectedParadigm === currentScenario.correctParadigm ? 1 : 0),
      SCENARIOS.length,
      gameState.answers,
      SCENARIOS
    );
    setPersonalisedSummary(summary);
    setIsGeneratingSummary(false);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-black font-sans selection:bg-brand-primary selection:text-white">
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-20 flex flex-col min-h-screen">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
          <div className="bg-brand-card border-4 border-brand-black p-6 bru-shadow -rotate-1">
            <h1 className="text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter italic">
              ML <span className="text-brand-primary">Paradigm</span> Quest
            </h1>
            <p className="mt-2 text-xs font-black opacity-70 tracking-[0.2em] uppercase">
              // Training Module v1.02_
            </p>
          </div>
          
          {gameState.currentScenarioIndex >= 0 && !gameState.isFinished && (
            <div className="flex flex-col items-end rotate-1">
              <div className="text-6xl md:text-8xl font-black text-brand-black leading-none bg-brand-secondary border-4 border-brand-black p-4 bru-shadow">
                {String(gameState.currentScenarioIndex + 1).padStart(2, '0')}
                <span className="text-2xl md:text-3xl opacity-50">/{SCENARIOS.length}</span>
              </div>
              <div className="mt-4 w-48 h-3 bg-white border-2 border-brand-black bru-shadow-sm overflow-hidden">
                <motion.div 
                  className="h-full bg-brand-accent border-r-2 border-brand-black" 
                  initial={{ width: 0 }}
                  animate={{ width: `${((gameState.currentScenarioIndex + 1) / SCENARIOS.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </header>

        <main className="flex-grow flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {gameState.currentScenarioIndex === -1 ? (
              <motion.div 
                key="splash"
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.2, rotate: 5 }}
                className="text-left space-y-12 max-w-4xl mx-auto"
              >
                <div className="space-y-6 relative">
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-brand-primary rounded-full border-4 border-brand-black bru-shadow animate-bounce" />
                  <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.85] bg-white p-8 border-4 border-brand-black bru-shadow inline-block">
                    Stop <span className="text-brand-primary">Guessing.</span><br />
                    Start <span className="text-brand-accent italic underline decoration-8">Learning.</span>
                  </h2>
                  <p className="text-2xl font-black bg-brand-secondary border-4 border-brand-black p-6 bru-shadow-sm max-w-2xl transform rotate-1">
                    10 case studies. 3 paradigms. Infinite clarity. Ready for the challenge?
                  </p>
                </div>

                <div className="flex flex-wrap gap-6 pt-8">
                  <button 
                    id="start-button"
                    onClick={startGame}
                    className="px-12 py-6 bg-brand-black text-white border-4 border-brand-black rounded-none font-black text-2xl uppercase tracking-tighter transition-all transform hover:-translate-x-2 hover:-translate-y-2 hover:bru-shadow-hover active:translate-x-0 active:translate-y-0 active:shadow-none"
                  >
                    Enter the Zone →
                  </button>
                  <div className="px-8 py-6 bg-white border-4 border-brand-black font-black flex items-center gap-4 text-xl -rotate-2">
                    <Brain className="text-brand-primary" size={32} />
                    <span className="uppercase">Core Curriculum</span>
                  </div>
                </div>
              </motion.div>
            ) : gameState.isFinished ? (
              <motion.div 
                key="summary"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="p-12 bg-white border-4 border-brand-black bru-shadow relative overflow-visible transform rotate-1">
                  <div className="absolute -top-10 -left-10 w-24 h-24 bg-brand-secondary border-4 border-brand-black bru-shadow flex items-center justify-center -rotate-12">
                    <Trophy className="text-brand-black" size={40} />
                  </div>
                  
                  <div className="flex flex-col md:flex-row items-start gap-12 pt-4">
                    <div className="flex-shrink-0 w-48 h-48 border-8 border-brand-black bg-brand-accent bru-shadow-sm flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-sm font-black uppercase text-brand-black tracking-widest">Final</p>
                        <p className="text-7xl font-black text-brand-black">{gameState.score}</p>
                        <p className="text-lg font-black text-brand-black border-t-4 border-brand-black mt-2">Points</p>
                      </div>
                    </div>
                    <div className="flex-grow space-y-6">
                      <h2 className="text-6xl font-black uppercase tracking-tighter leading-none italic decoration-brand-primary underline decoration-8">Result Decoded</h2>
                      <div className="flex flex-wrap gap-4">
                        <div className="bg-brand-primary text-white border-4 border-brand-black px-6 py-3 font-black uppercase text-sm bru-shadow-sm transform -rotate-1">
                          Efficiency: {Math.round((gameState.score / SCENARIOS.length) * 100)}%
                        </div>
                        <div className="bg-brand-secondary text-brand-black border-4 border-brand-black px-6 py-3 font-black uppercase text-sm bru-shadow-sm transform rotate-2">
                          Status: Mastered
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-16 p-8 bg-brand-bg/20 border-4 border-dashed border-brand-black/30">
                    <h3 className="text-xl font-black uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                      <ChevronRight className="text-brand-primary" /> Evaluation // Summary
                    </h3>
                    <div className="prose prose-xl max-w-none text-brand-black font-serif italic font-bold">
                      {isGeneratingSummary ? (
                        <div className="flex items-center gap-6 py-12">
                          <RefreshCw className="animate-spin text-brand-primary" size={40} />
                          <p className="uppercase font-black text-xl tracking-tighter">Analyzing synaptic responses...</p>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap leading-tight text-3xl">{personalisedSummary}</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pt-8">
                  <button 
                    onClick={startGame}
                    className="flex items-center gap-4 px-10 py-5 bg-brand-black text-white border-4 border-brand-black bru-shadow uppercase font-black text-xl hover:-translate-x-1 hover:-translate-y-1 hover:bru-shadow-hover transition-all"
                  >
                    <RefreshCw size={24} /> New Instance
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key={gameState.currentScenarioIndex}
                initial={{ opacity: 0, x: 100, rotate: 2 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -100, rotate: -2 }}
                className="grid lg:grid-cols-12 gap-16 items-start"
              >
                {/* Scenario Panel */}
                <div className="lg:col-span-12 xl:col-span-7">
                  <div className="bg-white border-4 border-brand-black p-12 bru-shadow relative transform -rotate-1">
                    <span className="absolute -top-8 -left-8 bg-brand-black text-white px-8 py-4 font-black text-xl uppercase tracking-tighter bru-shadow-sm transform -rotate-3 group-hover:rotate-0 transition-transform">
                      Case #{gameState.currentScenarioIndex + 1}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black leading-[1.1] mb-12 uppercase tracking-tighter">
                      {currentScenario.description}
                    </h2>
                    <div className="flex flex-wrap gap-4 opacity-50 text-sm font-black uppercase">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-brand-black bg-brand-primary" />
                        Domain: AI Theory
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-brand-black bg-brand-accent" />
                        Level: Undergraduate
                      </div>
                    </div>
                  </div>
                </div>

                {/* Selection Controls */}
                <div className="lg:col-span-12 xl:col-span-5 flex flex-col space-y-6 pt-4">
                  <p className="text-sm font-black uppercase tracking-[0.4em] mb-2 px-2">Decision Point_</p>
                  
                  {(Object.values(MLParadigm) as MLParadigm[]).map((p, idx) => {
                    const isSelected = selectedParadigm === p;
                    const isCorrect = p === currentScenario.correctParadigm;
                    
                    let bgClass = "bg-white";
                    if (showFeedback) {
                      if (isCorrect) bgClass = "bg-brand-accent";
                      else if (isSelected) bgClass = "bg-brand-primary";
                      else bgClass = "bg-slate-100 grayscale opacity-40";
                    } else if (isSelected) {
                      bgClass = "bg-brand-secondary";
                    }

                    return (
                      <button
                        key={p}
                        disabled={showFeedback}
                        onClick={() => handleSelect(p)}
                        className={`w-full group flex items-center justify-between p-8 border-4 border-brand-black bru-shadow-sm transition-all hover:-translate-x-1 hover:-translate-y-1 hover:bru-shadow active:translate-x-0 active:translate-y-0 active:border-b-4 ${bgClass}`}
                      >
                        <div className="text-left">
                          <p className="text-xs font-black uppercase opacity-60 mb-2">Paradigm 0{idx + 1}</p>
                          <h3 className="text-4xl font-black uppercase tracking-tighter leading-none">{p}</h3>
                        </div>
                        <div className={`w-12 h-12 border-4 border-brand-black flex items-center justify-center transition-all ${isSelected || (showFeedback && isCorrect) ? 'bg-brand-black text-white' : 'bg-white'}`}>
                          {showFeedback && isCorrect && <CheckCircle2 size={32} />}
                          {showFeedback && isSelected && !isCorrect && <XCircle size={32} />}
                          {!showFeedback && <ChevronRight size={32} className={`transition-transform ${isSelected ? 'translate-x-1' : ''}`} />}
                        </div>
                      </button>
                    );
                  })}

                  <AnimatePresence>
                    {showFeedback && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        className="mt-8 p-10 bg-brand-black text-white border-4 border-brand-black bru-shadow transform rotate-1 relative overflow-visible"
                      >
                        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white text-brand-black border-4 border-brand-black px-6 py-2 font-black uppercase text-sm tracking-tighter">
                          Internal Logic Result
                        </div>
                        <div className="space-y-8">
                          <p className="text-3xl font-black uppercase leading-[1.1] italic tracking-tighter underline decoration-brand-secondary decoration-4 offset-8">
                            {currentScenario.explanation}
                          </p>
                          <button
                            onClick={nextScenario}
                            className="w-full py-5 bg-brand-primary text-white border-4 border-white font-black uppercase tracking-[0.2em] text-xl transition-all hover:bg-white hover:text-brand-primary"
                          >
                            Advance System →
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer / Status Bar */}
        <footer className="mt-20 flex flex-col md:flex-row justify-between items-center py-12 border-t-8 border-brand-black gap-10">
          <div className="flex flex-wrap gap-4 justify-center">
            {SCENARIOS.map((_, idx) => {
              const pos = idx < gameState.currentScenarioIndex;
              const cur = idx === gameState.currentScenarioIndex;
              const ans = gameState.answers[idx];
              
              let style = "bg-white border-4 border-brand-black w-8 h-8 rotate-12";
              if (ans) style = `${ans.isCorrect ? 'bg-brand-accent' : 'bg-brand-primary'} border-4 border-brand-black w-8 h-8 rotate-0`;
              else if (cur) style = "bg-brand-secondary border-4 border-brand-black w-10 h-10 -rotate-6 animate-pulse";
              else if (pos) style = "bg-slate-300 border-4 border-brand-black w-8 h-8 opacity-40";

              return (
                <div key={idx} className={`transition-all duration-300 ${style} bru-shadow-sm`} />
              );
            })}
          </div>
          <div className="bg-brand-black text-white px-6 py-3 border-4 border-brand-black bru-shadow-sm transform -rotate-1">
            <p className="text-[12px] font-black uppercase tracking-[0.5em]">
              Unit: ML_LOGIC_CORE // SEQ_49102
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
