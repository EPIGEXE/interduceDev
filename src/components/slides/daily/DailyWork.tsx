import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
    Terminal,
    Search,
    Zap,
    Sun,
    Lightbulb,
    Bug,
    CheckCircle,
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

// 버그 찾기 미니게임 - 개발자의 디버깅 과정을 체험
const bugLines = [
    { id: 1, code: "function calculate(a, b) {", hasBug: false },
    { id: 2, code: "  const result = a + b;", hasBug: false },
    {
        id: 3,
        code: "  return reslt;  // 오타!",
        hasBug: true,
        fix: "  return result;",
    },
    { id: 4, code: "}", hasBug: false },
];

export function DailyWork() {
    // ================================ 상태 관리 ================================
    const [gameStarted, setGameStarted] = useState(false); // 게임 시작 상태
    const [foundBug, setFoundBug] = useState(false); // 버그 찾기 상태
    const [clickedLines, setClickedLines] = useState<number[]>([]); // 클릭한 줄 상태
    const [showCelebration, setShowCelebration] = useState(false); // 축하 효과 상태
    const [particles, setParticles] = useState<{id: number, x: number, y: number, rotate: number, scale: number, color: string, shape: string}[]>([]); // 파티클 상태

    // ================================ 핸들러 ================================
    // 줄 클릭 핸들러
    const handleLineClick = (lineId: number, hasBug: boolean) => {
        if (foundBug) return;

        setClickedLines((prev) => [...prev, lineId]);

        if (hasBug) {
            setFoundBug(true);
            
            // 폭죽 파티클 생성 (색종이 조각)
            const newParticles = Array.from({ length: 50 }).map((_, i) => ({
                id: Date.now() + i,
                x: (Math.random() - 0.5) * 600, // 넓게 퍼짐
                y: -100 - Math.random() * 300, // 위로 솟구침
                rotate: Math.random() * 360,
                scale: 0.5 + Math.random() * 1,
                color: ["#8b5cf6", "#06b6d4", "#f59e0b", "#ef4444", "#10b981"][Math.floor(Math.random() * 5)],
                shape: Math.random() > 0.5 ? 'circle' : 'square' // 원형과 사각형 섞음
            }));
            setParticles(newParticles);
            
            setTimeout(() => setShowCelebration(true), 100); // 즉시 실행에 가깝게
        }
    };

    // 게임 초기화
    const resetGame = () => {
        setGameStarted(false);
        setFoundBug(false);
        setClickedLines([]);
        setShowCelebration(false);
    };

    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={4} title="업무" />

            {/* 업무 효과 */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 0%, rgba(6,182,212,0.08) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(6,182,212,0.05) 0%, transparent 40%)",
                }}
            />

            {/* 축하 효과 (폭죽) */}
            <AnimatePresence>
                {showCelebration && (
                    <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-50 pb-20">
                        {particles.map((particle) => (
                            <motion.div
                                key={particle.id}
                                initial={{
                                    opacity: 1,
                                    y: 0,
                                    x: 0,
                                    rotate: 0,
                                    scale: 0
                                }}
                                animate={{
                                    opacity: [1, 1, 0],
                                    y: [0, particle.y, particle.y + 200], // 위로 솟구쳤다 아래로 떨어짐
                                    x: particle.x,
                                    rotate: particle.rotate + 720, // 빙글빙글 회전
                                    scale: particle.scale
                                }}
                                transition={{ 
                                    duration: 2.5,
                                    ease: [0.25, 0.1, 0.25, 1], // 솟구칠 땐 빠르고 떨어질 땐 천천히
                                    times: [0, 0.4, 1] 
                                }}
                                className={`absolute w-3 h-3 ${particle.shape === 'circle' ? 'rounded-full' : 'rounded-sm'}`}
                                style={{
                                    backgroundColor: particle.color,
                                    boxShadow: `0 0 10px ${particle.color}`
                                }}
                            />
                        ))}
                    </div>
                )}
            </AnimatePresence>

            <div className="slide-content relative z-10">
                <div className="slide-header">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="icon-box-lg mx-auto mb-3 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.2)]"
                    >
                        <Sun className="text-accent-cyan" strokeWidth={1.5} />
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="slide-subtitle text-accent-cyan"
                    >
                        PM 11:00 - 18:00
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="slide-title mb-2"
                    >
                        낮: 집중의 시간
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-desc"
                    >
                        개발자의 하루 중 가장 많은 시간을 차지하는 것은 바로...
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    {/* Left: Explanation cards */}
                    <div className="space-y-4">
                        {[
                            {
                                icon: Terminal,
                                title: "코드 작성",
                                desc: "새로운 기능을 만들어요",
                                color: "cyan",
                            },
                            {
                                icon: Search,
                                title: "버그 찾기",
                                desc: "왜 안 되지? 원인을 추적해요",
                                color: "purple",
                            },
                            {
                                icon: Zap,
                                title: "문제 해결",
                                desc: "해결했을 때의 쾌감!",
                                color: "gold",
                            },
                        ].map((item, index) => {
                            const Icon = item.icon;
                            const colorClasses = {
                                cyan: "border-accent-cyan/30 text-accent-cyan",
                                purple: "border-accent-purple/30 text-accent-purple",
                                gold: "border-accent-gold/30 text-accent-gold",
                            };

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                    whileHover={{ x: 10 }}
                                    className={`flex items-center gap-4 p-4 rounded-xl bg-bg-surface/50 border ${
                                        colorClasses[
                                            item.color as keyof typeof colorClasses
                                        ]
                                    } backdrop-blur-sm cursor-pointer`}
                                >
                                    <div
                                        className={`icon-box-md rounded-lg bg-bg-elevated flex items-center justify-center ${
                                            colorClasses[
                                                item.color as keyof typeof colorClasses
                                            ]
                                        }`}
                                    >
                                        <Icon strokeWidth={1.5} />
                                    </div>
                                    <div>
                                        <h3 className="card-title">
                                            {item.title}
                                        </h3>
                                        <p className="card-text">{item.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Right: Interactive Bug Finding Game */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="rounded-xl overflow-hidden border border-accent-purple/30 shadow-[0_0_40px_rgba(139,92,246,0.15)]"
                    >
                        <div className="bg-bg-elevated px-4 py-3 flex items-center justify-between border-b border-accent-purple/20">
                            <div className="flex items-center gap-2">
                                <Bug className="w-4 h-4 text-accent-purple" />
                                <span className="label-sm text-text-dim">
                                    버그 찾기 체험
                                </span>
                            </div>
                            {gameStarted && (
                                <motion.button
                                    onClick={resetGame}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="label-sm text-text-muted hover:text-text-dim"
                                >
                                    다시하기
                                </motion.button>
                            )}
                        </div>

                        <div className="bg-bg-surface p-6 min-h-[250px]">
                            {!gameStarted ? (
                                <div className="h-full flex flex-col items-center justify-center gap-4">
                                    <p className="card-text text-center">
                                        개발자처럼 코드에서 버그를 찾아보세요!
                                    </p>
                                    <motion.button
                                        onClick={() => setGameStarted(true)}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="btn-primary flex items-center gap-2 bg-accent-purple/20 border border-accent-purple/30 text-accent-purple hover:bg-accent-purple/30 transition-all"
                                    >
                                        <Search size={18} />
                                        <span className="font-medium">
                                            버그 찾기 시작
                                        </span>
                                    </motion.button>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <p className="label-sm text-text-muted mb-4">
                                        {foundBug
                                            ? "버그를 찾았어요!"
                                            : "버그가 있는 줄을 클릭하세요"}
                                    </p>

                                    {bugLines.map((line) => {
                                        const isClicked = clickedLines.includes(
                                            line.id
                                        );
                                        const isFixed = foundBug && line.hasBug;

                                        return (
                                            <motion.div
                                                key={line.id}
                                                onClick={() =>
                                                    handleLineClick(
                                                        line.id,
                                                        line.hasBug
                                                    )
                                                }
                                                whileHover={
                                                    !foundBug
                                                        ? {
                                                              backgroundColor:
                                                                  "rgba(139,92,246,0.1)",
                                                          }
                                                        : {}
                                                }
                                                className={`p-2 rounded cursor-pointer transition-all flex items-center gap-2 ${
                                                    isFixed
                                                        ? "bg-green-500/20 border border-green-500/30"
                                                        : isClicked &&
                                                          !line.hasBug
                                                        ? "bg-red-500/10 border border-red-500/20"
                                                        : "hover:bg-accent-purple/10"
                                                }`}
                                            >
                                                <span className="code-text text-text-muted w-4">
                                                    {line.id}
                                                </span>
                                                <span
                                                    className={`code-text ${
                                                        isFixed
                                                            ? "text-green-400"
                                                            : "text-accent-cyan"
                                                    }`}
                                                >
                                                    {isFixed
                                                        ? line.fix
                                                        : line.code}
                                                </span>
                                                {isFixed && (
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                    >
                                                        <CheckCircle className="w-4 h-4 text-green-400 ml-auto" />
                                                    </motion.div>
                                                )}
                                            </motion.div>
                                        );
                                    })}

                                    {foundBug && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="mt-4 p-3 rounded-lg bg-accent-gold/10 border border-accent-gold/30"
                                        >
                                            <p className="label-sm text-accent-gold">
                                                축하해요!{" "}
                                                <span className="font-bold">
                                                    reslt → result
                                                </span>{" "}
                                                오타를 찾았어요.
                                                <br />
                                                이런 작은 실수가 프로그램을
                                                멈추게 해요.
                                            </p>
                                        </motion.div>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Key insight */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-8 text-center"
                >
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="inline-flex items-center gap-4 p-5 bg-bg-surface/50 rounded-2xl border border-accent-cyan/20"
                    >
                        <Lightbulb
                            className="w-6 h-6 text-accent-gold"
                            strokeWidth={1.5}
                        />
                        <div className="text-left">
                            <p className="card-title">
                                개발의 대부분은{" "}
                                <span className="text-accent-purple">
                                    "문제 해결"
                                </span>
                                이에요
                            </p>
                            <p className="hint-text">
                                타이핑보다 왜 안 되는지 고민하는 시간이 더
                                많아요
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
