import { motion } from "framer-motion";
import { Clock, Sunrise, Sun, Moon } from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

const timeSlots = [
    { label: "오전", icon: Sunrise, color: "accent-gold" },
    { label: "낮", icon: Sun, color: "accent-cyan" },
    { label: "저녁", icon: Moon, color: "accent-purple" },
];

export function DailyIntro() {
    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={4} title="인트로" />

            {/* 배경 효과 */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 30%, rgba(139,92,246,0.08) 0%, transparent 50%)",
                }}
            />

            {/* 배경 시계 애니메이션 */}
            <motion.div
                className="absolute right-10 top-1/2 -translate-y-1/2 opacity-[0.03]"
                animate={{ rotate: 360 }}
                transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            >
                <Clock
                    size={500}
                    strokeWidth={0.5}
                    className="text-accent-purple"
                />
            </motion.div>

            <div className="slide-content text-center relative z-10">
                <div className="slide-header">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="relative w-24 h-24 mx-auto mb-4"
                    >
                        {/* 라이트 링 */}
                        <motion.div
                            className="absolute inset-0 rounded-full"
                            style={{
                                background:
                                    "conic-gradient(from 0deg, rgba(139,92,246,0.4), rgba(6,182,212,0.4), rgba(245,158,11,0.4), rgba(139,92,246,0.4))",
                            }}
                            animate={{ rotate: 360 }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        />
                        <div className="absolute inset-1 rounded-full bg-bg-deep flex items-center justify-center">
                            <Clock
                                className="w-10 h-10 text-accent-purple"
                                strokeWidth={1.5}
                            />
                        </div>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-title mb-3"
                    >
                        개발자의 하루를
                        <br />
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage:
                                    "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)",
                            }}
                        >
                            따라가 볼까요?
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="slide-desc max-w-xl mx-auto"
                    >
                        하루 종일 컴퓨터만 보고 있을 것 같지만,
                        <br />
                        생각보다 다양한 일들로 가득 차 있어요
                    </motion.p>
                </div>

                {/* 타임라인 미리보기 */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-10 flex justify-center items-center gap-4"
                >
                    {timeSlots.map((slot, index) => {
                        const Icon = slot.icon;
                        const colorClasses = {
                            "accent-gold":
                                "text-accent-gold border-accent-gold/30 shadow-[0_0_20px_rgba(245,158,11,0.2)]",
                            "accent-cyan":
                                "text-accent-cyan border-accent-cyan/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]",
                            "accent-purple":
                                "text-accent-purple border-accent-purple/30 shadow-[0_0_20px_rgba(139,92,246,0.2)]",
                        };

                        return (
                            <motion.div
                                key={slot.label}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.8 + index * 0.15 }}
                                className="flex items-center"
                            >
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className={`flex items-center gap-3 px-5 py-3 rounded-full bg-bg-surface border ${
                                        colorClasses[
                                            slot.color as keyof typeof colorClasses
                                        ]
                                    }`}
                                >
                                    <Icon
                                        className="w-5 h-5"
                                        strokeWidth={1.5}
                                    />
                                    <span className="label-sm text-text-bright">
                                        {slot.label}
                                    </span>
                                </motion.div>
                                {index < 2 && (
                                    <motion.div
                                        animate={{ opacity: [0.3, 1, 0.3] }}
                                        transition={{
                                            duration: 1.5,
                                            repeat: Infinity,
                                            delay: index * 0.3,
                                        }}
                                        className="w-8 h-px mx-2"
                                        style={{
                                            background:
                                                "linear-gradient(90deg, rgba(139,92,246,0.5), rgba(6,182,212,0.5))",
                                        }}
                                    />
                                )}
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
