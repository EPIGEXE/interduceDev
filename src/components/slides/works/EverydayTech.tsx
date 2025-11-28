import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
    Smartphone,
    Globe,
    Gamepad2,
    Building2,
    AlarmClock,
    Train,
    CreditCard,
    ShoppingCart,
    Play,
    MessageCircle,
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

// 하루 타임라인 - 클릭하면 해당 시간에 쓰는 서비스 보여주기
const dayTimeline = [
    {
        time: "07:00",
        label: "기상",
        icon: AlarmClock,
        services: ["알람 앱", "날씨 앱"],
        description: "스마트폰 알람으로 일어나요",
        color: "gold",
    },
    {
        time: "08:00",
        label: "출근",
        icon: Train,
        services: ["지하철 앱", "지도 앱", "음악 앱"],
        description: "실시간 도착 정보를 확인해요",
        color: "cyan",
    },
    {
        time: "12:00",
        label: "점심",
        icon: ShoppingCart,
        services: ["배달 앱", "리뷰 앱", "결제 앱"],
        description: "뭐 먹을지 검색하고 주문해요",
        color: "purple",
    },
    {
        time: "15:00",
        label: "업무",
        icon: MessageCircle,
        services: ["메신저", "화상회의", "클라우드"],
        description: "동료와 소통하고 협업해요",
        color: "cyan",
    },
    {
        time: "19:00",
        label: "저녁",
        icon: CreditCard,
        services: ["간편결제", "멤버십 앱"],
        description: "카드 꺼낼 필요 없이 결제해요",
        color: "gold",
    },
    {
        time: "21:00",
        label: "휴식",
        icon: Play,
        services: ["넷플릭스", "유튜브", "게임"],
        description: "영상 보며 하루를 마무리해요",
        color: "purple",
    },
];

const colorConfig = {
    purple: {
        text: "text-accent-purple",
        border: "border-accent-purple/30",
        glow: "rgba(139,92,246,0.3)",
        bg: "rgba(139,92,246,0.1)",
    },
    cyan: {
        text: "text-accent-cyan",
        border: "border-accent-cyan/30",
        glow: "rgba(6,182,212,0.3)",
        bg: "rgba(6,182,212,0.1)",
    },
    gold: {
        text: "text-accent-gold",
        border: "border-accent-gold/30",
        glow: "rgba(245,158,11,0.3)",
        bg: "rgba(245,158,11,0.1)",
    },
};

export function EverydayTech() {
    const [selectedTime, setSelectedTime] = useState<number | null>(null);

    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={5} title="일상 속 기술" />

            {/* Background gradient */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 20% 30%, rgba(6,182,212,0.06) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(139,92,246,0.06) 0%, transparent 50%)",
                }}
            />

            <div className="slide-content relative z-10">
                <div className="slide-header">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="slide-subtitle text-accent-cyan"
                    >
                        개발자가 만드는 것들
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="slide-title mb-2"
                    >
                        하루 동안 만나는 개발자의 흔적
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-desc"
                    >
                        시간대를 클릭해서 어떤 서비스를 쓰는지 확인해보세요
                    </motion.p>
                </div>

                {/* Interactive Timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-purple/30 to-transparent" />

                    {/* Time slots */}
                    <div className="flex justify-between items-start mb-8 relative">
                        {dayTimeline.map((item, index) => {
                            const Icon = item.icon;
                            const colors =
                                colorConfig[
                                    item.color as keyof typeof colorConfig
                                ];
                            const isSelected = selectedTime === index;

                            return (
                                <motion.button
                                    key={item.time}
                                    onClick={() =>
                                        setSelectedTime(
                                            isSelected ? null : index
                                        )
                                    }
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + index * 0.08 }}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex flex-col items-center gap-2 relative group"
                                >
                                    {/* Glow effect when selected */}
                                    {isSelected && (
                                        <motion.div
                                            layoutId="timeGlow"
                                            className="absolute -inset-4 rounded-2xl -z-10"
                                            style={{
                                                background: `radial-gradient(circle, ${colors.glow}, transparent 70%)`,
                                                filter: "blur(15px)",
                                            }}
                                        />
                                    )}

                                    {/* Icon circle */}
                                    <motion.div
                                        animate={
                                            isSelected ? { y: -5 } : { y: 0 }
                                        }
                                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                                            isSelected
                                                ? `${colors.border} border-2 shadow-lg`
                                                : "border border-white/10 group-hover:border-white/30"
                                        }`}
                                        style={{
                                            backgroundColor: isSelected
                                                ? colors.bg
                                                : "rgba(18,18,42,0.8)",
                                        }}
                                    >
                                        <Icon
                                            className={`w-6 h-6 ${
                                                isSelected
                                                    ? colors.text
                                                    : "text-text-dim"
                                            }`}
                                            strokeWidth={1.5}
                                        />
                                    </motion.div>

                                    {/* Time label */}
                                    <span
                                        className={`label-sm font-mono ${
                                            isSelected
                                                ? colors.text
                                                : "text-text-muted"
                                        }`}
                                    >
                                        {item.time}
                                    </span>
                                    <span
                                        className={`label-sm ${
                                            isSelected
                                                ? "text-text-bright"
                                                : "text-text-dim"
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Selected time detail */}
                    <AnimatePresence mode="wait">
                        {selectedTime !== null && (
                            <motion.div
                                key={selectedTime}
                                initial={{ opacity: 0, y: 20, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: "auto" }}
                                exit={{ opacity: 0, y: -20, height: 0 }}
                                className="overflow-hidden"
                            >
                                {(() => {
                                    const item = dayTimeline[selectedTime];
                                    const colors =
                                        colorConfig[
                                            item.color as keyof typeof colorConfig
                                        ];

                                    return (
                                        <div
                                            className={`p-5 rounded-2xl border ${colors.border} bg-bg-surface/50 backdrop-blur-sm`}
                                        >
                                            <div className="flex items-center gap-4 mb-4">
                                                <div
                                                    className={`icon-box-md rounded-xl flex items-center justify-center ${colors.border} border`}
                                                    style={{
                                                        backgroundColor:
                                                            colors.bg,
                                                    }}
                                                >
                                                    <item.icon
                                                        className={`${colors.text}`}
                                                        strokeWidth={1.5}
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="card-title">
                                                        {item.time} -{" "}
                                                        {item.label}
                                                    </h3>
                                                    <p className="card-text">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-3">
                                                {item.services.map(
                                                    (service, i) => (
                                                        <motion.div
                                                            key={service}
                                                            initial={{
                                                                opacity: 0,
                                                                scale: 0.8,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                                scale: 1,
                                                            }}
                                                            transition={{
                                                                delay: i * 0.1,
                                                            }}
                                                            whileHover={{
                                                                scale: 1.05,
                                                            }}
                                                            className={`px-4 py-2 rounded-lg ${colors.border} border cursor-pointer`}
                                                            style={{
                                                                backgroundColor:
                                                                    colors.bg,
                                                            }}
                                                        >
                                                            <span
                                                                className={`label-sm font-medium ${colors.text}`}
                                                            >
                                                                {service}
                                                            </span>
                                                        </motion.div>
                                                    )
                                                )}
                                            </div>

                                            <p className="hint-text mt-4">
                                                이 모든 서비스가 개발자가 작성한
                                                코드로 동작해요
                                            </p>
                                        </div>
                                    );
                                })()}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Prompt when nothing selected */}
                    {selectedTime === null && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-8"
                        >
                            <p className="hint-text">
                                위의 시간대를 클릭해서 자세히 알아보세요
                            </p>
                        </motion.div>
                    )}
                </div>

                {/* Category summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {[
                        { icon: Smartphone, label: "앱", count: "100+" },
                        { icon: Globe, label: "웹", count: "50+" },
                        { icon: Gamepad2, label: "게임", count: "10+" },
                        { icon: Building2, label: "인프라", count: "∞" },
                    ].map((item) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.label}
                                whileHover={{ y: -5 }}
                                className="p-4 rounded-xl bg-bg-surface/30 border border-white/5 text-center"
                            >
                                <Icon
                                    className="w-6 h-6 text-text-muted mx-auto mb-2"
                                    strokeWidth={1.5}
                                />
                                <p className="card-title">{item.count}</p>
                                <p className="label-sm text-text-muted">
                                    {item.label}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
