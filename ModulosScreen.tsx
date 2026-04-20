"use client";
import { useState } from "react";
import { Screen, GameState } from "../page";
import { modulos } from "../data/gameData";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
}

export default function ModulosScreen({ onNavigate }: Props) {
  const [aberto, setAberto] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#07090f] px-4 py-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => onNavigate("home")} className="text-white/50 hover:text-white text-2xl">←</button>
          <div>
            <h1 className="text-2xl font-black text-white">Módulos de Conteúdo</h1>
            <p className="text-white/40 text-sm">Toque em um módulo para ver os tópicos</p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {modulos.map(mod => {
            const estaAberto = aberto === mod.id;
            return (
              <div key={mod.id} className="rounded-2xl border overflow-hidden transition-all"
                style={{ borderColor: estaAberto ? `${mod.cor}50` : "rgba(255,255,255,0.08)", background: estaAberto ? `${mod.cor}10` : "rgba(255,255,255,0.03)" }}>
                <button className="w-full p-4 flex items-center gap-4 text-left"
                  onClick={() => setAberto(estaAberto ? null : mod.id)}>
                  <div className="text-3xl w-10 text-center">{mod.emoji}</div>
                  <div className="flex-1">
                    <div className="text-white font-bold text-base">{mod.titulo}</div>
                    <div className="text-white/40 text-xs mt-0.5">{mod.descricao}</div>
                  </div>
                  <div className="text-white/30 text-sm">{estaAberto ? "▲" : "▼"}</div>
                </button>

                {estaAberto && (
                  <div className="px-4 pb-4 border-t border-white/10 pt-3">
                    <p className="text-white/50 text-xs font-bold uppercase mb-2 tracking-wider">Tópicos abordados</p>
                    <div className="flex flex-col gap-1.5">
                      {mod.topicos.map((t, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-white/70">
                          <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black flex-shrink-0"
                            style={{ background: mod.cor, color: "#000" }}>{i + 1}</span>
                          {t}
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button onClick={() => onNavigate("flashcards")}
                        className="flex-1 py-2 rounded-xl text-xs font-bold text-white/70 bg-white/5 hover:bg-white/10 border border-white/10 transition-all">
                        🃏 Flashcards
                      </button>
                      <button onClick={() => onNavigate("quiz")}
                        className="flex-1 py-2 rounded-xl text-xs font-bold text-white transition-all"
                        style={{ background: mod.cor + "CC" }}>
                        ✏️ Praticar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dica educativa */}
        <div className="mt-5 p-4 bg-white/[0.04] rounded-2xl border border-white/[0.08]">
          <p className="text-white/50 text-xs leading-relaxed">
            💡 <strong className="text-white/70">Dica:</strong> Comece pelos módulos de{" "}
            <span className="text-yellow-400">Operadores Argumentativos</span> e{" "}
            <span className="text-red-400">Os Quatro Porquês</span> — são os mais cobrados em provas e essenciais para a redação.
          </p>
        </div>
      </div>
    </div>
  );
}
