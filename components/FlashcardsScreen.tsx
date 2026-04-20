"use client";
import { useState } from "react";
import { Screen, GameState } from "../page";
import { flashcards, modulos } from "../data/gameData";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
  onUpdateState: (e: Partial<GameState>) => void;
}

export default function FlashcardsScreen({ gameState, onNavigate, onUpdateState }: Props) {
  const [filtro, setFiltro] = useState<string>("todos");
  const [idx, setIdx] = useState(0);
  const [virado, setVirado] = useState(false);
  const [vistos, setVistos] = useState<Set<string>>(new Set(gameState.flashcardsVistos));

  const lista = filtro === "todos" ? flashcards : flashcards.filter(f => f.moduloId === filtro);
  const card = lista[idx] ?? flashcards[0];
  const modulo = modulos.find(m => m.id === card.moduloId);

  const marcarVisto = () => {
    if (vistos.has(card.id)) return;
    const novos = new Set(vistos);
    novos.add(card.id);
    setVistos(novos);
    const arr = Array.from(novos);
    const novosBadges = [...gameState.badges];
    if (arr.length >= flashcards.length && !novosBadges.includes("flashcard-all")) novosBadges.push("flashcard-all");
    onUpdateState({ flashcardsVistos: arr, badges: novosBadges, pontos: gameState.pontos + 5 });
  };

  const navegar = (dir: number) => {
    setVirado(false);
    setTimeout(() => setIdx(i => (i + dir + lista.length) % lista.length), 120);
  };

  return (
    <div className="min-h-screen bg-[#07090f] px-4 py-6 flex flex-col">
      <div className="max-w-lg mx-auto w-full flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => onNavigate("home")} className="text-white/50 hover:text-white text-2xl">←</button>
          <div>
            <h1 className="text-2xl font-black text-white">Flashcards</h1>
            <p className="text-white/40 text-sm">{vistos.size}/{flashcards.length} revisados · +5pts cada</p>
          </div>
        </div>

        {/* Filtro por módulo */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {[{ id: "todos", titulo: "Todos", emoji: "📚", cor: "#fff" }, ...modulos].map(m => (
            <button key={m.id} onClick={() => { setFiltro(m.id); setIdx(0); setVirado(false); }}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                filtro === m.id ? "text-black" : "bg-white/5 text-white/50 border border-white/10 hover:bg-white/10"
              }`}
              style={filtro === m.id ? { background: "cor" in m ? m.cor : "#fff" } : {}}>
              {"emoji" in m ? m.emoji : "📚"} {"titulo" in m ? m.titulo : "Todos"}
            </button>
          ))}
        </div>

        {/* Indicadores */}
        <div className="flex gap-1 mb-4 flex-wrap">
          {lista.map((c, i) => (
            <button key={c.id} onClick={() => { setVirado(false); setIdx(i); }}
              className="w-6 h-6 rounded-md text-[10px] font-bold transition-all"
              style={{
                background: i === idx ? card.cor : vistos.has(c.id) ? `${c.cor}30` : "rgba(255,255,255,0.06)",
                color: i === idx ? "#000" : vistos.has(c.id) ? c.cor : "rgba(255,255,255,0.3)",
              }}>
              {i + 1}
            </button>
          ))}
        </div>

        {/* Card */}
        <div className="flex-1 flex flex-col justify-center">
          {modulo && (
            <div className="text-center mb-3">
              <span className="text-xs px-3 py-1 rounded-full font-bold"
                style={{ background: `${card.cor}20`, color: card.cor }}>
                {modulo.emoji} {modulo.titulo}
              </span>
            </div>
          )}

          <div className="relative rounded-3xl cursor-pointer select-none" style={{ minHeight: 260 }}
            onClick={() => { setVirado(v => !v); if (!virado) marcarVisto(); }}>
            {/* Frente */}
            <div className={`absolute inset-0 rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300 ${virado ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"}`}
              style={{ background: `linear-gradient(135deg, ${card.cor}18, ${card.cor}06)`, border: `1px solid ${card.cor}30` }}>
              <div className="text-5xl mb-4">🃏</div>
              <h2 className="text-xl font-black text-white mb-4 leading-tight">{card.frente}</h2>
              <div className="flex items-center gap-1.5 text-white/25 text-xs">
                <span>👆 Toque para ver a explicação</span>
              </div>
            </div>

            {/* Verso */}
            <div className={`absolute inset-0 rounded-3xl p-5 flex flex-col justify-center transition-all duration-300 ${virado ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
              style={{ background: `linear-gradient(135deg, ${card.cor}28, ${card.cor}10)`, border: `2px solid ${card.cor}45` }}>
              <h3 className="text-base font-black mb-2 text-center" style={{ color: card.cor }}>{card.frente}</h3>
              <p className="text-white text-sm font-semibold mb-3 text-center leading-relaxed">{card.verso}</p>
              {card.exemplo && (
                <div className="p-3 bg-black/25 rounded-xl border border-white/10 mb-2">
                  <p className="text-white/40 text-[10px] font-bold mb-1">EXEMPLO</p>
                  <p className="text-white/80 text-xs italic leading-relaxed">{card.exemplo}</p>
                </div>
              )}
              {card.dica && (
                <div className="p-2.5 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
                  <p className="text-yellow-400 text-[10px] font-bold mb-0.5">💡 DICA</p>
                  <p className="text-white/60 text-xs leading-relaxed">{card.dica}</p>
                </div>
              )}
              {vistos.has(card.id) && (
                <p className="text-emerald-400 text-xs font-bold text-center mt-2">✓ Revisado +5 pts</p>
              )}
            </div>
          </div>

          {/* Nav */}
          <div className="flex items-center gap-3 mt-4">
            <button onClick={() => navegar(-1)}
              className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-white/60 font-bold hover:bg-white/10 transition-all text-sm">
              ← Anterior
            </button>
            <span className="text-white/30 text-sm font-mono w-14 text-center">{idx + 1}/{lista.length}</span>
            <button onClick={() => navegar(1)}
              className="flex-1 py-3 rounded-xl text-white font-bold hover:opacity-90 transition-all text-sm"
              style={{ background: card.cor }}>
              Próximo →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
