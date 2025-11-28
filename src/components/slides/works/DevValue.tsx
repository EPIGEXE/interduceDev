import { motion } from "framer-motion";
import {
    Sparkles,
    Sunrise,
    Smartphone,
    Train,
    CreditCard,
    UtensilsCrossed,
    Tv,
    Moon,
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

const dailyIcons = [
    { icon: Sunrise, label: "기상 알람", color: "text-accent-gold" },
    { icon: Smartphone, label: "스마트폰", color: "text-accent-cyan" },
    { icon: Train, label: "지하철 앱", color: "text-accent-purple" },
    { icon: CreditCard, label: "결제", color: "text-accent-cyan" },
    { icon: UtensilsCrossed, label: "배달", color: "text-accent-gold" },
    { icon: Tv, label: "영상", color: "text-accent-purple" },
    { icon: Moon, label: "수면 앱", color: "text-accent-cyan" },
];

export function DevValue() {
    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={5} title="개발의 가치" />

            {/* Background decoration */}
            <div className="absolute inset-0">
                <motion.div
                    className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
                        filter: "blur(60px)",
                    }}
                    animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
                    transition={{ duration: 8, repeat: Infinity }}
                />
            </div>

            <div className="slide-content text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <motion.div
                        animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="icon-box-lg mx-auto rounded-full bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center shadow-[0_0_40px_rgba(245,158,11,0.2)]"
                    >
                        <Sparkles
                            className="text-accent-gold"
                            strokeWidth={1.5}
                        />
                    </motion.div>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl lg:text-5xl font-bold text-text-bright mb-6 leading-tight"
                >
                    보이지 않지만
                    <br />
                    <span
                        className="bg-clip-text text-transparent"
                        style={{
                            backgroundImage:
                                "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #f59e0b 100%)",
                        }}
                    >
                        세상을 움직입니다
                    </span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="slide-desc text-lg lg:text-xl max-w-2xl mx-auto mb-10"
                >
                    아침에 눈을 떠서 잠들 때까지,
                    <br />
                    우리는 개발자가 만든 것들과 함께해요
                </motion.p>

                {/* Visual representation - Daily journey icons */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex justify-center items-center gap-3 flex-wrap"
                >
                    {dailyIcons.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 + index * 0.1 }}
                                whileHover={{ scale: 1.15, y: -8 }}
                                className="relative group"
                            >
                                <div className="icon-box-md bg-bg-surface rounded-xl border border-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.3)] group-hover:border-accent-purple/30 transition-all">
                                    <Icon
                                        className={`${item.color}`}
                                        strokeWidth={1.5}
                                    />
                                </div>
                                {/* Label on hover */}
                                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 label-sm text-text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                    {item.label}
                                </span>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Connecting line */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-12 flex items-center justify-center gap-2"
                >
                    {dailyIcons.map((_, index) => (
                        <motion.div
                            key={index}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1.3 + index * 0.1 }}
                        >
                            {index < dailyIcons.length - 1 && (
                                <div className="w-8 h-px bg-gradient-to-r from-accent-purple/50 to-accent-cyan/50" />
                            )}
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                    className="mt-12"
                >
                    <div className="inline-block p-6 bg-bg-surface/50 rounded-2xl border border-accent-purple/20 backdrop-blur-sm">
                        <p className="card-title text-xl mb-2">
                            그래서 저는 이 일이 좋아요
                        </p>
                        <p className="card-text text-base">
                            눈에 보이지 않아도, 누군가의 하루를 조금 더 편하게
                            만드니까요
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
