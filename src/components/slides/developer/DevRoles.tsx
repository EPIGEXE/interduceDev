import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
    Compass,
    Hammer,
    Wrench,
    FileCode,
    Layers,
    Bug,
    ArrowRight,
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

const roles = [
    {
        icon: Compass,
        title: "설계사",
        description: "어떻게 만들지 계획해요",
        detail: "건물을 짓기 전 설계도를 그리듯, 프로그램도 먼저 구조를 설계합니다",
        color: "purple",
        activities: [
            { icon: FileCode, text: "요구사항 분석" },
            { icon: Layers, text: "구조 설계" },
        ],
        example:
            '"로그인 기능을 만들려면 어떤 화면이 필요하고, 데이터는 어디에 저장하지?"',
    },
    {
        icon: Hammer,
        title: "건축가",
        description: "실제로 만들어요",
        detail: "설계를 바탕으로 한 줄 한 줄 코드를 쌓아 프로그램을 완성합니다",
        color: "cyan",
        activities: [
            { icon: FileCode, text: "코드 작성" },
            { icon: Layers, text: "기능 구현" },
        ],
        example:
            '"if (password === correct) { login(); } else { showError(); }"',
    },
    {
        icon: Wrench,
        title: "수리공",
        description: "문제가 생기면 고쳐요",
        detail: "오류가 발생하면 원인을 찾아 해결하고, 더 좋게 개선합니다",
        color: "gold",
        activities: [
            { icon: Bug, text: "버그 수정" },
            { icon: Layers, text: "성능 개선" },
        ],
        example: '"왜 로그인이 안 되지? 아, 비밀번호 비교할 때 오타가 있었네!"',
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

export function DevRoles() {
    // ================================ 상태 관리 ================================
    const [selectedRole, setSelectedRole] = useState<number | null>(null); // 선택한 역할

    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={3} title="개발자의 역할" />

            {/* 배경 효과 */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.06) 0%, transparent 50%)",
                }}
            />

            <div className="slide-content relative z-10">
                <div className="slide-header">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="slide-subtitle text-accent-purple"
                    >
                        개발자가 하는 일
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="slide-title mb-2"
                    >
                        세 가지 역할을 동시에 해요
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-desc"
                    >
                        각 역할을 클릭해서 자세히 알아보세요
                    </motion.p>
                </div>

                {/* 역할 카드 - 클릭 가능 */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                    {roles.map((role, index) => {
                        const Icon = role.icon;
                        const colors =
                            colorConfig[role.color as keyof typeof colorConfig];
                        const isSelected = selectedRole === index;

                        return (
                            <motion.button
                                key={role.title}
                                onClick={() =>
                                    setSelectedRole(isSelected ? null : index)
                                }
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + index * 0.1 }}
                                whileHover={{ y: -5 }}
                                whileTap={{ scale: 0.98 }}
                                className="group relative text-left"
                            >
                                {/* 선택되었을 때 광택 효과 */}
                                <AnimatePresence>
                                    {isSelected && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="absolute inset-0 rounded-2xl -z-10"
                                            style={{
                                                background: `radial-gradient(circle at 50% 50%, ${colors.glow}, transparent 70%)`,
                                                filter: "blur(20px)",
                                            }}
                                        />
                                    )}
                                </AnimatePresence>

                                <div
                                    className={`relative p-5 rounded-2xl border transition-all duration-300 h-full ${
                                        isSelected
                                            ? `${colors.border} border-2`
                                            : "border-white/10 hover:border-white/20"
                                    }`}
                                    style={{
                                        backgroundColor: isSelected
                                            ? colors.bg
                                            : "rgba(18,18,42,0.5)",
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        {/* 아이콘 */}
                                        <motion.div
                                            animate={
                                                isSelected
                                                    ? {
                                                          rotate: [
                                                              0, -10, 10, 0,
                                                          ],
                                                      }
                                                    : {}
                                            }
                                            transition={{ duration: 0.5 }}
                                            className={`icon-box-md rounded-xl ${colors.border} border flex items-center justify-center`}
                                            style={{
                                                backgroundColor: colors.bg,
                                            }}
                                        >
                                            <Icon
                                                className={`w-5 h-5 ${colors.text}`}
                                                strokeWidth={1.5}
                                            />
                                        </motion.div>

                                        <div>
                                            {/* 제목 */}
                                            <h3 className="card-title">
                                                {role.title}
                                            </h3>
                                            {/* 짧은 설명 */}
                                            <p
                                                className={`label-sm ${colors.text}`}
                                            >
                                                {role.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* 클릭 인디케이터 */}
                                    <motion.div
                                        className="absolute bottom-3 right-3"
                                        animate={
                                            isSelected
                                                ? { x: 0 }
                                                : { x: [0, 5, 0] }
                                        }
                                        transition={{
                                            duration: 1.5,
                                            repeat: isSelected ? 0 : Infinity,
                                        }}
                                    >
                                        <ArrowRight
                                            className={`w-4 h-4 transition-transform ${
                                                isSelected ? "rotate-90" : ""
                                            } ${
                                                isSelected
                                                    ? colors.text
                                                    : "text-text-muted"
                                            }`}
                                        />
                                    </motion.div>
                                </div>
                            </motion.button>
                        );
                    })}
                </div>

                {/* 선택된 역할 상세 정보 */}
                <AnimatePresence mode="wait">
                    {selectedRole !== null && (
                        <motion.div
                            key={selectedRole}
                            initial={{ opacity: 0, y: 20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, y: -20, height: 0 }}
                            className="overflow-hidden"
                        >
                            {(() => {
                                const role = roles[selectedRole];
                                const colors =
                                    colorConfig[
                                        role.color as keyof typeof colorConfig
                                    ];

                                return (
                                    <div
                                        className={`p-5 rounded-2xl border ${colors.border} bg-bg-surface/50 backdrop-blur-sm`}
                                    >
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            {/* 왼쪽: 상세 정보 */}
                                            <div>
                                                <h4 className="card-title mb-2">
                                                    {role.title}가 하는 일
                                                </h4>
                                                <p className="card-text mb-4">
                                                    {role.detail}
                                                </p>

                                                <div className="flex gap-2 flex-wrap">
                                                    {role.activities.map(
                                                        (activity, i) => {
                                                            const ActivityIcon =
                                                                activity.icon;
                                                            return (
                                                                <motion.div
                                                                    key={
                                                                        activity.text
                                                                    }
                                                                    initial={{
                                                                        opacity: 0,
                                                                        x: -10,
                                                                    }}
                                                                    animate={{
                                                                        opacity: 1,
                                                                        x: 0,
                                                                    }}
                                                                    transition={{
                                                                        delay:
                                                                            i *
                                                                            0.1,
                                                                    }}
                                                                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${colors.border} border`}
                                                                    style={{
                                                                        backgroundColor:
                                                                            colors.bg,
                                                                    }}
                                                                >
                                                                    <ActivityIcon
                                                                        className={`w-3.5 h-3.5 ${colors.text}`}
                                                                    />
                                                                    <span
                                                                        className={`label-sm ${colors.text}`}
                                                                    >
                                                                        {
                                                                            activity.text
                                                                        }
                                                                    </span>
                                                                </motion.div>
                                                            );
                                                        }
                                                    )}
                                                </div>
                                            </div>

                                            {/* 오른쪽: 예시 */}
                                            <div
                                                className={`p-4 rounded-xl ${colors.border} border`}
                                                style={{
                                                    backgroundColor: colors.bg,
                                                }}
                                            >
                                                <p className="label-sm text-text-muted mb-2">
                                                    예시
                                                </p>
                                                <p className="code-text text-text-bright leading-relaxed">
                                                    {role.example}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* 흐름 인디케이터 */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-6 flex justify-center items-center gap-2"
                >
                    {roles.map((role, index) => {
                        const colors =
                            colorConfig[role.color as keyof typeof colorConfig];
                        return (
                            <div key={role.title} className="flex items-center">
                                <motion.div
                                    whileHover={{ scale: 1.2 }}
                                    className={`w-2.5 h-2.5 rounded-full ${
                                        selectedRole === index
                                            ? colors.text
                                            : "bg-text-muted/30"
                                    }`}
                                    style={
                                        selectedRole === index
                                            ? {
                                                  backgroundColor:
                                                      colors.glow.replace(
                                                          "0.3",
                                                          "1"
                                                      ),
                                              }
                                            : {}
                                    }
                                />
                                {index < roles.length - 1 && (
                                    <div className="w-10 h-px bg-gradient-to-r from-text-muted/30 to-text-muted/10 mx-2" />
                                )}
                            </div>
                        );
                    })}
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="hint-text text-center mt-4"
                >
                    설계 → 구현 → 수정, 이 과정을 반복하며 프로그램이 완성돼요
                </motion.p>
            </div>
        </section>
    );
}
