import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

const projects = [
    {
        title: "AntiScamLab",
        description: "스캠 유형 인터렉티브 체험 사이트",
        whatItDoes: "다양한 온라인 스캠 유형을 체험할 수 있습니다.",
        color: "purple",
        link: "https://fonzi-detector.thebrothers.dev/ko",
        image: "/fonzi1.png",
    },
    {
        title: "ReadMe.KYM",
        description: "내 포트폴리오 사이트",
        whatItDoes: "내가 만든 매거진 스타일 자기 소개 사이트",
        color: "cyan",
        link: "https://readmekym.vercel.app",
        image: "/readme1.png",
    },
    {
        title: "신입사원 커뮤니티 사이트",
        description: "업무 공유 및 소통 사이트",
        whatItDoes: "업무 용어 정리 및 소통",
        color: "gold",
        link: "https://welkit.kr/",
        image: "/welkit1.png",
    },
];

const colorConfig = {
    purple: {
        text: "text-accent-purple",
        border: "border-accent-purple/30",
        glow: "rgba(139,92,246,0.3)",
        bg: "rgba(139,92,246,0.1)",
        gradient: "from-accent-purple/20 to-accent-cyan/10",
    },
    cyan: {
        text: "text-accent-cyan",
        border: "border-accent-cyan/30",
        glow: "rgba(6,182,212,0.3)",
        bg: "rgba(6,182,212,0.1)",
        gradient: "from-accent-cyan/20 to-accent-purple/10",
    },
    gold: {
        text: "text-accent-gold",
        border: "border-accent-gold/30",
        glow: "rgba(245,158,11,0.3)",
        bg: "rgba(245,158,11,0.1)",
        gradient: "from-accent-gold/20 to-accent-purple/10",
    },
};

export function MyProjects() {
    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={5} title="내 프로젝트" />

            {/* Background gradient */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 20%, rgba(139,92,246,0.08) 0%, transparent 50%)",
                }}
            />

            <div className="slide-content relative z-10">
                <div className="slide-header">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="slide-subtitle text-accent-purple"
                    >
                        그래서 저는요
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="slide-title mb-2"
                    >
                        이런 걸 만들었어요
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-desc"
                    >
                        제가 직접 만든 것들을 보여드릴게요
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, index) => {
                        const colors =
                            colorConfig[
                                project.color as keyof typeof colorConfig
                            ];

                        return (
                            <motion.div
                                key={project.title}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + index * 0.15 }}
                                whileHover={{ y: -8 }}
                                className="group relative"
                            >
                                {/* Glow effect on hover */}
                                <motion.div
                                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                                    style={{
                                        background: `radial-gradient(circle at 50% 50%, ${colors.glow}, transparent 70%)`,
                                        filter: "blur(25px)",
                                    }}
                                />

                                <div
                                    className={`rounded-xl overflow-hidden border ${colors.border} bg-bg-surface/50 backdrop-blur-sm`}
                                >
                                    {/* Browser mockup header */}
                                    <div className="bg-bg-elevated px-4 py-3 border-b border-white/5">
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-1.5">
                                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                                            </div>
                                            <div className="flex-1 bg-bg-surface rounded px-3 py-1 label-sm text-text-muted font-mono">
                                                project-{index + 1}.dev
                                            </div>
                                        </div>
                                    </div>

                                    {/* Screenshot placeholder */}
                                    <div
                                        className={`aspect-video bg-gradient-to-br ${colors.gradient} flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500`}
                                    >
                                        <img 
                                            src={project.image} 
                                            alt={project.title} 
                                            className="w-full h-full object-cover object-top"
                                        />
                                        
                                        {/* Overlay on hover */}
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <h3 className="card-title mb-2">
                                            {project.title}
                                        </h3>
                                        <p className="card-text mb-4">
                                            {project.whatItDoes}
                                        </p>

                                        {project.link ? (
                                            <motion.a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm ${colors.text} ${colors.border} border transition-all`}
                                                style={{
                                                    backgroundColor: colors.bg,
                                                }}
                                            >
                                                자세히 보기
                                                <ExternalLink size={14} />
                                            </motion.a>
                                        ) : (
                                            <span
                                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm text-text-muted border border-white/5 bg-white/5 cursor-not-allowed opacity-50`}
                                            >
                                                준비 중
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
