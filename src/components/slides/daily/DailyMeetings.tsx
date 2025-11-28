import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Users,
  Lightbulb,
  Palette,
  Code2,
  MessageCircle,
  Play,
  RotateCcw,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

interface TeamMember {
  id: string;
  role: string;
  icon: typeof Users;
  color: "purple" | "cyan" | "gold";
  messages: string[];
  position: { x: number; y: number };
}

const teamMembers: TeamMember[] = [
  {
    id: "planner",
    role: "기획자",
    icon: Lightbulb,
    color: "gold",
    position: { x: 50, y: 20 },
    messages: [
      "사용자가 쉽게 주문할 수 있는 앱이 필요해요",
      "메뉴를 사진으로 볼 수 있으면 좋겠어요",
      "결제 후 배달 현황도 보여줘야 해요"
    ]
  },
  {
    id: "designer",
    role: "디자이너",
    icon: Palette,
    color: "purple",
    position: { x: 20, y: 70 },
    messages: [
      "깔끔한 카드 형식으로 메뉴를 보여줄게요",
      "주문 버튼은 눈에 띄는 색으로 할게요",
      "배달 현황은 지도 위에 표시하면 어떨까요?"
    ]
  },
  {
    id: "developer",
    role: "개발자",
    icon: Code2,
    color: "cyan",
    position: { x: 80, y: 70 },
    messages: [
      "API로 메뉴 데이터를 가져올게요",
      "결제 시스템은 PG사 연동이 필요해요",
      "실시간 위치는 GPS로 구현할게요"
    ]
  }
];

const colorConfig = {
  purple: {
    bg: "rgba(139,92,246,0.15)",
    border: "border-accent-purple/40",
    text: "text-accent-purple",
    glow: "rgba(139,92,246,0.4)",
    solid: "#8b5cf6"
  },
  cyan: {
    bg: "rgba(6,182,212,0.15)",
    border: "border-accent-cyan/40",
    text: "text-accent-cyan",
    glow: "rgba(6,182,212,0.4)",
    solid: "#06b6d4"
  },
  gold: {
    bg: "rgba(245,158,11,0.12)",
    border: "border-accent-gold/40",
    text: "text-accent-gold",
    glow: "rgba(245,158,11,0.4)",
    solid: "#f59e0b"
  },
};

export function DailyMeetings() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [activeMessages, setActiveMessages] = useState<{[key: string]: number}>({});
  const [isComplete, setIsComplete] = useState(false);

  const totalSteps = 3; // 각 멤버당 메시지 3개

  const startSimulation = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setCurrentStep(0);
    setActiveMessages({});
    setIsComplete(false);

    // 시뮬레이션 진행
    const runStep = (step: number) => {
      if (step >= totalSteps) {
        setIsPlaying(false);
        setIsComplete(true);
        return;
      }

      setCurrentStep(step);

      // 순서대로 메시지 표시: 기획자 → 디자이너 → 개발자
      const delays = [0, 800, 1600];
      const members = ["planner", "designer", "developer"];

      members.forEach((memberId, index) => {
        setTimeout(() => {
          setActiveMessages(prev => ({ ...prev, [memberId]: step }));
        }, delays[index]);
      });

      // 다음 스텝으로
      setTimeout(() => runStep(step + 1), 3000);
    };

    runStep(0);
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
    setActiveMessages({});
    setIsComplete(false);
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
      <SectionHeader section={4} title="협업" />

      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(139,92,246,0.06) 0%, transparent 60%)",
        }}
      />

      <div className="slide-content relative z-10">
        <div className="slide-header">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="icon-box-lg mx-auto mb-3 rounded-full bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center"
          >
            <Users className="text-accent-purple" strokeWidth={1.5} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="slide-subtitle text-accent-purple"
          >
            협업의 현장
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="slide-title mb-2"
          >
            개발자는 <span className="text-accent-cyan">혼자</span> 일하지 않아요
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="slide-desc"
          >
            기획자, 디자이너, 개발자가 어떻게 협업하는지 확인해보세요
          </motion.p>
        </div>

        {/* 컨트롤 버튼 */}
        <div className="flex justify-center gap-3 mb-6">
          <motion.button
            onClick={startSimulation}
            disabled={isPlaying}
            whileHover={!isPlaying ? { scale: 1.05 } : {}}
            whileTap={!isPlaying ? { scale: 0.95 } : {}}
            className={`btn-primary flex items-center gap-2 transition-all ${
              isPlaying
                ? "bg-bg-surface/30 text-text-muted cursor-not-allowed"
                : "bg-gradient-to-r from-accent-purple to-accent-cyan text-white shadow-[0_0_30px_rgba(139,92,246,0.3)]"
            }`}
          >
            <Play size={18} />
            {isPlaying ? "진행 중..." : "협업 시작"}
          </motion.button>
          <motion.button
            onClick={reset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary flex items-center gap-2 bg-bg-surface/50 border border-white/10 text-text-muted hover:text-text-dim"
          >
            <RotateCcw size={16} />
            초기화
          </motion.button>
        </div>

        {/* 진행률 표시 */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div key={i} className="flex items-center">
                <motion.div
                  animate={{
                    backgroundColor: i <= currentStep ? "#8b5cf6" : "rgba(255,255,255,0.1)",
                    scale: i === currentStep && isPlaying ? [1, 1.2, 1] : 1
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-3 h-3 rounded-full"
                />
                {i < totalSteps - 1 && (
                  <div className={`w-8 h-0.5 mx-1 ${i < currentStep ? "bg-accent-purple/50" : "bg-white/10"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 가상 회의실 */}
        <div className="relative h-[400px] rounded-2xl border border-white/10 bg-bg-surface/30 backdrop-blur-sm overflow-hidden">
          {/* 연결선 */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="meetingLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(139,92,246,0.3)" />
                <stop offset="100%" stopColor="rgba(6,182,212,0.3)" />
              </linearGradient>
            </defs>
            {/* 기획자 - 디자이너 */}
            <motion.line
              x1="50%" y1="30%" x2="25%" y2="65%"
              stroke="url(#meetingLine)" strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isPlaying || isComplete ? 1 : 0.3, opacity: isPlaying || isComplete ? 1 : 0.3 }}
            />
            {/* 기획자 - 개발자 */}
            <motion.line
              x1="50%" y1="30%" x2="75%" y2="65%"
              stroke="url(#meetingLine)" strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isPlaying || isComplete ? 1 : 0.3, opacity: isPlaying || isComplete ? 1 : 0.3 }}
            />
            {/* 디자이너 - 개발자 */}
            <motion.line
              x1="25%" y1="75%" x2="75%" y2="75%"
              stroke="url(#meetingLine)" strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isPlaying || isComplete ? 1 : 0.3, opacity: isPlaying || isComplete ? 1 : 0.3 }}
            />
          </svg>

          {/* 팀 멤버들 */}
          {teamMembers.map((member) => {
            const Icon = member.icon;
            const colors = colorConfig[member.color];
            const activeMessageIndex = activeMessages[member.id];
            const hasMessage = activeMessageIndex !== undefined;

            return (
              <div
                key={member.id}
                className="absolute"
                style={{
                  left: `${member.position.x}%`,
                  top: `${member.position.y}%`,
                  transform: "translate(-50%, -50%)"
                }}
              >
                {/* 말풍선 */}
                <AnimatePresence mode="wait">
                  {hasMessage && (
                    <motion.div
                      key={`${member.id}-${activeMessageIndex}`}
                      initial={{ opacity: 0, y: 10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.9 }}
                      className={`absolute ${
                        member.id === "planner" ? "top-full mt-2 left-1/2 -translate-x-1/2" :
                        member.id === "designer" ? "bottom-full mb-2 left-0" :
                        "bottom-full mb-2 right-0"
                      } w-48 p-3 rounded-xl ${colors.border} border bg-bg-surface/90 backdrop-blur-sm`}
                    >
                      <div className="flex items-start gap-2">
                        <MessageCircle className={`w-4 h-4 ${colors.text} flex-shrink-0 mt-0.5`} />
                        <p className="card-text leading-relaxed">
                          {member.messages[activeMessageIndex]}
                        </p>
                      </div>
                      {/* 말풍선 꼬리 */}
                      <div
                        className={`absolute w-3 h-3 rotate-45 ${colors.border} border bg-bg-surface/90 ${
                          member.id === "planner" ? "-top-1.5 left-1/2 -translate-x-1/2 border-b-0 border-r-0" :
                          "-bottom-1.5 border-t-0 border-l-0"
                        } ${member.id === "designer" ? "left-6" : member.id === "developer" ? "right-6" : ""}`}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* 아바타 */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  animate={hasMessage ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                  className={`w-20 h-20 rounded-full ${colors.border} border-2 flex flex-col items-center justify-center cursor-pointer`}
                  style={{
                    backgroundColor: colors.bg,
                    boxShadow: hasMessage ? `0 0 30px ${colors.glow}` : "none"
                  }}
                >
                  <Icon className={`w-8 h-8 ${colors.text}`} strokeWidth={1.5} />
                  <span className={`label-sm ${colors.text} mt-1`}>{member.role}</span>
                </motion.div>
              </div>
            );
          })}

          {/* 중앙 프로젝트 표시 */}
          <AnimatePresence>
            {!isPlaying && !isComplete && (
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center bg-bg-deep/50">
                  <span className="text-2xl text-text-muted">?</span>
                </div>
              </motion.div>
            )}
            {isComplete && (
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-16 h-16 rounded-full border border-green-500/30 flex items-center justify-center bg-green-500/10">
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 결과 메시지 */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 rounded-xl bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20 border border-accent-purple/30"
            >
              <div className="flex items-center justify-center gap-6 flex-wrap">
                <div className="flex items-center gap-2 text-accent-gold">
                  <Lightbulb size={18} />
                  <span className="label-sm">아이디어</span>
                </div>
                <ArrowRight className="text-text-muted" size={16} />
                <div className="flex items-center gap-2 text-accent-purple">
                  <Palette size={18} />
                  <span className="label-sm">디자인</span>
                </div>
                <ArrowRight className="text-text-muted" size={16} />
                <div className="flex items-center gap-2 text-accent-cyan">
                  <Code2 size={18} />
                  <span className="label-sm">구현</span>
                </div>
                <ArrowRight className="text-text-muted" size={16} />
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle size={18} />
                  <span className="label-sm font-bold">완성!</span>
                </div>
              </div>
              <p className="hint-text text-center mt-3">
                이렇게 여러 역할이 협력해서 하나의 서비스가 만들어져요
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
