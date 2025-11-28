import { motion, AnimatePresence, Reorder } from "framer-motion";
import { useState } from "react";
import {
  Type,
  Image,
  Square,
  Trash2,
  RotateCcw,
  Sparkles,
  Check,
  GripVertical,
  Palette
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

interface BuildElement {
  id: string;
  type: "title" | "image" | "button";
  content: string;
  color?: string;
}

const availableElements = [
  { type: "title" as const, icon: Type, label: "제목", content: "나의 첫 웹페이지" },
  { type: "image" as const, icon: Image, label: "이미지", content: "placeholder" },
  { type: "button" as const, icon: Square, label: "버튼", content: "클릭하세요!" },
];

const colors = ["#8b5cf6", "#06b6d4", "#f59e0b", "#ec4899", "#10b981"];

export function BuildTogether() {
  const [elements, setElements] = useState<BuildElement[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const addElement = (type: "title" | "image" | "button", content: string) => {
    const newElement: BuildElement = {
      id: `${type}-${Date.now()}`,
      type,
      content,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setElements(prev => [...prev, newElement]);
  };

  const removeElement = (id: string) => {
    setElements(prev => prev.filter(el => el.id !== id));
    setIsComplete(false);
  };

  const changeColor = (id: string) => {
    setElements(prev => prev.map(el => {
      if (el.id === id) {
        const currentIndex = colors.indexOf(el.color || colors[0]);
        const nextIndex = (currentIndex + 1) % colors.length;
        return { ...el, color: colors[nextIndex] };
      }
      return el;
    }));
  };

  const reset = () => {
    setElements([]);
    setIsComplete(false);
    setShowCelebration(false);
  };

  const complete = () => {
    if (elements.length >= 2) {
      setIsComplete(true);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }
  };

  const renderElement = (element: BuildElement) => {
    switch (element.type) {
      case "title":
        return (
          <h3
            className="text-2xl font-bold"
            style={{ color: element.color }}
          >
            {element.content}
          </h3>
        );
      case "image":
        return (
          <div
            className="w-full h-24 rounded-lg flex items-center justify-center border-2 border-dashed"
            style={{ borderColor: element.color, backgroundColor: `${element.color}15` }}
          >
            <Image className="w-8 h-8" style={{ color: element.color }} />
          </div>
        );
      case "button":
        return (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 rounded-lg font-medium text-white"
            style={{ backgroundColor: element.color }}
          >
            {element.content}
          </motion.button>
        );
    }
  };

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
      <SectionHeader section={5} title="함께 만들기" />

      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 30% 30%, rgba(139,92,246,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 70%, rgba(6,182,212,0.06) 0%, transparent 50%)",
        }}
      />

      {/* Celebration particles */}
      <AnimatePresence>
        {showCelebration && (
          <>
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, scale: 0, x: "50%", y: "50%" }}
                animate={{
                  opacity: 0,
                  scale: 1,
                  x: `${50 + (Math.random() - 0.5) * 150}%`,
                  y: `${50 + (Math.random() - 0.5) * 150}%`
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, delay: i * 0.03 }}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  background: colors[i % colors.length]
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      <div className="slide-content relative z-10">
        <div className="slide-header">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="slide-subtitle text-accent-gold"
          >
            직접 만들어보기
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="slide-title mb-2"
          >
            나만의 <span className="text-accent-purple">웹페이지</span> 만들기
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="slide-desc"
          >
            아래 요소들을 추가해서 웹페이지를 만들어보세요
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 왼쪽: 요소 팔레트 */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="label-sm text-text-muted font-mono">요소 선택</h3>
              <motion.button
                onClick={reset}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center gap-2 bg-bg-surface/50 border border-white/10 text-text-muted hover:text-text-dim"
              >
                <RotateCcw size={12} />
                초기화
              </motion.button>
            </div>

            {/* 추가 가능한 요소들 */}
            <div className="grid grid-cols-3 gap-3">
              {availableElements.map((el, index) => {
                const Icon = el.icon;
                return (
                  <motion.button
                    key={el.type}
                    onClick={() => addElement(el.type, el.content)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 rounded-xl bg-bg-surface/50 border border-accent-purple/30 hover:border-accent-purple/60 transition-all flex flex-col items-center gap-2"
                  >
                    <div className="icon-box-sm rounded-lg bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center">
                      <Icon className="text-accent-purple" />
                    </div>
                    <span className="label-sm text-text-dim">{el.label}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* 힌트 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="p-4 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30"
            >
              <p className="label-sm text-accent-cyan">
                <span className="font-bold">TIP:</span> 요소를 클릭하면 캔버스에 추가돼요.<br/>
                드래그해서 순서를 바꿀 수 있어요!
              </p>
            </motion.div>

            {/* 완료 버튼 */}
            <motion.button
              onClick={complete}
              disabled={elements.length < 2}
              whileHover={elements.length >= 2 ? { scale: 1.02 } : {}}
              whileTap={elements.length >= 2 ? { scale: 0.98 } : {}}
              className={`btn-primary w-full flex items-center justify-center gap-2 transition-all ${
                elements.length >= 2
                  ? "bg-gradient-to-r from-accent-purple to-accent-cyan text-white shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                  : "bg-bg-surface/30 text-text-muted border border-white/10 cursor-not-allowed"
              }`}
            >
              <Check size={18} />
              {elements.length < 2 ? "2개 이상 요소를 추가하세요" : "웹페이지 완성!"}
            </motion.button>
          </div>

          {/* 오른쪽: 캔버스 (프리뷰) */}
          <motion.div
            layout
            className="rounded-xl overflow-hidden border border-accent-cyan/30 shadow-[0_0_40px_rgba(6,182,212,0.15)]"
          >
            {/* 브라우저 헤더 */}
            <div className="bg-bg-elevated px-4 py-3 flex items-center gap-4 border-b border-accent-cyan/20">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 bg-bg-surface rounded-md px-3 py-1 label-sm text-text-muted font-mono">
                my-first-webpage.com
              </div>
            </div>

            {/* 캔버스 영역 */}
            <div className="bg-white min-h-[350px] p-6">
              {elements.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-12 h-12 mb-3 text-gray-300" />
                  </motion.div>
                  <p className="label-sm">왼쪽에서 요소를 추가해보세요</p>
                </div>
              ) : (
                <Reorder.Group
                  axis="y"
                  values={elements}
                  onReorder={setElements}
                  className="space-y-4"
                >
                  {elements.map((element) => (
                    <Reorder.Item
                      key={element.id}
                      value={element}
                      className="relative group"
                    >
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="relative p-3 rounded-lg border-2 border-transparent hover:border-gray-200 transition-all cursor-grab active:cursor-grabbing"
                      >
                        {/* 드래그 핸들 */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 opacity-0 group-hover:opacity-100 transition-opacity">
                          <GripVertical className="w-4 h-4 text-gray-400" />
                        </div>

                        {renderElement(element)}

                        {/* 액션 버튼들 */}
                        <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); changeColor(element.id); }}
                            className="p-1.5 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors"
                          >
                            <Palette className="w-3 h-3 text-gray-600" />
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); removeElement(element.id); }}
                            className="p-1.5 rounded-md bg-red-100 hover:bg-red-200 transition-colors"
                          >
                            <Trash2 className="w-3 h-3 text-red-600" />
                          </button>
                        </div>
                      </motion.div>
                    </Reorder.Item>
                  ))}
                </Reorder.Group>
              )}
            </div>
          </motion.div>
        </div>

        {/* 완료 메시지 */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 p-4 rounded-xl bg-gradient-to-r from-accent-purple/20 to-accent-cyan/20 border border-accent-purple/30 text-center"
            >
              <p className="card-title mb-1">
                축하해요! 첫 번째 웹페이지를 만들었어요!
              </p>
              <p className="hint-text">
                개발자도 이렇게 요소들을 조합해서 웹사이트를 만들어요
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
