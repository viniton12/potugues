"use client";
import { useState, useEffect } from "react";
import { Screen, GameState } from "../page";
import { quizPerguntas, modulos } from "../data/gameData";

interface Props {
  gameState: GameState;
  onNavigate: (tela: Screen) => void;
  onUpdateState: (e: Partial<GameState>) => void;
}

type Phase = "intro" | "question" | "feedback" | "result";

export default function QuizScreen({ gameState, onNavigate, onUpdateState }: Props) {
  const [fase, setFase] = useState<Phase>("intro");
  const [filtroMod, setFiltroMod] = useState("todos");
  const [perguntas] = useState(() => [...quizPerguntas].sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [sel, setSel] = useState<number | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [tempo, setTempo] = useState(25);
  const [timerAtivo, setTimerAtivo] = useState(false);
  const [acertosPorMod, setAcertosPorMod] = useState<Record<string, number>>({});

  const lista = filtroMod === "todos" ? perguntas : perguntas.filter(p => p.moduloId === filtroMod);
  const pergunta = lista[idx];

  useEffect(() => {
    if (!timerAtivo || fase !== "question") return;
    if (tempo <= 0) { handleResposta(-1); return; }
    const t = setTimeout(() => setTempo(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [tempo, timerAtivo, fase]);

  const iniciar = () => {
    setIdx(0); setAcertos(0); setSel(null); setAcertosPorMod({});
    setFase("question"); setTempo(25); setTimerAtivo(true);
  };

  const handleResposta = (i: number) => {
    if (sel !== null) return;
    setTimerAtivo(false);
    setSel(i);
    const correto = i === pergunta.resposta;
    if (correto) {
      setAcertos(a => a + 1);
      setAcertosPorMod(prev => ({ ...prev, [pergunta.moduloId]: (prev[pergunta.moduloId] ?? 0) + 1 }));
    }
    setFase("feedback");
  };

  const proxima = () => {
    if (idx + 1 >= lista.length) { finalizar(); return; }
    setIdx(i => i + 1); setSel(null); setFase("question"); setTempo(25); setTimerAtivo(true);
  };

  const finalizar = () => {
    const pct = Math.round((acertos / lista.length) * 100);
    const novosBadges = [...gameState.badges];
    if (!novosBadges.includes("primeiro-acerto") && acertos >= 1) novosBadges.push("primeiro-acerto");
    if (pct >= 70 && !novosBadges.includes("quiz-70")) novosBadges.push("quiz-70");
    if (pct >= 90 && !novosBadges.includes("quiz-90")) novosBadges.push("quiz-90");
    // Check module-specific badges
    const pq = quizPerguntas.filter(q => q.moduloId === "porques");
    const allPq = pq.every(q => acertosPorMod["porques"] && acertosPorMod["porques"] >= pq.length);
    if (allPq && !novosBadges.includes("porques-ok")) novosBadges.push("porques-ok");
    onUpdateState({ pontos: gameState.pontos + acertos * 10, badges: novosBadges, quizCompleto: true, ultimaPontuacaoQuiz: pct });
    setFase("result");
  };

  const modulo = pergunta ? modulos.find(m => m.id === pergunta.moduloId) : null;

  if (fase === "intro") return (
    <div className="min-h-screen bg-[#07090f] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="text-7xl mb-3">✏️</div>
        <h1 className="text-3xl font-black text-white mb-1">Quiz Gramatical</h1>
        <p className="text-white/40 mb-5">Questões com contexto real • 25s por pergunta</p>

        <div className="mb-5">
          <p className="text-white/40 text-xs mb-2 font-bold uppercase tracking-wider">Filtrar por módulo</p>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setFiltroMod("todos")}
              className={`py-2 rounded-xl text-sm font-bold transition-all ${filtroMod === "todos" ? "bg-white text-black" : "bg-white/5 text-white/50 border border-white/10"}`}>
              📚 Todos ({quizPerguntas.length})
            </button>
            {modulos.map(m => {
              const count = quizPerguntas.filter(q => q.moduloId === m.id).length;
              if (count === 0) return null;
              return (
                <button key={m.id} onClick={() => setFiltroMod(m.id)}
                  className={`py-2 rounded-xl text-xs font-bold transition-all ${filtroMod === m.id ? "text-black" : "bg-white/5 text-white/50 border border-white/10"}`}
                  style={filtroMod === m.id ? { background: m.cor } : {}}>
                  {m.emoji} {m.titulo.split("&")[0].trim()} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {gameState.quizCompleto && (
          <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/25 rounded-xl">
            <p className="text-yellow-400 text-sm font-bold">Último: {gameState.ultimaPontuacaoQuiz}%</p>
          </div>
        )}

        <button onClick={iniciar} className="w-full py-4 rounded-2xl text-white font-black text-lg hover:opacity-90 hover:scale-105 transition-all"
          style={{ background: "linear-gradient(135deg, #F59E0B, #10B981)" }}>
          Começar! ✏️
        </button>
        <button onClick={() => onNavigate("home")} className="w-full py-3 mt-2 text-white/30 hover:text-white/50 transition-colors">← Voltar</button>
      </div>
    </div>
  );

  if (fase === "result") {
    const pct = Math.round((acertos / lista.length) * 100);
    const m = pct >= 90 ? "🏆" : pct >= 70 ? "🥈" : "📖";
    return (
      <div className="min-h-screen bg-[#07090f] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="text-8xl mb-3">{m}</div>
          <h1 className="text-4xl font-black text-white mb-1">{pct}%</h1>
          <p className="text-white/50 mb-1">{acertos}/{lista.length} acertos</p>
          <p className="text-emerald-400 font-bold mb-6">+{acertos * 10} pontos</p>
          <div className="flex gap-3">
            <button onClick={iniciar} className="flex-1 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/15">🔄 Tentar Novamente</button>
            <button onClick={() => onNavigate("home")} className="flex-1 py-4 rounded-2xl text-white font-bold"
              style={{ background: "linear-gradient(135deg, #F59E0B, #10B981)" }}>🏠 Início</button>
          </div>
        </div>
      </div>
    );
  }

  const prog = ((idx + 1) / lista.length) * 100;
  const difCor = pergunta.dificuldade === "facil" ? "text-emerald-400 bg-emerald-500/15" : pergunta.dificuldade === "medio" ? "text-yellow-400 bg-yellow-500/15" : "text-red-400 bg-red-500/15";

  return (
    <div className="min-h-screen bg-[#07090f] px-4 py-5">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => onNavigate("home")} className="text-white/30 hover:text-white text-lg">✕</button>
          <div className="flex-1 bg-white/10 rounded-full h-2">
            <div className="h-2 rounded-full transition-all duration-500 bg-gradient-to-r from-yellow-500 to-emerald-500" style={{ width: `${prog}%` }} />
          </div>
          <span className="text-white/40 text-sm font-mono">{idx + 1}/{lista.length}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 border border-white/10 ${tempo <= 5 ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-white/5 text-white/50"}`}>
            ⏱️ {tempo}s
          </div>
          {modulo && (
            <span className="text-xs px-2 py-1 rounded-full font-bold"
              style={{ background: `${modulo.cor}20`, color: modulo.cor }}>
              {modulo.emoji} {modulo.titulo.split(" ")[0]}
            </span>
          )}
          <span className={`text-xs px-2 py-1 rounded-full font-bold ${difCor}`}>
            {pergunta.dificuldade === "facil" ? "⭐ Fácil" : pergunta.dificuldade === "medio" ? "⭐⭐ Médio" : "⭐⭐⭐ Difícil"}
          </span>
        </div>

        {/* Context box */}
        {pergunta.contexto && (
          <div className="p-3 bg-white/[0.04] border border-white/10 rounded-xl mb-3">
            <p className="text-white/40 text-[10px] font-bold mb-1 uppercase tracking-wider">Contexto</p>
            <p className="text-white/75 text-sm italic leading-relaxed">{pergunta.contexto}</p>
          </div>
        )}

        <div className="p-4 bg-white/[0.04] border border-white/10 rounded-2xl mb-4">
          <p className="text-white font-bold text-base leading-relaxed">{pergunta.enunciado}</p>
        </div>

        <div className="flex flex-col gap-2.5 mb-4">
          {pergunta.opcoes.map((op, i) => {
            let cls = "bg-white/[0.04] border-white/10 text-white hover:bg-white/10";
            if (fase === "feedback") {
              if (i === pergunta.resposta) cls = "bg-emerald-500/20 border-emerald-500 text-emerald-300";
              else if (i === sel && i !== pergunta.resposta) cls = "bg-red-500/20 border-red-500 text-red-300";
              else cls = "bg-white/[0.02] border-white/5 text-white/30";
            }
            return (
              <button key={i} onClick={() => fase === "question" && handleResposta(i)}
                disabled={fase === "feedback"}
                className={`p-3.5 rounded-xl border text-left text-sm font-medium transition-all ${cls} ${fase === "question" ? "hover:scale-[1.01]" : ""}`}>
                <span className="text-white/30 font-mono text-xs mr-2">{["A", "B", "C", "D"][i]}</span>
                {op}
                {fase === "feedback" && i === pergunta.resposta && " ✓"}
                {fase === "feedback" && i === sel && i !== pergunta.resposta && " ✗"}
              </button>
            );
          })}
        </div>

        {fase === "feedback" && (
          <>
            <div className={`p-4 rounded-2xl mb-4 border ${sel === pergunta.resposta ? "bg-emerald-500/10 border-emerald-500/30" : "bg-orange-500/10 border-orange-500/30"}`}>
              <div className="flex gap-2">
                <span className="text-xl">{sel === pergunta.resposta ? "🎉" : sel === -1 ? "⏰" : "💡"}</span>
                <div>
                  <p className={`font-bold text-sm mb-1 ${sel === pergunta.resposta ? "text-emerald-400" : "text-orange-400"}`}>
                    {sel === pergunta.resposta ? "Correto!" : sel === -1 ? "Tempo esgotado!" : "Veja a explicação:"}
                  </p>
                  <p className="text-white/65 text-sm leading-relaxed">{pergunta.explicacao}</p>
                </div>
              </div>
            </div>
            <button onClick={proxima} className="w-full py-4 rounded-2xl text-white font-black hover:opacity-90 transition-all"
              style={{ background: "linear-gradient(135deg, #F59E0B, #10B981)" }}>
              {idx + 1 >= lista.length ? "Ver Resultado 🏆" : "Próxima →"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
