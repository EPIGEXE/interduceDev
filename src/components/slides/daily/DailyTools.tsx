import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Code2,
  Terminal,
  GitBranch,
  Search,
  Box,
  FolderOpen,
  ChevronRight,
  Sparkles,
  X
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

interface Tool {
  id: string;
  name: string;
  icon: typeof Code2;
  color: "purple" | "cyan" | "gold";
  shortDesc: string;
  fullDesc: string;
  analogy: string;
  features: string[];
}

const tools: Tool[] = [
  {
    id: "vscode",
    name: "VS Code",
    icon: Code2,
    color: "cyan",
    shortDesc: "코드 편집기",
    fullDesc: "개발자가 코드를 작성하는 메모장이에요. 하지만 일반 메모장과는 달리 코드를 예쁘게 색칠해주고, 오타도 잡아줘요.",
    analogy: "작가의 워드프로세서",
    features: ["코드 자동완성", "문법 오류 표시", "테마 커스터마이징"]
  },
  {
    id: "terminal",
    name: "터미널",
    icon: Terminal,
    color: "purple",
    shortDesc: "컴퓨터와 대화",
    fullDesc: "마우스 없이 키보드로만 컴퓨터에게 명령을 내리는 창이에요. 해커 영화에서 많이 보셨죠?",
    analogy: "컴퓨터와의 채팅창",
    features: ["빠른 명령 실행", "자동화 스크립트", "서버 접속"]
  },
  {
    id: "git",
    name: "Git",
    icon: GitBranch,
    color: "gold",
    shortDesc: "타임머신",
    fullDesc: "코드의 모든 변경 기록을 저장해서, 언제든 과거로 돌아갈 수 있어요. 실수해도 복구 가능!",
    analogy: "게임의 세이브 포인트",
    features: ["버전 관리", "협업 지원", "변경 이력 추적"]
  },
  {
    id: "devtools",
    name: "개발자 도구",
    icon: Search,
    color: "cyan",
    shortDesc: "웹페이지 엑스레이",
    fullDesc: "브라우저에서 F12를 누르면 나오는 도구예요. 웹페이지의 뼈대와 스타일을 모두 볼 수 있어요.",
    analogy: "웹사이트의 X-ray",
    features: ["HTML/CSS 검사", "네트워크 분석", "성능 측정"]
  },
  {
    id: "npm",
    name: "npm",
    icon: Box,
    color: "purple",
    shortDesc: "레고 블록 상자",
    fullDesc: "다른 개발자들이 만든 코드를 가져다 쓸 수 있는 거대한 창고예요. 바퀴를 새로 만들 필요 없어요!",
    analogy: "코드 레고 블록 상점",
    features: ["패키지 설치", "의존성 관리", "버전 관리"]
  },
  {
    id: "github",
    name: "GitHub",
    icon: FolderOpen,
    color: "gold",
    shortDesc: "코드 저장소",
    fullDesc: "전 세계 개발자들이 코드를 공유하는 곳이에요. 협업하고, 오픈소스에 기여할 수 있어요.",
    analogy: "개발자들의 SNS",
    features: ["코드 저장/공유", "협업 기능", "오픈소스 생태계"]
  },
];

const colorConfig = {
  purple: {
    bg: "rgba(139,92,246,0.15)",
    border: "border-accent-purple/40",
    text: "text-accent-purple",
    glow: "rgba(139,92,246,0.4)",
  },
  cyan: {
    bg: "rgba(6,182,212,0.15)",
    border: "border-accent-cyan/40",
    text: "text-accent-cyan",
    glow: "rgba(6,182,212,0.4)",
  },
  gold: {
    bg: "rgba(245,158,11,0.12)",
    border: "border-accent-gold/40",
    text: "text-accent-gold",
    glow: "rgba(245,158,11,0.4)",
  },
};

export function DailyTools() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [openedDrawers, setOpenedDrawers] = useState<Set<string>>(new Set());

  const handleDrawerClick = (toolId: string) => {
    setSelectedTool(toolId);
    setOpenedDrawers(prev => new Set([...prev, toolId]));
  };

  const selected = tools.find(t => t.id === selectedTool);

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
      <SectionHeader section={4} title="개발 도구" />

      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(6,182,212,0.08) 0%, transparent 50%)",
        }}
      />

      <div className="slide-content relative z-10">
        <div className="slide-header">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="slide-subtitle text-accent-cyan"
          >
            개발자의 도구들
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="slide-title mb-2"
          >
            마법사의 <span className="text-accent-purple">도구 서랍장</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="slide-desc"
          >
            서랍을 열어 개발자가 매일 사용하는 도구들을 구경해보세요
          </motion.p>
        </div>

        {/* 진행률 */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-bg-surface/50 border border-white/10">
            <Sparkles className="w-4 h-4 text-accent-gold" />
            <span className="label-sm text-text-muted">
              열어본 서랍: {openedDrawers.size} / {tools.length}
            </span>
          </div>
        </div>

        {/* 서랍장 UI */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            const colors = colorConfig[tool.color];
            const isOpened = openedDrawers.has(tool.id);
            const isSelected = selectedTool === tool.id;

            return (
              <motion.button
                key={tool.id}
                onClick={() => handleDrawerClick(tool.id)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`relative p-5 rounded-xl border-2 transition-all duration-300 text-left ${
                  isSelected ? colors.border : "border-white/10"
                }`}
                style={{
                  backgroundColor: isSelected ? colors.bg : "rgba(18,18,42,0.5)",
                  boxShadow: isSelected ? `0 0 30px ${colors.glow}` : "none",
                }}
              >
                {/* 서랍 손잡이 */}
                <div className="absolute top-1/2 -translate-y-1/2 right-3">
                  <motion.div
                    animate={isSelected ? { x: 5 } : { x: 0 }}
                    className={`w-2 h-8 rounded-full ${isOpened ? colors.border : "bg-white/20"} border`}
                    style={{ backgroundColor: isOpened ? colors.bg : undefined }}
                  />
                </div>

                {/* 아이콘 */}
                <motion.div
                  animate={isSelected ? { rotate: [0, -5, 5, 0] } : {}}
                  className={`icon-box-md rounded-lg ${colors.border} border flex items-center justify-center mb-3`}
                  style={{ backgroundColor: colors.bg }}
                >
                  <Icon className={`${colors.text}`} strokeWidth={1.5} />
                </motion.div>

                {/* 도구 이름 */}
                <h3 className="card-title mb-1">{tool.name}</h3>
                <p className={`label-sm ${colors.text}`}>{tool.shortDesc}</p>

                {/* 미확인 표시 */}
                {!isOpened && (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent-gold flex items-center justify-center"
                  >
                    <span className="text-xs text-bg-deep font-bold">!</span>
                  </motion.div>
                )}

                {/* 화살표 */}
                <div className="absolute bottom-3 right-3">
                  <motion.div animate={isSelected ? { x: 3 } : { x: [0, 3, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                    <ChevronRight className={`w-4 h-4 ${isSelected ? colors.text : "text-text-muted"}`} />
                  </motion.div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* 선택된 도구 상세 정보 */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              className="mt-6 overflow-hidden"
            >
              {(() => {
                const colors = colorConfig[selected.color];
                const Icon = selected.icon;

                return (
                  <div className={`p-5 rounded-2xl border ${colors.border} bg-bg-surface/50 backdrop-blur-sm`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`icon-box-lg rounded-xl ${colors.border} border flex items-center justify-center`}
                          style={{ backgroundColor: colors.bg }}
                        >
                          <Icon className={`${colors.text}`} />
                        </div>
                        <div>
                          <h3 className="card-title">{selected.name}</h3>
                          <p className={`label-sm ${colors.text}`}>
                            비유하자면: <span className="font-medium">{selected.analogy}</span>
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedTool(null)}
                        className="p-2 rounded-lg hover:bg-white/5 text-text-muted hover:text-text-dim"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <p className="card-text mb-4">{selected.fullDesc}</p>

                    <div className="flex flex-wrap gap-2">
                      {selected.features.map((feature, i) => (
                        <motion.span
                          key={feature}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          className={`px-3 py-1.5 rounded-lg ${colors.border} border`}
                          style={{ backgroundColor: colors.bg }}
                        >
                          <span className={`label-sm ${colors.text}`}>{feature}</span>
                        </motion.span>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 완료 메시지 */}
        <AnimatePresence>
          {openedDrawers.size === tools.length && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="hint-text text-center text-accent-gold mt-6"
            >
              모든 도구를 확인했어요! 이 도구들로 멋진 것들을 만들 수 있답니다
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
