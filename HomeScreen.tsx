"use client";
import { Screen, GameState } from "../page";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
}

const menu = [
  { tela: "modulos" as Screen, emoji: "📚", label: "Módulos de Conteúdo", desc: "7 temas explicados", cor: "#F59E0B", bg: "from-yellow-600/20 to-yellow-900/5", border: "border-yellow-500/20" },
  { tela: "flashcards" as Screen, emoji: "🃏", label: "Flashcards", desc: "Operadores, porquês e termos", cor: "#3B82F6", bg: "from-blue-600/20 to-blue-900/5", border: "border-blue-500/20" },
  { tela: "quiz" as Screen, emoji: "✏️", label: "Quiz Gramatical", desc: "22 questões com contexto", cor: "#10B981", bg: "from-emerald-600/20 to-emerald-900/5", border: "border-emerald-500/20" },
  { tela: "debate" as Screen, emoji: "⚖️", label: "Arena de Debates", desc: "3 temas polêmicos", cor: "#8B5CF6", bg: "from-violet-600/20 to-violet-900/5", border: "border-violet-500/20" },
  { tela: "texto" as Screen, emoji: "📰", label: "Exercícios de Texto", desc: "Leitura e interpretação", cor: "#06B6D4", bg: "from-cyan-600/20 to-cyan-900/5", border: "border-cyan-500/20" },
  { tela: "conquistas" as Screen, emoji: "🏆", label: "Conquistas", desc: "Seus badges e progresso", cor: "#EC4899", bg: "from-pink-600/20 to-pink-900/5", border: "border-pink-500/20" },
];

export default function HomeScreen({ gameState, onNavigate }: Props) {
  const total = gameState.flashcardsVistos.length + (gameState.quizCompleto ? 10 : 0) + gameState.debasteExplorados.length * 3;
  const progressoPct = Math.min(100, Math.round(total / 0.58));

  return (
    <div className="min-h-screen bg-[#07090f] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-yellow-500/6 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-blue-500/6 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-10 w-48 h-48 bg-violet-500/6 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-4 pt-10 pb-8">
        {/* Hero */}
        <div className="text-center mb-7">
          <div className="text-6xl mb-3">✍️</div>
          <h1 className="text-4xl font-black text-white leading-tight">
            LÍNGUA<br />
            <span className="text-yellow-400">PORTUGUESA</span>
          </h1>
          <p className="text-white/40 mt-2 text-xs tracking-widest uppercase">
            Argumentação • Gramática • Interpretação
          </p>
        </div>

        {/* Progress */}
        <div className="mb-5 p-4 bg-white/[0.04] rounded-2xl border border-white/[0.07]">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-white/50">Progresso geral</span>
            <span className="text-yellow-400 font-bold">{progressoPct}%</span>
          </div>
          <div className="bg-black/40 rounded-full h-2 mb-3">
            <div className="h-2 rounded-full bg-gradient-to-r from-yellow-500 to-emerald-500 transition-all duration-700"
              style={{ width: `${progressoPct}%` }} />
          </div>
          <div className="flex justify-between text-xs text-white/30">
            <span>⭐ {gameState.pontos} pontos</span>
            <span>🃏 {gameState.flashcardsVistos.length}/15 cards</span>
            <span>🏆 {gameState.badges.length}/8 badges</span>
          </div>
        </div>

        {/* Menu */}
        <div className="grid grid-cols-2 gap-3">
          {menu.map(item => (
            <button key={item.tela} onClick={() => onNavigate(item.tela)}
              className={`p-4 rounded-2xl border bg-gradient-to-br ${item.bg} ${item.border} text-left hover:scale-[1.03] hover:brightness-110 transition-all duration-200`}>
              <div className="text-3xl mb-2">{item.emoji}</div>
              <div className="text-white font-bold text-sm leading-tight">{item.label}</div>
              <div className="text-white/40 text-xs mt-0.5">{item.desc}</div>
              {item.tela === "quiz" && gameState.quizCompleto && (
                <div className="mt-1 text-xs font-bold" style={{ color: item.cor }}>
                  Último: {gameState.ultimaPontuacaoQuiz}%
                </div>
              )}
            </button>
          ))}
        </div>

        <p className="text-center text-white/15 text-xs mt-6">
          Ensino Médio • Língua Portuguesa • Redação e Gramática
        </p>
      </div>
    </div>
  );
}
