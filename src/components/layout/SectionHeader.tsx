import { motion } from "framer-motion";

interface SectionHeaderProps {
    section: number;
    title: string;
}

const sectionTitles: Record<number, string> = {
    3: "개발자란?",
    4: "개발자의 하루",
    5: "개발자가 만드는 것들",
};

// 섹션 헤더 컴포넌트
export function SectionHeader({ section, title }: SectionHeaderProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute top-6 left-6 z-20"
        >
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-surface/60 border border-white/10 backdrop-blur-sm">
                    <span className="text-sm font-mono text-accent-purple">
                        Section {section}
                    </span>
                    <span className="text-white/20">|</span>
                    <span className="text-sm text-text-muted">
                        {sectionTitles[section]}
                    </span>
                </div>
                <span className="text-sm text-text-dim hidden sm:inline">
                    {title}
                </span>
            </div>
        </motion.div>
    );
}
