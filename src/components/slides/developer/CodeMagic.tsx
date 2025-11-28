import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Sparkles, Play, RotateCcw, Type, Palette, Move } from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";
import { ColorBox } from "../../feature/CodeMagic/ColorBox";
import { DraggableBox } from "../../feature/CodeMagic/DraggableBox";

// 사용자가 직접 코드를 "작성"하고 결과를 보는 인터랙티브 데모
const codeExamples = [
    {
        id: "button",
        label: "버튼 만들기",
        code: ["<button>", "  클릭하세요!", "</button>"],
        result: "button",
    },
    {
        id: "color",
        label: "색상 바꾸기",
        code: ['<div style="', "  background: purple", '"/>'],
        result: "color",
    },
    {
        id: "animation",
        label: "움직이게 하기",
        code: ['<div animate="', "  bounce", '"/>'],
        result: "animation",
    },
];

export function CodeMagic() {
    // ================================ 상태 관리 ================================
    const [selectedExample, setSelectedExample] = useState(0); // 선택 예시
    const [isTyping, setIsTyping] = useState(false); // 입력 상태
    const [typedLines, setTypedLines] = useState<string[]>([]); // 입력 줄
    const [showResult, setShowResult] = useState(false); // 결과 표시
    const [clickCount, setClickCount] = useState(0); // 클릭 횟수

    // ================================ 상수 ================================
    const currentExample = codeExamples[selectedExample]; // 현재 예시

    // ================================ 핸들러 ================================
    // 입력 시작
    const handleStartTyping = () => {
        if (isTyping) return;

        setIsTyping(true);
        setTypedLines([]);
        setShowResult(false);
        setClickCount(0);

        currentExample.code.forEach((line, index) => {
            setTimeout(() => {
                setTypedLines((prev) => [...prev, line]);
                if (index === currentExample.code.length - 1) {
                    setTimeout(() => {
                        setShowResult(true);
                        setIsTyping(false);
                    }, 400);
                }
            }, (index + 1) * 500);
        });
    };

    // 초기화
    const handleReset = () => {
        setTypedLines([]);
        setShowResult(false);
        setIsTyping(false);
        setClickCount(0);
    };

    // 예시 선택
    const handleSelectExample = (index: number) => {
        if (isTyping) return;
        setSelectedExample(index);
        handleReset();
    };

    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={3} title="코드 마법" />

            {/* 배경 효과 */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 30% 50%, rgba(139,92,246,0.06) 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, rgba(6,182,212,0.06) 0%, transparent 50%)",
                }}
            />

            <div className="slide-content relative z-10">
                <div className="slide-header">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="slide-subtitle text-accent-purple"
                    >
                        직접 해보세요!
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="slide-title mb-2"
                    >
                        코드가 마법이 되는 순간
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-desc"
                    >
                        버튼을 눌러 코드가 결과물이 되는 과정을 직접
                        확인해보세요
                    </motion.p>
                </div>

                {/* Example selector - 사용자가 선택 가능 */}
                <div className="flex justify-center gap-3 mb-6">
                    {codeExamples.map((example, index) => {
                        const icons = [Type, Palette, Move];
                        const Icon = icons[index];
                        return (
                            <motion.button
                                key={example.id}
                                onClick={() => handleSelectExample(index)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={`btn-secondary flex items-center gap-2 border transition-all ${
                                    selectedExample === index
                                        ? "bg-accent-purple/20 border-accent-purple/50 text-accent-purple"
                                        : "bg-bg-surface/50 border-white/10 text-text-dim hover:border-accent-purple/30"
                                }`}
                            >
                                <Icon size={16} />
                                <span className="label-sm">
                                    {example.label}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    {/* 코드 에디터 */}
                    <motion.div
                        layout
                        className="rounded-xl overflow-hidden border border-accent-purple/30 shadow-[0_0_40px_rgba(139,92,246,0.15)]"
                    >
                        {/* 에디터 헤더 */}
                        <div className="bg-bg-elevated px-4 py-3 flex items-center justify-between border-b border-accent-purple/20">
                            <div className="flex items-center gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                </div>
                                <span className="label-sm text-text-muted ml-4 font-mono">
                                    magic.code
                                </span>
                            </div>
                            <motion.button
                                onClick={handleReset}
                                whileHover={{ scale: 1.1, rotate: -180 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-1.5 rounded-md hover:bg-white/5 text-text-muted hover:text-text-dim transition-colors"
                            >
                                <RotateCcw size={14} />
                            </motion.button>
                        </div>

                        {/* 코드 콘텐츠 */}
                        <div className="bg-bg-surface p-6 min-h-[200px]">
                            <AnimatePresence mode="wait">
                                {typedLines.map((line, index) => (
                                    <motion.div
                                        key={`${selectedExample}-${index}`}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className={`code-text ${
                                            index === 1
                                                ? "text-accent-cyan pl-4"
                                                : "text-accent-purple"
                                        }`}
                                    >
                                        {line}
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {(isTyping || typedLines.length > 0) &&
                                !showResult && (
                                    <motion.span
                                        animate={{ opacity: [1, 0] }}
                                        transition={{
                                            duration: 0.5,
                                            repeat: Infinity,
                                        }}
                                        className="inline-block w-2 h-5 bg-accent-cyan ml-1"
                                    />
                                )}

                            {/* 재생 버튼 */}
                            {typedLines.length === 0 && !isTyping && (
                                <motion.button
                                    onClick={handleStartTyping}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn-primary flex items-center gap-3 bg-accent-purple/20 border border-accent-purple/30 text-accent-purple hover:bg-accent-purple/30 transition-all mx-auto mt-12"
                                >
                                    <Play size={20} />
                                    <span className="font-medium">
                                        코드 작성 시작
                                    </span>
                                </motion.button>
                            )}
                        </div>
                    </motion.div>

                    {/* 결과 미리보기 */}
                    <motion.div
                        layout
                        className="rounded-xl overflow-hidden border border-accent-cyan/30 shadow-[0_0_40px_rgba(6,182,212,0.15)]"
                    >
                        {/* 브라우저 헤더 */}
                        <div className="bg-bg-elevated px-4 py-3 flex items-center gap-4 border-b border-accent-cyan/20">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                            </div>
                            <div className="flex-1 bg-bg-surface rounded-md px-3 py-1 label-sm text-text-muted font-mono">
                                결과 미리보기
                            </div>
                        </div>

                        {/* 미리보기 콘텐츠 */}
                        <div className="bg-bg-surface p-12 min-h-[200px] flex items-center justify-center">
                            <AnimatePresence mode="wait">
                                {showResult ? (
                                    <motion.div
                                        key={currentExample.id}
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0, opacity: 0 }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 300,
                                        }}
                                    >
                                        {/* 버튼 결과 - 클릭 가능! */}
                                        {currentExample.result === "button" && (
                                            <motion.button
                                                onClick={() =>
                                                    setClickCount((c) => c + 1)
                                                }
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className="relative px-8 py-4 rounded-lg font-bold text-xl text-text-bright overflow-hidden"
                                                style={{
                                                    background:
                                                        "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)",
                                                    boxShadow:
                                                        "0 0 30px rgba(139,92,246,0.4)",
                                                }}
                                            >
                                                <span className="relative z-10">
                                                    {clickCount > 0
                                                        ? `${clickCount}번 클릭됨!`
                                                        : "클릭하세요!"}
                                                </span>
                                                {clickCount > 0 && (
                                                    <motion.div
                                                        key={clickCount}
                                                        initial={{ scale: 0 }}
                                                        animate={{
                                                            scale: 2,
                                                            opacity: 0,
                                                        }}
                                                        className="absolute inset-0 bg-white/30 rounded-lg"
                                                    />
                                                )}
                                            </motion.button>
                                        )}

                                        {/* 색상 결과 - 클릭하면 색 변경 */}
                                        {currentExample.result === "color" && (
                                            <ColorBox />
                                        )}

                                        {/* 애니메이션 결과 - 드래그 가능 */}
                                        {currentExample.result ===
                                            "animation" && <DraggableBox />}
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="card-text text-text-muted/50 flex items-center gap-2"
                                    >
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{
                                                duration: 3,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                        >
                                            <Sparkles className="w-5 h-5" />
                                        </motion.div>
                                        {isTyping
                                            ? "마법이 일어나는 중..."
                                            : "코드를 작성하면 여기에 나타나요"}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="hint-text text-center mt-6"
                >
                    결과물을 클릭하거나 드래그해서 인터랙션을 확인해보세요
                </motion.p>
            </div>
        </section>
    );
}
