import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
    Code2,
    Wand2,
    ArrowRight,
    Lightbulb,
    Zap,
    Sparkles,
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

// Canvas 기반 매트릭스 효과 컴포넌트
const MatrixRain = () => {
	// ================================ ref ================================
    const canvasRef = useRef<HTMLCanvasElement>(null); // Canvas 참조

	// ================================ useEffect ================================
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

		// Canvas 2D 컨텍스트 가져오기
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

		// Canvas 너비와 높이를 윈도우 크기에 맞추기
        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

		// 문자 설정
        const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+";
        const fontSize = 24; 
        const columns = Math.floor(width / fontSize); // 열 개수 계산
        const drops: number[] = [];

        // 초기화
        for (let i = 0; i < columns; i++) {
            drops[i] = Math.random() * -100; // 화면 위에서 랜덤하게 시작
        }

        const draw = () => {
            // 배경을 반투명 검정으로 덮어 잔상 효과 생성
            ctx.fillStyle = "rgba(10, 10, 20, 0.05)";
            ctx.fillRect(0, 0, width, height);

            ctx.fillStyle = "#8b5cf6"; // 보라색 텍스트
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = characters.charAt(Math.floor(Math.random() * characters.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                // 비가 바닥에 닿거나 랜덤하게 초기화 (확률 조절로 줄기 길이 다양화)
                if (drops[i] * fontSize > height && Math.random() > 0.98) {
                    drops[i] = 0;
                }

                drops[i]++;
            }
        };

        const interval = setInterval(draw, 75); // 속도 조절 (33ms -> 75ms로 느리게)

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            // 리사이즈 시 drops 배열 재조정 필요할 수 있으나 간단하게 유지
        };

        window.addEventListener("resize", handleResize);

        return () => {
            clearInterval(interval);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-20" />;
};

// 번역 예시 데이터
const translations = [
    { korean: "불 켜줘", code: "light.turnOn()", icon: Lightbulb },
    { korean: "문 열어", code: "door.open()", icon: Zap },
    { korean: "음악 틀어", code: "music.play()", icon: Sparkles },
    { korean: "알람 맞춰", code: "alarm.set(time)", icon: Zap },
    { korean: "메시지 보내", code: "message.send()", icon: Sparkles },
];

export function DevDefinition() {
    // ===================================== 상태 관리 =====================================
    const [currentIndex, setCurrentIndex] = useState(0); // 현재 인터렉션 인덱스
    const [isTranslating, setIsTranslating] = useState(false); // 인터렉션 상태
    const [showCode, setShowCode] = useState(false); // 코드 표시 상태

	// ================================ 상수 ================================
	const current = translations[currentIndex]; // 현재 인터렉션 데이터

	// ================================ 핸들러  ================================
	// 인터렉션 핸들러
    const handleTranslate = () => {
        if (isTranslating) return;

        setIsTranslating(true);
        setShowCode(false);

        // 번역 애니메이션
        setTimeout(() => {
            setShowCode(true);
            setIsTranslating(false);
        }, 800);
    };

    // 다음 예시 핸들러
    const handleNext = () => {
        setShowCode(false);
        setCurrentIndex((prev) => (prev + 1) % translations.length);
    };

    

    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={3} title="개발자의 정의" />

            {/* 배경 효과 */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 30% 20%, rgba(139,92,246,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(6,182,212,0.06) 0%, transparent 50%)",
                }}
            />

            {/* 뒤에 움직이는 코드 문자열 (매트릭스 효과 - Canvas 사용) */}
            <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none">
                <MatrixRain />
            </div>

            {/* Glowing orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-20"
                style={{
                    background:
                        "radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)",
                    filter: "blur(40px)",
                }}
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.3, 0.2],
                }}
                transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="slide-content text-center relative z-10">
                <div className="slide-header">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-subtitle text-accent-purple"
                    >
                        그래서, 개발자가 뭐하는 사람이냐면요
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="slide-title mb-3"
                    >
                        컴퓨터가 일할 수 있게 번역해주는 사람
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="slide-desc max-w-xl mx-auto"
                    >
                        우리말을 컴퓨터가 알아듣는 언어로 번역해줘요
                    </motion.p>
                </div>

                {/* 인터랙티브 번역 체험 */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="max-w-2xl mx-auto"
                >
                    <div className="p-5 rounded-2xl bg-bg-surface/50 border border-accent-purple/20 backdrop-blur-sm">
                        <p className="label-sm text-text-muted mb-4 font-mono">
                            번역 체험하기
                        </p>

                        <div className="flex items-center justify-center gap-4 lg:gap-6 flex-wrap">
                            {/* 한국어 입력 */}
                            <motion.div
                                key={`korean-${currentIndex}`}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="relative"
                            >
                                <div className="px-5 py-3 rounded-xl bg-accent-gold/10 border border-accent-gold/30 min-w-[140px]">
                                    <p className="label-sm text-accent-gold mb-1 font-mono">
                                        우리말
                                    </p>
                                    <p className="card-title">
                                        "{current.korean}"
                                    </p>
                                </div>
                            </motion.div>

                            {/* 번역 버튼 */}
                            <motion.button
                                onClick={handleTranslate}
                                disabled={isTranslating}
                                whileHover={
                                    !isTranslating ? { scale: 1.1 } : {}
                                }
                                whileTap={!isTranslating ? { scale: 0.95 } : {}}
                                className="relative"
                            >
                                <motion.div
                                    animate={
                                        isTranslating
                                            ? { rotate: 360 }
                                            : { rotate: 0 }
                                    }
                                    transition={{
                                        duration: 0.8,
                                        ease: "easeInOut",
                                    }}
                                    className={`icon-box-lg rounded-full flex items-center justify-center transition-all ${
                                        isTranslating
                                            ? "bg-accent-purple/30 border-accent-purple/50"
                                            : "bg-accent-purple/20 border-accent-purple/40 hover:bg-accent-purple/30"
                                    } border-2`}
                                    style={{
                                        boxShadow: isTranslating
                                            ? "0 0 30px rgba(139,92,246,0.5)"
                                            : "none",
                                    }}
                                >
                                    <Wand2 className="w-6 h-6 text-accent-purple" />
                                </motion.div>
                                {!showCode && !isTranslating && (
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="absolute -bottom-5 left-1/2 -translate-x-1/2 label-sm text-text-muted whitespace-nowrap"
                                    >
                                        클릭!
                                    </motion.p>
                                )}
                            </motion.button>

                            {/* 코드 결과 */}
                            <AnimatePresence mode="wait">
                                {showCode ? (
                                    <motion.div
                                        key={`code-${currentIndex}`}
                                        initial={{
                                            opacity: 0,
                                            x: 20,
                                            scale: 0.9,
                                        }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: 20, scale: 0.9 }}
                                        className="relative"
                                    >
                                        <div className="px-5 py-3 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 min-w-[160px]">
                                            <p className="label-sm text-accent-cyan mb-1 font-mono">
                                                코드
                                            </p>
                                            <p className="code-text font-bold text-accent-cyan">
                                                {current.code}
                                            </p>
                                        </div>
                                        {/* 성공 파티클 */}
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: [0, 1.5, 0] }}
                                            transition={{ duration: 0.5 }}
                                            className="absolute inset-0 rounded-xl border-2 border-accent-cyan/50"
                                        />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 0.5 }}
                                        className="px-5 py-3 rounded-xl bg-bg-elevated/50 border border-white/10 min-w-[160px]"
                                    >
                                        <p className="label-sm text-text-muted mb-1 font-mono">
                                            코드
                                        </p>
                                        <p className="code-text text-text-muted">
                                            ???
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* 다른 예시 버튼 */}
                        <motion.button
                            onClick={handleNext}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="mt-5 flex items-center gap-2 mx-auto btn-secondary bg-bg-elevated/50 border border-white/10 text-text-muted hover:text-text-dim hover:border-white/20 transition-all"
                        >
                            다른 예시 보기
                            <ArrowRight size={14} />
                        </motion.button>

                        {/* 예시 인디케이터 */}
                        <div className="flex justify-center gap-2 mt-3">
                            {translations.map((_, i) => (
                                <motion.div
                                    key={i}
                                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                                        i === currentIndex
                                            ? "bg-accent-purple"
                                            : "bg-white/20"
                                    }`}
                                    animate={
                                        i === currentIndex
                                            ? { scale: [1, 1.3, 1] }
                                            : {}
                                    }
                                    transition={{
                                        duration: 1,
                                        repeat: Infinity,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* 핵심 메시지 */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-6 flex items-center justify-center"
                >
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-bg-surface/50 border border-white/10">
                        <Code2 className="w-4 h-4 text-accent-purple" />
                        <span className="hint-text">
                            코드 = 컴퓨터가 이해하는 언어
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
