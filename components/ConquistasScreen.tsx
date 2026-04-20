"use client";
import { Screen, GameState } from "../page";
import { badges } from "../data/gameData";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
}

export default function ConquistasScreen({ gameState, onNavigate }: Props) {
  const pct = Math.round((gameState.badges.length / badges.length) * 100);

  return (
    <div className="min-h-screen bg-[#07090f] px-4 py-6">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => onNavigate("home")} className="text-white/50 hover:text-white text-2xl">←</button>
          <div>
            <h1 className="text-2xl font-black text-white">Conquistas</h1>
            <p className="text-white/40 text-sm">{gameState.badges.length}/{badges.length} desbloqueadas</p>
          </div>
        </div>

        <div className="p-5 bg-gradient-to-br from-yellow-500/10 to-emerald-500/5 border border-yellow-500/20 rounded-2xl mb-5">
          <div className="flex justify-between mb-2">
            <span className="text-white font-bold text-sm">Progresso Total</span>
            <span className="text-yellow-400 font-black">{pct}%</span>
          </div>
          <div className="bg-black/30 rounded-full h-2.5 mb-3">
            <div className="h-2.5 rounded-full bg-gradient-to-r from-yellow-500 to-emerald-500 transition-all"
              style={{ width: `${pct}%` }} />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div><div className="text-yellow-400 font-black text-base">{gameState.pontos}</div><div className="text-white/30">pontos</div></div>
            <div><div className="text-blue-400 font-black text-base">{gameState.flashcardsVistos.length}/15</div><div className="text-white/30">flashcards</div></div>
            <div><div className="text-violet-400 font-black text-base">{gameState.debasteExplorados.length}/3</div><div className="text-white/30">debates</div></div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {badges.map(badge => {
            const desbloqueado = gameState.badges.includes(badge.id);
            return (
              <div key={badge.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                desbloqueado ? "bg-yellow-500/10 border-yellow-500/25" : "bg-white/[0.03] border-white/[0.06]"
              }`}>
                <span className={`text-3xl ${desbloqueado ? "" : "grayscale opacity-25"}`}>{badge.emoji}</span>
                <div className="flex-1">
                  <div className={`font-bold text-sm ${desbloqueado ? "text-white" : "text-white/25"}`}>{badge.nome}</div>
                  <div className={`text-xs ${desbloqueado ? "text-white/45" : "text-white/15"}`}>
                    {desbloqueado ? badge.descricao : "???"}
                  </div>
                </div>
                {desbloqueado && (
                  <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-black text-xs font-black">✓</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
