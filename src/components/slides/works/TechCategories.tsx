import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Globe,
  Server,
  Smartphone,
  Database,
  Shield,
  Brain,
  Sparkles,
  Code2,
  Palette,
  Layers,
  Cpu,
  Cloud,
  Eye
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

interface DevField {
  id: string;
  title: string;
  icon: typeof Globe;
  color: "purple" | "cyan" | "gold";
  position: { x: number; y: number };
  shortDesc: string;
  fullDesc: string;
  skills: string[];
  makes: string[];
  whoFits: string;
}

const devFields: DevField[] = [
  {
    id: "frontend",
    title: "프론트엔드",
    icon: Palette,
    color: "purple",
    position: { x: 25, y: 30 },
    shortDesc: "사용자가 보는 화면",
    fullDesc: "웹사이트나 앱에서 사용자가 직접 보고 상호작용하는 부분을 만들어요. 버튼, 메뉴, 애니메이션 등 눈에 보이는 모든 것을 담당해요.",
    skills: ["HTML/CSS", "JavaScript", "React", "디자인 감각"],
    makes: ["웹사이트 UI", "인터랙션", "반응형 디자인"],
    whoFits: "시각적 결과물을 바로 보고 싶은 분"
  },
  {
    id: "backend",
    title: "백엔드",
    icon: Server,
    color: "cyan",
    position: { x: 75, y: 30 },
    shortDesc: "보이지 않는 서버",
    fullDesc: "사용자 눈에 보이지 않는 서버 쪽을 담당해요. 데이터 저장, 로그인 처리, 결제 시스템 등 뒤에서 실제로 일이 돌아가게 만들어요.",
    skills: ["Python/Java/Node.js", "데이터베이스", "API 설계", "서버 관리"],
    makes: ["API 서버", "데이터 처리", "인증 시스템"],
    whoFits: "논리적 사고와 시스템 설계를 좋아하는 분"
  },
  {
    id: "fullstack",
    title: "풀스택",
    icon: Layers,
    color: "gold",
    position: { x: 50, y: 15 },
    shortDesc: "프론트 + 백엔드",
    fullDesc: "프론트엔드와 백엔드를 모두 다루는 만능 개발자예요. 혼자서 서비스 전체를 만들 수 있어 스타트업에서 특히 인기가 많아요.",
    skills: ["프론트엔드 기술", "백엔드 기술", "DB", "배포"],
    makes: ["완전한 웹 서비스", "1인 프로젝트", "프로토타입"],
    whoFits: "전체 그림을 보고 싶고 다양한 기술이 궁금한 분"
  },
  {
    id: "mobile",
    title: "앱 개발",
    icon: Smartphone,
    color: "purple",
    position: { x: 15, y: 60 },
    shortDesc: "스마트폰 앱",
    fullDesc: "iOS나 Android 스마트폰에서 동작하는 앱을 만들어요. 카메라, GPS, 센서 등 스마트폰의 다양한 기능을 활용할 수 있어요.",
    skills: ["Swift/Kotlin", "React Native", "Flutter", "UI/UX"],
    makes: ["iOS/Android 앱", "하이브리드 앱", "모바일 게임"],
    whoFits: "내 손 안의 앱을 직접 만들고 싶은 분"
  },
  {
    id: "devops",
    title: "DevOps",
    icon: Cloud,
    color: "cyan",
    position: { x: 85, y: 60 },
    shortDesc: "배포와 운영",
    fullDesc: "개발한 서비스를 안정적으로 운영하고 자동으로 배포되게 만들어요. 서버가 멈추지 않게 관리하는 중요한 역할이에요.",
    skills: ["Linux", "Docker", "AWS/GCP", "CI/CD"],
    makes: ["자동화 파이프라인", "서버 인프라", "모니터링 시스템"],
    whoFits: "시스템을 안정적으로 유지하는 것에 관심 있는 분"
  },
  {
    id: "data",
    title: "데이터",
    icon: Database,
    color: "gold",
    position: { x: 35, y: 80 },
    shortDesc: "데이터 분석",
    fullDesc: "방대한 데이터에서 의미 있는 정보를 찾아내요. 비즈니스 의사결정에 필요한 인사이트를 제공하는 역할을 해요.",
    skills: ["SQL", "Python", "통계", "시각화 도구"],
    makes: ["데이터 분석 리포트", "대시보드", "추천 시스템"],
    whoFits: "숫자와 패턴을 찾는 것을 좋아하는 분"
  },
  {
    id: "security",
    title: "보안",
    icon: Shield,
    color: "cyan",
    position: { x: 65, y: 80 },
    shortDesc: "해킹 방어",
    fullDesc: "시스템을 해커로부터 보호해요. 취약점을 찾고 막는 일을 하며, 때로는 합법적으로 해킹을 시도해 보안을 테스트해요.",
    skills: ["네트워크", "암호화", "침투 테스트", "보안 도구"],
    makes: ["보안 시스템", "취약점 분석", "보안 정책"],
    whoFits: "퍼즐 풀듯이 보안 허점 찾기를 즐기는 분"
  },
  {
    id: "ai",
    title: "AI/ML",
    icon: Brain,
    color: "gold",
    position: { x: 50, y: 55 },
    shortDesc: "인공지능",
    fullDesc: "기계가 스스로 학습하고 판단하게 만들어요. 이미지 인식, 자연어 처리, 추천 알고리즘 등을 개발해요.",
    skills: ["Python", "수학/통계", "머신러닝", "딥러닝"],
    makes: ["AI 모델", "챗봇", "이미지 인식 시스템"],
    whoFits: "수학과 알고리즘에 관심 있는 분"
  },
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

// 연결선 정의: 관련 분야끼리 연결
const connections: [string, string][] = [
  ["frontend", "fullstack"],
  ["backend", "fullstack"],
  ["frontend", "mobile"],
  ["backend", "devops"],
  ["backend", "data"],
  ["data", "ai"],
  ["backend", "security"],
  ["devops", "security"],
  ["fullstack", "ai"],
];

export function TechCategories() {
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [visitedFields, setVisitedFields] = useState<Set<string>>(new Set());

  const handleSelect = (id: string) => {
    setSelectedField(id);
    setVisitedFields(prev => new Set([...prev, id]));
  };

  const selected = devFields.find(f => f.id === selectedField);

  // 선택된 노드와 연결된 노드들 찾기
  const connectedIds = selectedField
    ? connections
        .filter(([a, b]) => a === selectedField || b === selectedField)
        .flatMap(([a, b]) => [a, b])
        .filter(id => id !== selectedField)
    : [];

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
      <SectionHeader section={5} title="개발 분야" />

      {/* Background - 별 효과 (deterministic) */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => {
          const x = ((i * 37) % 100);
          const y = ((i * 53) % 100);
          const duration = 2 + (i % 3);
          const delay = (i % 5) * 0.4;
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/20"
              style={{ left: `${x}%`, top: `${y}%` }}
              animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.2, 1] }}
              transition={{ duration, repeat: Infinity, delay }}
            />
          );
        })}
      </div>

      <div className="slide-content relative z-10">
        <div className="slide-header mb-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="slide-subtitle text-accent-cyan"
          >
            개발자의 다양한 분야
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="slide-title mb-1"
          >
            어떤 <span className="text-accent-purple">개발자</span>가 되고 싶나요?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="slide-desc"
          >
            각 분야를 클릭해서 자세히 알아보세요
          </motion.p>
        </div>

        {/* 탐험 진행률 */}
        <div className="flex justify-center mb-4">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-bg-surface/50 border border-white/10">
            <Sparkles className="w-4 h-4 text-accent-gold" />
            <span className="label-sm text-text-muted">
              탐험: {visitedFields.size} / {devFields.length}
            </span>
            <div className="w-16 h-1.5 bg-bg-elevated rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan"
                animate={{ width: `${(visitedFields.size / devFields.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* 메인 컨텐츠: 월드맵 + 상세 패널 */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* 왼쪽: 월드맵 */}
          <div className="lg:col-span-3">
            <div className="relative h-[380px] rounded-2xl border border-white/10 bg-bg-surface/30 backdrop-blur-sm overflow-hidden">
              {/* 연결선들 */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <linearGradient id="devLineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(139,92,246,0.3)" />
                    <stop offset="50%" stopColor="rgba(6,182,212,0.3)" />
                    <stop offset="100%" stopColor="rgba(245,158,11,0.3)" />
                  </linearGradient>
                </defs>
                {connections.map(([fromId, toId], i) => {
                  const from = devFields.find(f => f.id === fromId);
                  const to = devFields.find(f => f.id === toId);
                  if (!from || !to) return null;

                  const isHighlighted = selectedField === fromId || selectedField === toId;

                  return (
                    <motion.line
                      key={i}
                      x1={`${from.position.x}%`}
                      y1={`${from.position.y}%`}
                      x2={`${to.position.x}%`}
                      y2={`${to.position.y}%`}
                      stroke={isHighlighted ? "rgba(139,92,246,0.6)" : "url(#devLineGradient)"}
                      strokeWidth={isHighlighted ? 2 : 1}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: isHighlighted ? 0.8 : 0.4 }}
                      transition={{ duration: 1, delay: i * 0.05 }}
                    />
                  );
                })}
              </svg>

              {/* 분야 노드들 */}
              {devFields.map((field, index) => {
                const Icon = field.icon;
                const colors = colorConfig[field.color];
                const isVisited = visitedFields.has(field.id);
                const isSelected = selectedField === field.id;
                const isConnected = connectedIds.includes(field.id);

                return (
                  <motion.button
                    key={field.id}
                    onClick={() => handleSelect(field.id)}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: 1,
                      scale: isSelected ? 1.1 : isConnected ? 1.05 : 1
                    }}
                    transition={{ delay: 0.2 + index * 0.08, type: "spring" }}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className={`absolute w-16 h-16 rounded-full ${colors.border} border-2 flex flex-col items-center justify-center cursor-pointer transition-all duration-300`}
                    style={{
                      left: `${field.position.x}%`,
                      top: `${field.position.y}%`,
                      transform: "translate(-50%, -50%)",
                      backgroundColor: colors.bg,
                      boxShadow: isSelected
                        ? `0 0 25px ${colors.glow}, 0 0 50px ${colors.glow}`
                        : isConnected
                        ? `0 0 20px ${colors.glow}`
                        : isVisited
                        ? `0 0 10px ${colors.glow}`
                        : "none",
                      zIndex: isSelected ? 10 : isConnected ? 5 : 1,
                    }}
                  >
                    <Icon className={`w-6 h-6 ${colors.text}`} strokeWidth={1.5} />
                    <span className={`text-[10px] font-medium mt-0.5 ${colors.text}`}>
                      {field.title}
                    </span>

                    {/* 미탐험 표시 */}
                    {!isVisited && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent-gold flex items-center justify-center"
                      >
                        <span className="text-[10px] text-bg-deep font-bold">?</span>
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 오른쪽: 상세 패널 */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-[380px] rounded-2xl border border-white/10 bg-bg-surface/50 backdrop-blur-sm p-5 overflow-y-auto"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: "rgba(139,92,246,0.3) transparent"
                  }}
                >
                  {(() => {
                    const colors = colorConfig[selected.color];
                    const Icon = selected.icon;

                    return (
                      <>
                        {/* 헤더 */}
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className={`icon-box-lg rounded-xl ${colors.border} border flex items-center justify-center`}
                            style={{ backgroundColor: colors.bg }}
                          >
                            <Icon className={`${colors.text}`} />
                          </div>
                          <div>
                            <h3 className={`card-title ${colors.text}`}>{selected.title}</h3>
                            <p className="label-sm text-text-muted">{selected.shortDesc}</p>
                          </div>
                        </div>

                        {/* 설명 */}
                        <p className="card-text mb-4">
                          {selected.fullDesc}
                        </p>

                        {/* 필요 기술 */}
                        <div className="mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Code2 className="w-4 h-4 text-accent-purple" />
                            <span className="label-sm font-medium text-text-bright">주요 기술</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {selected.skills.map((skill, i) => (
                              <motion.span
                                key={skill}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="px-2 py-1 label-sm rounded-md bg-accent-purple/10 border border-accent-purple/30 text-accent-purple"
                              >
                                {skill}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* 만드는 것 */}
                        <div className="mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Cpu className="w-4 h-4 text-accent-cyan" />
                            <span className="label-sm font-medium text-text-bright">만드는 것</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {selected.makes.map((item, i) => (
                              <motion.span
                                key={item}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.05 + 0.1 }}
                                className="px-2 py-1 label-sm rounded-md bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan"
                              >
                                {item}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        {/* 적합한 사람 */}
                        <div className={`p-3 rounded-lg ${colors.border} border`} style={{ backgroundColor: colors.bg }}>
                          <div className="flex items-center gap-2 mb-1">
                            <Eye className={`w-4 h-4 ${colors.text}`} />
                            <span className={`label-sm font-medium ${colors.text}`}>이런 분에게 추천</span>
                          </div>
                          <p className="card-text">
                            {selected.whoFits}
                          </p>
                        </div>

                        {/* 연결된 분야 */}
                        {connectedIds.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-white/10">
                            <span className="label-sm text-text-muted">관련 분야: </span>
                            {connectedIds.map((id, i) => {
                              const related = devFields.find(f => f.id === id);
                              if (!related) return null;
                              return (
                                <button
                                  key={id}
                                  onClick={() => handleSelect(id)}
                                  className="label-sm text-accent-purple hover:underline"
                                >
                                  {related.title}{i < connectedIds.length - 1 ? ", " : ""}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-[380px] rounded-2xl border border-white/10 bg-bg-surface/30 backdrop-blur-sm p-5 flex flex-col items-center justify-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-16 h-16 rounded-full bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center mb-4"
                  >
                    <Globe className="w-8 h-8 text-accent-purple" />
                  </motion.div>
                  <p className="hint-text text-center">
                    왼쪽 월드맵에서<br />
                    관심 있는 분야를 클릭해보세요
                  </p>
                  <div className="mt-4 flex gap-2">
                    {["purple", "cyan", "gold"].map((color) => (
                      <div
                        key={color}
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: colorConfig[color as keyof typeof colorConfig].solid }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 완료 메시지 */}
        <AnimatePresence>
          {visitedFields.size === devFields.length && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="hint-text text-center text-accent-gold mt-4"
            >
              모든 분야를 탐험했어요! 어떤 분야가 가장 끌리나요?
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
