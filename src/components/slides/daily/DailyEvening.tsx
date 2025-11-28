import { motion } from "framer-motion";
import { CheckCircle, BookOpen, Moon, RefreshCw, Coffee } from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

const eveningActivities = [
  {
    icon: CheckCircle,
    title: "오늘 한 일 정리",
    description: "뭘 했는지 기록하고, 내일 할 일을 정리해요",
  },
  {
    icon: BookOpen,
    title: "새로운 것 공부",
    description: "기술은 계속 변해서, 배움을 멈추면 뒤처져요",
  },
  {
    icon: Moon,
    title: "내일을 위한 휴식",
    description: "푹 쉬어야 내일도 좋은 코드를 쓸 수 있어요",
  },
];

export function DailyEvening() {
  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
      <SectionHeader section={4} title="저녁" />

      {/* Purple night glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 70%, rgba(139,92,246,0.1) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(139,92,246,0.05) 0%, transparent 40%)",
        }}
      />

      {/* Floating stars */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-accent-purple/40 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="slide-content relative z-10">
        <div className="slide-header">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="icon-box-lg mx-auto mb-3 rounded-full bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.2)]"
          >
            <Moon className="text-accent-purple" strokeWidth={1.5} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="slide-subtitle text-accent-purple"
          >
            PM 18:00 ~
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="slide-title"
          >
            저녁: 마무리
          </motion.h2>
        </div>

        <div className="max-w-2xl mx-auto space-y-6">
          {eveningActivities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.15 }}
                whileHover={{ x: index % 2 === 0 ? 8 : -8 }}
                className="group relative"
              >
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                  style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.15), transparent 70%)",
                    filter: "blur(15px)",
                  }}
                />

                <div className="flex items-center gap-5 p-5 bg-bg-surface/50 backdrop-blur-sm rounded-xl border border-accent-purple/20">
                  {/* Icon */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    className="icon-box-lg rounded-xl bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center flex-shrink-0"
                  >
                    <Icon className="text-accent-purple" strokeWidth={1.5} />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="card-title mb-1">
                      {activity.title}
                    </h3>
                    <p className="card-text">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="inline-block p-6 bg-bg-surface/50 rounded-2xl border border-accent-purple/20"
          >
            <p className="slide-title mb-2">
              이렇게 하루가 끝나면
            </p>
            <p className="slide-desc mb-4">
              다음 날 아침, 다시 커피 한 잔과 함께 시작해요
            </p>
            <div className="flex items-center justify-center gap-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <RefreshCw className="w-8 h-8 text-accent-purple" strokeWidth={1.5} />
              </motion.div>
              <Coffee className="w-8 h-8 text-accent-gold" strokeWidth={1.5} />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
