"use client";
import { useState } from "react";
import { Screen, GameState } from "../page";
import { exerciciosTexto } from "../data/gameData";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
  onUpdateState: (e: Partial<GameState>) => void;
}

export default function TextoScreen({ gameState, onNavigate, onUpdateState }: Props) {
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [respondidos, setRespondidos] = useState<Record<number, number>>({});

  const exercicio = exerciciosTexto[idx];

  const responder = (i: number) => {
    if (respondidos[idx] !== undefined) return;
    setSel(i);
    const novos = { ...respondidos, [idx]: i };
    setRespondidos(novos);
    const correto = i === exercicio.resposta;
    const pts = correto ? 10 : 0;
    const novosBadges = [...gameState.badges];
    const todosAcertos = exerciciosTexto.every((ex, exIdx) => novos[exIdx] === ex.resposta);
    if (todosAcertos && !novosBadges.includes("texto-ok")) novosBadges.push("texto-ok");
    onUpdateState({ pontos: gameState.pontos + pts, badges: novosBadges, textosRespondidos: Object.keys(novos) });
  };

  const jaRespondido = respondidos[idx] !== undefined;
  const respSelecionada = respondidos[idx] ?? sel;
  const acertos = exerciciosTexto.filter((ex, i) => respondidos[i] === ex.resposta).length;

  return (
    <div className="min-h-screen bg-[#07090f] px-4 py-6">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => onNavigate("home")} className="text-white/50 hover:text-white text-2xl">←</button>
          <div>
            <h1 className="text-2xl font-black text-white">Exercícios de Texto</h1>
            <p className="text-white/40 text-sm">{acertos}/{exerciciosTexto.length} acertos</p>
          </div>
        </div>

        {/* Nav entre exercícios */}
        <div className="flex gap-2 mb-5">
          {exerciciosTexto.map((ex, i) => {
            const resp = respondidos[i];
            const correto = resp === ex.resposta;
            return (
              <button key={i} onClick={() => { setIdx(i); setSel(respondidos[i] ?? null); }}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={{
                  background: i === idx ? "#F59E0B" : resp !== undefined ? (correto ? "rgba(52,211,153,0.2)" : "rgba(239,68,68,0.2)") : "rgba(255,255,255,0.05)",
                  color: i === idx ? "#000" : resp !== undefined ? (correto ? "#34D399" : "#EF4444") : "rgba(255,255,255,0.4)",
                  border: `1px solid ${resp !== undefined ? (correto ? "rgba(52,211,153,0.3)" : "rgba(239,68,68,0.3)") : "rgba(255,255,255,0.08)"}`,
                }}>
                {resp !== undefined ? (correto ? "✓" : "✗") : i + 1}
              </button>
            );
          })}
        </div>

        {/* Exercício */}
        <div className="mb-4">
          <p className="text-white/40 text-xs font-bold uppercase tracking-wider mb-2">{exercicio.titulo}</p>
          <div className="p-4 bg-white/[0.04] border border-white/10 rounded-2xl mb-4">
            <p className="text-white/80 text-sm leading-relaxed italic">{exercicio.texto}</p>
          </div>

          <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl mb-4">
            <p className="text-white font-bold text-base leading-relaxed">{exercicio.pergunta}</p>
          </div>

          <div className="flex flex-col gap-2.5">
            {exercicio.opcoes.map((op, i) => {
              let cls = "bg-white/[0.04] border-white/10 text-white hover:bg-white/10";
              if (jaRespondido) {
                if (i === exercicio.resposta) cls = "bg-emerald-500/20 border-emerald-500 text-emerald-300";
                else if (i === respSelecionada && i !== exercicio.resposta) cls = "bg-red-500/20 border-red-500 text-red-300";
                else cls = "bg-white/[0.02] border-white/5 text-white/30";
              }
              return (
                <button key={i} onClick={() => responder(i)}
                  disabled={jaRespondido}
                  className={`p-4 rounded-xl border text-left text-sm font-medium transition-all ${cls} ${!jaRespondido ? "hover:scale-[1.01]" : ""}`}>
                  <span className="text-white/30 font-mono text-xs mr-2">{["A", "B", "C", "D"][i]}</span>
                  {op}
                  {jaRespondido && i === exercicio.resposta && " ✓"}
                  {jaRespondido && i === respSelecionada && i !== exercicio.resposta && " ✗"}
                </button>
              );
            })}
          </div>

          {jaRespondido && (
            <div className={`mt-4 p-4 rounded-2xl border ${respSelecionada === exercicio.resposta ? "bg-emerald-500/10 border-emerald-500/30" : "bg-orange-500/10 border-orange-500/30"}`}>
              <div className="flex gap-2">
                <span className="text-xl">{respSelecionada === exercicio.resposta ? "🎉" : "💡"}</span>
                <div>
                  <p className={`font-bold text-sm mb-1 ${respSelecionada === exercicio.resposta ? "text-emerald-400" : "text-orange-400"}`}>
                    {respSelecionada === exercicio.resposta ? "Correto! +10 pts" : "Veja a explicação:"}
                  </p>
                  <p className="text-white/65 text-sm leading-relaxed">{exercicio.explicacao}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Nav */}
        <div className="flex gap-3">
          <button onClick={() => { setIdx(i => Math.max(0, i - 1)); setSel(respondidos[Math.max(0, idx - 1)] ?? null); }}
            disabled={idx === 0}
            className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-white/50 font-bold disabled:opacity-30 hover:bg-white/10 transition-all">
            ← Anterior
          </button>
          {idx < exerciciosTexto.length - 1 ? (
            <button onClick={() => { setIdx(i => i + 1); setSel(respondidos[idx + 1] ?? null); }}
              className="flex-1 py-3 rounded-xl text-white font-bold hover:opacity-90 transition-all"
              style={{ background: "linear-gradient(135deg, #06B6D4, #3B82F6)" }}>
              Próximo →
            </button>
          ) : (
            <button onClick={() => onNavigate("conquistas")}
              className="flex-1 py-3 rounded-xl text-white font-bold hover:opacity-90 transition-all"
              style={{ background: "linear-gradient(135deg, #F59E0B, #10B981)" }}>
              Ver Conquistas 🏆
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
