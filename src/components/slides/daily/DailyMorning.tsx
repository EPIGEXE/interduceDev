import { motion } from "framer-motion";
import { Activity, GitPullRequest, Users, Sunrise } from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

const morningActivities = [
    {
        time: "09:00",
        icon: Activity,
        title: "서비스 상태 점검",
        description:
            "밤새 서버는 안녕했는지, 에러 로그는 없었는지 확인하며 하루를 시작해요. 무소식이 희소식이죠.",
    },
    {
        time: "09:30",
        icon: GitPullRequest,
        title: "코드 리뷰",
        description: "동료가 작성한 코드를 읽으며 더 좋은 방법을 고민해요. 오타 찾기보단 로직의 흐름을 함께 봅니다.",
    },
    {
        time: "10:00",
        icon: Users,
        title: "데일리 스크럼",
        description: "팀원들과 어제 해결한 문제와 오늘 해결할 문제를 짧게 공유해요. '저 여기 막혔어요'라고 말하는 시간이죠.",
    },
];

export function DailyMorning() {
    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={4} title="아침" />

            {/* 아침 효과 */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 80% 20%, rgba(245,158,11,0.1) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(245,158,11,0.05) 0%, transparent 40%)",
                }}
            />

            <div className="slide-content relative z-10">
                <div className="slide-header">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="icon-box-lg mx-auto mb-3 rounded-full bg-accent-gold/10 border border-accent-gold/30 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.2)]"
                    >
                        <Sunrise
                            className="text-accent-gold"
                            strokeWidth={1.5}
                        />
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="slide-subtitle text-accent-gold"
                    >
                        AM 09:00 - 11:00
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="slide-title"
                    >
                        오전: 준비 시간
                    </motion.h2>
                </div>

                {/* 타임라인 */}
                <div className="relative">
                    {/* 세로선 */}
                    <div className="absolute left-[39px] lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-gold/50 via-accent-gold/20 to-transparent" />

                    <div className="space-y-8">
                        {morningActivities.map((activity, index) => {
                            const Icon = activity.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={activity.time}
                                    initial={{
                                        opacity: 0,
                                        x: isEven ? -30 : 30,
                                    }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + index * 0.15 }}
                                    className={`relative flex items-center gap-6 ${
                                        isEven
                                            ? "lg:flex-row"
                                            : "lg:flex-row-reverse"
                                    }`}
                                >
                                    {/* 시간 인디케이터 (모바일: 왼쪽, 데스크탑: 중앙) */}
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        className="icon-box-lg relative z-10 flex-shrink-0 rounded-full bg-bg-surface border border-accent-gold/30 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                                    >
                                        <Icon
                                            className="text-accent-gold"
                                            strokeWidth={1.5}
                                        />
                                    </motion.div>

                                    {/* 콘텐츠 */}
                                    <motion.div
                                        whileHover={{ y: -3 }}
                                        className={`flex-1 p-5 rounded-xl bg-bg-surface/50 border border-accent-gold/20 backdrop-blur-sm ${
                                            isEven
                                                ? "lg:mr-auto lg:max-w-md"
                                                : "lg:ml-auto lg:max-w-md"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="code-text font-bold text-accent-gold">
                                                {activity.time}
                                            </span>
                                            <div className="h-px flex-1 bg-accent-gold/20" />
                                        </div>
                                        <h3 className="card-title mb-2">
                                            {activity.title}
                                        </h3>
                                        <p className="card-text">
                                            {activity.description}
                                        </p>
                                    </motion.div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="hint-text text-center mt-8"
                >
                    이렇게 하루를 시작할 준비를 마치면, 본격적인 업무가 시작돼요
                </motion.p>
            </div>
        </section>
    );
}
