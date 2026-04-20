"use client";
import { useState } from "react";
import HomeScreen from "./components/HomeScreen";
import ModulosScreen from "./components/ModulosScreen";
import FlashcardsScreen from "./components/FlashcardsScreen";
import QuizScreen from "./components/QuizScreen";
import DebateScreen from "./components/DebateScreen";
import TextoScreen from "./components/TextoScreen";
import ConquistasScreen from "./components/ConquistasScreen";

export type Screen = "home" | "modulos" | "flashcards" | "quiz" | "debate" | "texto" | "conquistas";

export interface GameState {
  pontos: number;
  badges: string[];
  flashcardsVistos: string[];
  quizCompleto: boolean;
  ultimaPontuacaoQuiz: number;
  debasteExplorados: string[];
  textosRespondidos: string[];
  acertosPorModulo: Record<string, number>;
}

export default function Home() {
  const [tela, setTela] = useState<Screen>("home");
  const [gameState, setGameState] = useState<GameState>({
    pontos: 0,
    badges: [],
    flashcardsVistos: [],
    quizCompleto: false,
    ultimaPontuacaoQuiz: 0,
    debasteExplorados: [],
    textosRespondidos: [],
    acertosPorModulo: {},
  });

  const navegarPara = (t: Screen) => setTela(t);
  const atualizarEstado = (novo: Partial<GameState>) =>
    setGameState(prev => ({ ...prev, ...novo }));

  return (
    <main className="min-h-screen">
      {tela === "home" && <HomeScreen gameState={gameState} onNavigate={navegarPara} />}
      {tela === "modulos" && <ModulosScreen gameState={gameState} onNavigate={navegarPara} />}
      {tela === "flashcards" && <FlashcardsScreen gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />}
      {tela === "quiz" && <QuizScreen gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />}
      {tela === "debate" && <DebateScreen gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />}
      {tela === "texto" && <TextoScreen gameState={gameState} onNavigate={navegarPara} onUpdateState={atualizarEstado} />}
      {tela === "conquistas" && <ConquistasScreen gameState={gameState} onNavigate={navegarPara} />}
    </main>
  );
}
