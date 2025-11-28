import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { ChevronDown, Sparkles } from "lucide-react";
import { siteContent } from "../../data/content";

interface HeroSlideProps {
    onNext?: () => void;
}

// 히어로 슬라이드 컴포넌트
export function HeroSlide({ onNext }: HeroSlideProps) {
    const { hero } = siteContent;

    return (
        <section className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-bg-deep">
            {/* 그라데이션 오브 */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
                    }}
                    animate={{
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)",
                    }}
                    animate={{
                        x: [0, -40, 0],
                        y: [0, 40, 0],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            {/* 그리드 패턴 */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(139,92,246,0.5) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(139,92,246,0.5) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                }}
            />

            {/* 콘텐츠 */}
            <div className="max-w-5xl mx-auto px-8 py-16 text-center relative z-10">
                {/* 인사 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-purple/30 bg-accent-purple/5 mb-8"
                >
                    <Sparkles size={16} className="text-accent-purple" />
                    <span className="text-text-dim text-sm font-mono">
                        Hello World
                    </span>
                </motion.div>

                {/* 이름 */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-6xl lg:text-8xl font-bold text-text-bright mb-6"
                >
                    {hero.name}
                </motion.h1>

                {/* 제목 타이핑 */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-2xl lg:text-4xl font-medium mb-8 h-12"
                >
                    <span className="bg-gradient-to-r from-accent-purple via-accent-cyan to-accent-purple bg-clip-text text-transparent text-glow-purple">
                        <TypeAnimation
                            sequence={[
                                hero.title,
                                3000,
                                "Problem Solver",
                                2000,
                                "Code Wizard",
                                2000,
                            ]}
                            repeat={Infinity}
                            speed={50}
                        />
                    </span>
                </motion.div>

                {/* 태그라인 */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="text-lg lg:text-xl text-text-dim max-w-xl mx-auto leading-relaxed"
                >
                    {hero.tagline}
                </motion.p>

                {/* 스크롤 힌트 */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="text-text-muted text-sm mt-16 mb-4"
                >
                    스크롤해서 비밀을 알아보세요
                </motion.p>
            </div>

            {/* 스크롤 인디케이터 */}
            <motion.button
                onClick={onNext}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 8, 0] }}
                transition={{
                    opacity: { delay: 1.4 },
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 text-accent-purple/60 hover:text-accent-purple transition-colors"
            >
                <ChevronDown size={32} strokeWidth={1.5} />
            </motion.button>
        </section>
    );
}
