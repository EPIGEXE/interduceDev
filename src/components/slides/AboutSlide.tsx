import { motion } from "framer-motion";
import { siteContent } from "../../data/content";
import { User, Briefcase, Heart } from "lucide-react";

export function AboutSlide() {
    const { about } = siteContent;

    const stats = [
        { icon: Briefcase, value: "2+", label: "Years", color: "purple" },
        { icon: User, value: "10+", label: "Projects", color: "cyan" },
        { icon: Heart, value: "∞", label: "Passion", color: "gold" },
    ];

    const colorMap = {
        purple: "text-accent-purple border-accent-purple/30 shadow-[0_0_20px_rgba(139,92,246,0.2)]",
        cyan: "text-accent-cyan border-accent-cyan/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]",
        gold: "text-accent-gold border-accent-gold/30 shadow-[0_0_20px_rgba(245,158,11,0.2)]",
    };

    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            {/* 보조 그라데이션 */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at center, rgba(139,92,246,0.05) 0%, transparent 60%)",
                }}
            />

            <div className="max-w-6xl mx-auto px-8 py-16 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                {/* 프로필 영역 */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="order-2 lg:order-1 flex justify-center"
                >
                    {/* 반짝이는 원형 프레임 */}
                    <div className="relative">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 60,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute inset-0 rounded-full"
                            style={{
                                background:
                                    "conic-gradient(from 0deg, transparent, rgba(139,92,246,0.3), transparent, rgba(6,182,212,0.3), transparent)",
                            }}
                        />
                        <div className="relative w-72 h-72 lg:w-80 lg:h-80 rounded-full bg-bg-surface border border-accent-purple/20 flex items-center justify-center m-2 overflow-hidden">
                            <img 
                                src="/kym.jpg" 
                                alt="Profile" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </motion.div>

                {/* 텍스트 콘텐츠 */}
                <div className="space-y-8 order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <p className="text-accent-purple font-mono text-sm mb-3 tracking-wider">
                            ABOUT ME
                        </p>
                        <h2 className="text-4xl lg:text-5xl font-bold text-text-bright">
                            {about.title}
                        </h2>
                    </motion.div>

                    <div className="space-y-4">
                        {about.paragraphs.map((paragraph, index) => (
                            <motion.p
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + index * 0.1 }}
                                className="text-lg text-text-dim leading-relaxed"
                            >
                                {paragraph}
                            </motion.p>
                        ))}
                    </div>

                    {/* 통계 - 최소한의 카드 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex gap-8 pt-6"
                    >
                        {stats.map((stat, index) => {
                            const Icon = stat.icon;
                            return (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 + index * 0.1 }}
                                    whileHover={{ y: -5 }}
                                    className="text-center"
                                >
                                    <div
                                        className={`inline-flex items-center justify-center w-12 h-12 rounded-lg border bg-bg-surface/50 mb-3 ${
                                            colorMap[
                                                stat.color as keyof typeof colorMap
                                            ]
                                        }`}
                                    >
                                        <Icon size={20} strokeWidth={1.5} />
                                    </div>
                                    <p className="text-2xl font-bold text-text-bright">
                                        {stat.value}
                                    </p>
                                    <p className="text-sm text-text-muted">
                                        {stat.label}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
