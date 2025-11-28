import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Sparkles, Bot, Code2, Users, Brain, Layers } from "lucide-react";

interface QnAItem {
  id: number;
  question: string;
  answer: string;
  icon: React.ElementType;
}

const qnaData: QnAItem[] = [
  {
    id: 1,
    question: "요즘 전부 AI로 개발하나요?",
    answer: "예 이거도 제가 안만들었어요 AI가 만들었어요. 하지만 AI는 도구일 뿐, 어떤 도구를 어떻게 활용하여 사용자에게 가치를 전달할지 고민하고 결정하는 것은 여전히 인간 개발자의 몫입니다.",
    icon: Bot
  },
  {
    id: 2,
    question: "어떤 프로그래밍 언어로 시작하는 게 좋을까요?",
    answer: "언어 그 자체보다는 '무엇을 만들고 싶은지'가 중요합니다. 웹 서비스를 만들고 싶다면 JavaScript/TypeScript를, 데이터 분석이나 AI에 관심이 있다면 Python을 추천합니다. 하나의 언어를 깊이 이해하면 다른 언어는 금방 배울 수 있습니다.",
    icon: Code2
  },
  {
    id: 3,
    question: "좋은 개발자의 기준은 무엇인가요?",
    answer: "화려한 코드를 짜는 사람보다, 동료와 소통이 원활하고 유지보수하기 쉬운 코드를 작성하는 사람이 더 환영받습니다. '작동하는 코드'는 기본이고, 미래의 동료가 '읽기 좋은 코드'를 작성하는 것이 핵심 역량입니다.",
    icon: Users
  },
  {
    id: 4,
    question: "비전공자도 훌륭한 개발자가 될 수 있나요?",
    answer: "물론입니다. 현업에는 음악, 철학, 경영 등 다양한 배경을 가진 개발자들이 많습니다. 다른 분야에서의 경험이 오히려 기존 개발자들이 생각하지 못한 창의적인 문제 해결의 실마리가 되기도 합니다.",
    icon: Brain
  },
  {
    id: 5,
    question: "프론트엔드와 백엔드 중 무엇이 더 중요한가요?",
    answer: "둘은 '자동차의 외관'과 '엔진'처럼 뗄 수 없는 관계입니다. 사용자와 직접 만나는 인터페이스(프론트엔드)와 데이터를 안전하게 처리하는 시스템(백엔드) 모두 서비스의 완성도를 위해 필수적입니다. 최근에는 두 영역을 아우르는 풀스택 접근도 많아지고 있습니다.",
    icon: Layers
  }
];

export function ContactSlide() {
  const [openId, setOpenId] = useState<number | null>(null);

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden py-20">
      {/* Background effects */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.15) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(6,182,212,0.15) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-4xl w-full mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-accent-purple/20 to-accent-cyan/20 border border-white/10 flex items-center justify-center shadow-[0_0_40px_rgba(139,92,246,0.3)] backdrop-blur-md"
          >
            <HelpCircle className="w-10 h-10 text-text-bright" strokeWidth={1.5} />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-text-bright mb-4"
          >
            자주 묻는 질문들
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-dim"
          >
            개발자에 대해 궁금한 점들을 미리 모아봤어요
          </motion.p>
        </div>

        {/* Accordion Grid */}
        <div className="space-y-4">
          {qnaData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <motion.button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center justify-between relative overflow-hidden
                  ${openId === item.id 
                    ? "bg-bg-surface border-accent-purple/50 shadow-[0_0_30px_rgba(139,92,246,0.15)]" 
                    : "bg-bg-surface/30 border-white/5 hover:bg-bg-surface/50 hover:border-white/10"
                  }`}
              >
                <div className="flex items-center gap-4 relative z-10">
                  <div className={`p-3 rounded-xl transition-colors duration-300 ${
                    openId === item.id ? "bg-accent-purple/20 text-accent-purple" : "bg-white/5 text-text-muted group-hover:text-text-bright"
                  }`}>
                    <item.icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <span className={`text-lg font-medium transition-colors ${
                    openId === item.id ? "text-text-bright" : "text-text-dim group-hover:text-text-bright"
                  }`}>
                    {item.question}
                  </span>
                </div>
                <ChevronDown 
                  className={`w-5 h-5 text-text-muted transition-transform duration-300 ${
                    openId === item.id ? "rotate-180 text-accent-purple" : ""
                  }`} 
                />
                
                {/* Active background glow */}
                {openId === item.id && (
                  <motion.div
                    layoutId="activeGlow"
                    className="absolute inset-0 bg-gradient-to-r from-accent-purple/5 via-transparent to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </motion.button>

              <AnimatePresence>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-2 pl-[5.5rem] pr-8 text-text-dim leading-relaxed border-l-2 border-accent-purple/20 ml-8 my-2">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Footer Message */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center flex items-center justify-center gap-2 text-text-muted text-sm"
        >
          <Sparkles className="w-4 h-4 text-accent-gold" />
          <span>더 궁금한 점이 있다면 언제든 물어봐주세요!</span>
        </motion.div>
      </div>
    </section>
  );
}
