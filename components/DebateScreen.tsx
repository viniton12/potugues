"use client";
import { useState } from "react";
import { Screen, GameState } from "../page";
import { situacoesDebate } from "../data/gameData";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
  onUpdateState: (e: Partial<GameState>) => void;
}

export default function DebateScreen({ gameState, onNavigate, onUpdateState }: Props) {
  const [debateSel, setDebateSel] = useState<string | null>(null);
  const [aba, setAba] = useState<"favor" | "contra" | "operadores" | "reflexao">("favor");

  const debate = situacoesDebate.find(d => d.id === debateSel);

  const abrirDebate = (id: string) => {
    setDebateSel(id);
    setAba("favor");
    if (!gameState.debasteExplorados.includes(id)) {
      const novos = [...gameState.debasteExplorados, id];
      const novosBadges = [...gameState.badges];
      if (novos.length >= situacoesDebate.length && !novosBadges.includes("debate-explorador")) {
        novosBadges.push("debate-explorador");
      }
      onUpdateState({ debasteExplorados: novos, badges: novosBadges, pontos: gameState.pontos + 5 });
    }
  };

  if (debateSel && debate) return (
    <div className="min-h-screen bg-[#07090f] px-4 py-6">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setDebateSel(null)} className="text-white/50 hover:text-white text-2xl">←</button>
          <span className="text-xs px-3 py-1 rounded-full font-bold" style={{ background: `${debate.cor}20`, color: debate.cor }}>
            {debate.emoji} Arena de Debates
          </span>
        </div>

        {/* Hero */}
        <div className="p-5 rounded-2xl border mb-4 text-center"
          style={{ background: `${debate.cor}10`, borderColor: `${debate.cor}30` }}>
          <div className="text-5xl mb-2">{debate.emoji}</div>
          <h2 className="text-xl font-black text-white mb-2">{debate.tema}</h2>
          <p className="text-white/50 text-sm leading-relaxed">{debate.contexto}</p>
        </div>

        {/* Tese vs Antítese */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl">
            <p className="text-emerald-400 text-[10px] font-bold uppercase mb-1">✓ Tese</p>
            <p className="text-white/70 text-xs leading-relaxed">{debate.tese}</p>
          </div>
          <div className="p-3 bg-red-500/10 border border-red-500/25 rounded-xl">
            <p className="text-red-400 text-[10px] font-bold uppercase mb-1">✗ Antítese</p>
            <p className="text-white/70 text-xs leading-relaxed">{debate.antitese}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-4 gap-1.5 mb-4">
          {[
            { k: "favor", l: "A favor", e: "✅" },
            { k: "contra", l: "Contra", e: "❌" },
            { k: "operadores", l: "Conectivos", e: "🔗" },
            { k: "reflexao", l: "Reflexão", e: "💭" },
          ].map(t => (
            <button key={t.k} onClick={() => setAba(t.k as any)}
              className={`py-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-0.5 ${aba === t.k ? "text-black" : "bg-white/5 text-white/40 hover:bg-white/10"}`}
              style={aba === t.k ? { background: debate.cor } : {}}>
              <span>{t.e}</span><span>{t.l}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="rounded-2xl border p-4 min-h-[180px]"
          style={{ background: `${debate.cor}08`, borderColor: `${debate.cor}20` }}>
          {aba === "favor" && (
            <div>
              <p className="text-white/40 text-xs font-bold uppercase mb-3 tracking-wider">Argumentos a favor da tese</p>
              {debate.argumentosFavor.map((a, i) => (
                <div key={i} className="flex items-start gap-2 mb-2.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-[10px] font-black text-black flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-white/75 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          )}
          {aba === "contra" && (
            <div>
              <p className="text-white/40 text-xs font-bold uppercase mb-3 tracking-wider">Argumentos contra a tese</p>
              {debate.argumentosContra.map((a, i) => (
                <div key={i} className="flex items-start gap-2 mb-2.5">
                  <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-black text-white flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-white/75 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          )}
          {aba === "operadores" && (
            <div>
              <p className="text-white/40 text-xs font-bold uppercase mb-3 tracking-wider">Operadores usados neste debate</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {debate.operadoresUsados.map((op, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-full text-sm font-bold"
                    style={{ background: `${debate.cor}25`, color: debate.cor, border: `1px solid ${debate.cor}40` }}>
                    {op}
                  </span>
                ))}
              </div>
              <p className="text-white/50 text-xs leading-relaxed">
                💡 Esses conectivos são essenciais para estruturar argumentos em uma redação dissertativo-argumentativa. Use-os para dar coesão ao texto.
              </p>
            </div>
          )}
          {aba === "reflexao" && (
            <div>
              <p className="text-white/40 text-xs font-bold uppercase mb-3 tracking-wider">Para refletir</p>
              <p className="text-white/75 text-sm leading-relaxed mb-4">{debate.reflexao}</p>
              <div className="p-3 bg-black/20 rounded-xl border border-white/10">
                <p className="text-white/40 text-xs font-bold mb-1">✍️ Atividade proposta</p>
                <p className="text-white/60 text-xs leading-relaxed">
                  Escreva um parágrafo de 5 a 7 linhas defendendo UM dos lados usando pelo menos 3 operadores argumentativos diferentes.
                </p>
              </div>
            </div>
          )}
        </div>

        <button onClick={() => onNavigate("quiz")} className="w-full mt-4 py-3 rounded-xl text-white font-bold hover:opacity-90 transition-all"
          style={{ background: "linear-gradient(135deg, #F59E0B, #10B981)" }}>
          ✏️ Testar no Quiz
        </button>
      </div>
    </div>
  );

  // Lista de debates
  return (
    <div className="min-h-screen bg-[#07090f] px-4 py-6">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-5">
          <button onClick={() => onNavigate("home")} className="text-white/50 hover:text-white text-2xl">←</button>
          <div>
            <h1 className="text-2xl font-black text-white">Arena de Debates</h1>
            <p className="text-white/40 text-sm">Temas polêmicos com argumentos reais</p>
          </div>
        </div>

        <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl mb-5">
          <p className="text-yellow-400/80 text-xs leading-relaxed">
            ⚖️ Explore os dois lados de cada debate, identifique os operadores argumentativos usados e pratique a construção de argumentos.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {situacoesDebate.map(d => {
            const explorado = gameState.debasteExplorados.includes(d.id);
            return (
              <button key={d.id} onClick={() => abrirDebate(d.id)}
                className="p-5 rounded-2xl border text-left hover:scale-[1.02] transition-all"
                style={{
                  background: explorado ? `${d.cor}12` : "rgba(255,255,255,0.03)",
                  borderColor: explorado ? `${d.cor}35` : "rgba(255,255,255,0.08)",
                }}>
                <div className="flex items-start justify-between gap-3">
                  <div className="text-4xl">{d.emoji}</div>
                  <div className="flex-1">
                    <div className="text-white font-bold text-base mb-1">{d.tema}</div>
                    <div className="text-white/45 text-xs leading-relaxed line-clamp-2">{d.contexto}</div>
                    <div className="flex gap-3 mt-2 text-xs text-white/30">
                      <span>✅ {d.argumentosFavor.length} a favor</span>
                      <span>❌ {d.argumentosContra.length} contra</span>
                      <span>🔗 {d.operadoresUsados.length} conectivos</span>
                    </div>
                  </div>
                  {explorado && (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: d.cor }}>
                      <span className="text-black text-[10px] font-black">✓</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
