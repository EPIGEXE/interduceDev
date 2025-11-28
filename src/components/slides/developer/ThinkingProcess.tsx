import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
    Brain,
    ChevronDown,
    Package,
    CreditCard,
    MapPin,
    UtensilsCrossed,
    Search,
    ShoppingCart,
    Truck,
    Bell,
    RotateCcw,
    Sparkles,
} from "lucide-react";
import { SectionHeader } from "../../layout/SectionHeader";

// 문제 분해 트리 구조
interface ProblemNode {
    id: string;
    title: string;
    icon: typeof Brain;
    children?: ProblemNode[];
    description?: string;
}

const problemTree: ProblemNode = {
    id: "root",
    title: "배달 앱 만들기",
    icon: Package,
    children: [
        {
            id: "menu",
            title: "메뉴 보여주기",
            icon: UtensilsCrossed,
            description: "음식점과 메뉴 목록을 화면에 표시",
            children: [
                {
                    id: "menu-1",
                    title: "음식점 목록 가져오기",
                    icon: Search,
                    description: "서버에서 데이터 요청",
                },
                {
                    id: "menu-2",
                    title: "카테고리별 분류",
                    icon: Package,
                    description: "한식, 중식, 양식 등",
                },
                {
                    id: "menu-3",
                    title: "검색 기능",
                    icon: Search,
                    description: "원하는 음식 찾기",
                },
            ],
        },
        {
            id: "order",
            title: "주문하기",
            icon: ShoppingCart,
            description: "장바구니에 담고 주문 요청",
            children: [
                {
                    id: "order-1",
                    title: "장바구니 담기",
                    icon: ShoppingCart,
                    description: "선택한 메뉴 저장",
                },
                {
                    id: "order-2",
                    title: "수량 조절",
                    icon: Package,
                    description: "더하기/빼기 버튼",
                },
                {
                    id: "order-3",
                    title: "주문 확인",
                    icon: Bell,
                    description: "최종 확인 화면",
                },
            ],
        },
        {
            id: "payment",
            title: "결제하기",
            icon: CreditCard,
            description: "안전하게 돈을 지불",
            children: [
                {
                    id: "pay-1",
                    title: "결제 수단 선택",
                    icon: CreditCard,
                    description: "카드, 계좌이체 등",
                },
                {
                    id: "pay-2",
                    title: "결제 처리",
                    icon: Package,
                    description: "결제 시스템 연동",
                },
                {
                    id: "pay-3",
                    title: "영수증 발급",
                    icon: Package,
                    description: "결제 완료 확인",
                },
            ],
        },
        {
            id: "delivery",
            title: "배달 추적",
            icon: Truck,
            description: "실시간으로 배달 상태 확인",
            children: [
                {
                    id: "del-1",
                    title: "라이더 위치",
                    icon: MapPin,
                    description: "GPS로 실시간 추적",
                },
                {
                    id: "del-2",
                    title: "예상 시간",
                    icon: Bell,
                    description: "도착 시간 계산",
                },
                {
                    id: "del-3",
                    title: "알림 보내기",
                    icon: Bell,
                    description: "도착 시 푸시 알림",
                },
            ],
        },
    ],
};

export function ThinkingProcess() {
    // ================================ 상태 관리 ================================
    const [expandedNodes, setExpandedNodes] = useState<Set<string>>(
        new Set(["root"])
    ); // 확장 노드
    const [selectedNode, setSelectedNode] = useState<string | null>(null); // 선택 노드
    const [showComplete, setShowComplete] = useState(false); // 완료 상태

    // ================================ 핸들러 ================================
	// 노드 토글
    const handleToggleNode = (nodeId: string) => {
        setExpandedNodes((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(nodeId)) {
                newSet.delete(nodeId);
            } else {
                newSet.add(nodeId);
            }
            return newSet;
        });
        setSelectedNode(nodeId);

        // 모든 노드가 펼쳐졌는지 체크
        if (nodeId !== "root") {
            const allExpanded = ["menu", "order", "payment", "delivery"].every(
                (id) => expandedNodes.has(id) || id === nodeId
            );
            if (allExpanded) {
                setTimeout(() => setShowComplete(true), 500);
            }
        }
    };

    // 초기화
    const handleReset = () => {
        setExpandedNodes(new Set(["root"]));
        setSelectedNode(null);
        setShowComplete(false);
    };

	// ================================ 렌더링 ================================
	// 노드 렌더링
    const renderNode = (node: ProblemNode, depth: number = 0) => {
        const isExpanded = expandedNodes.has(node.id);
        const isSelected = selectedNode === node.id;
        const hasChildren = node.children && node.children.length > 0;
        const Icon = node.icon;

        const colors = {
            0: {
                bg: "rgba(139,92,246,0.15)",
                border: "border-accent-purple/40",
                text: "text-accent-purple",
                glow: "rgba(139,92,246,0.3)",
            },
            1: {
                bg: "rgba(6,182,212,0.15)",
                border: "border-accent-cyan/40",
                text: "text-accent-cyan",
                glow: "rgba(6,182,212,0.3)",
            },
            2: {
                bg: "rgba(245,158,11,0.12)",
                border: "border-accent-gold/40",
                text: "text-accent-gold",
                glow: "rgba(245,158,11,0.3)",
            },
        };
        const colorSet = colors[Math.min(depth, 2) as keyof typeof colors];

        return (
            <div key={node.id} className="relative">
                {/* 연결선 */}
                {depth > 0 && (
                    <div
                        className="absolute left-0 top-0 w-6 h-6 border-l-2 border-b-2 rounded-bl-lg"
                        style={{ borderColor: "rgba(139,92,246,0.2)" }}
                    />
                )}

                <motion.button
                    onClick={() => hasChildren && handleToggleNode(node.id)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: depth * 0.1 }}
                    whileHover={hasChildren ? { scale: 1.02, x: 5 } : {}}
                    whileTap={hasChildren ? { scale: 0.98 } : {}}
                    className={`
            relative flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 text-left
            ${colorSet.border} ${
                        hasChildren ? "cursor-pointer" : "cursor-default"
                    }
            ${isSelected ? "ring-2 ring-offset-2 ring-offset-bg-deep" : ""}
          `}
                    style={{
                        backgroundColor: colorSet.bg,
                        marginLeft: depth > 0 ? "24px" : "0",
                        width: depth > 0 ? "calc(100% - 24px)" : "100%",
                        boxShadow: isSelected
                            ? `0 0 20px ${colorSet.glow}`
                            : "none",
                    }}
                >
                    {/* 아이콘 */}
                    <motion.div
                        animate={isSelected ? { rotate: [0, -10, 10, 0] } : {}}
                        transition={{ duration: 0.5 }}
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorSet.border} border`}
                        style={{ backgroundColor: colorSet.bg }}
                    >
                        <Icon
                            className={`w-5 h-5 ${colorSet.text}`}
                            strokeWidth={1.5}
                        />
                    </motion.div>

                    {/* 텍스트 */}
                    <div className="flex-1">
                        <h4 className="font-bold text-text-bright text-sm">
                            {node.title}
                        </h4>
                        {node.description && (
                            <p className="text-xs text-text-muted">
                                {node.description}
                            </p>
                        )}
                    </div>

                    {/* 펼치기 아이콘 */}
                    {hasChildren && (
                        <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ChevronDown
                                className={`w-4 h-4 ${colorSet.text}`}
                            />
                        </motion.div>
                    )}

                    {/* 클릭 힌트 */}
                    {hasChildren && !isExpanded && depth === 0 && (
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="absolute -right-2 -top-2 w-6 h-6 rounded-full bg-accent-purple/30 flex items-center justify-center"
                        >
                            <span className="text-xs text-accent-purple">
                                !
                            </span>
                        </motion.div>
                    )}
                </motion.button>

                {/* 자식 노드들 */}
                <AnimatePresence>
                    {isExpanded && hasChildren && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-2 space-y-2 overflow-hidden"
                        >
                            {node.children!.map((child) =>
                                renderNode(child, depth + 1)
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <section className="min-h-screen w-full flex items-center justify-center bg-bg-deep relative overflow-hidden">
            <SectionHeader section={3} title="사고방식" />

            {/* Background gradient */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 30% 20%, rgba(139,92,246,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(6,182,212,0.06) 0%, transparent 50%)",
                }}
            />

            {/* 완료 축하 파티클 */}
            <AnimatePresence>
                {showComplete && (
                    <>
                        {[...Array(15)].map((_, i) => {
                            // 고정된 패턴으로 파티클 위치 결정
                            const angle = (i / 15) * 360;
                            const radius = 40 + (i % 3) * 20;
                            const xPos =
                                50 + Math.cos((angle * Math.PI) / 180) * radius;
                            const yPos =
                                50 + Math.sin((angle * Math.PI) / 180) * radius;

                            return (
                                <motion.div
                                    key={i}
                                    initial={{
                                        opacity: 1,
                                        scale: 0,
                                        x: "50%",
                                        y: "50%",
                                    }}
                                    animate={{
                                        opacity: 0,
                                        scale: 1,
                                        x: `${xPos}%`,
                                        y: `${yPos}%`,
                                    }}
                                    exit={{ opacity: 0 }}
                                    transition={{
                                        duration: 1.2,
                                        delay: i * 0.05,
                                    }}
                                    className="absolute w-3 h-3 rounded-full"
                                    style={{
                                        background:
                                            i % 3 === 0
                                                ? "#8b5cf6"
                                                : i % 3 === 1
                                                ? "#06b6d4"
                                                : "#f59e0b",
                                    }}
                                />
                            );
                        })}
                    </>
                )}
            </AnimatePresence>

            <div className="slide-content relative z-10">
                <div className="slide-header">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="icon-box-lg mx-auto mb-3 rounded-full bg-accent-purple/10 border border-accent-purple/30 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.2)]"
                    >
                        <Brain
                            className="text-accent-purple"
                            strokeWidth={1.5}
                        />
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="slide-subtitle text-accent-purple"
                    >
                        개발자의 사고방식
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="slide-title mb-2"
                    >
                        복잡한 문제를{" "}
                        <span className="text-accent-cyan">작게 쪼개기</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="slide-desc"
                    >
                        각 항목을 클릭해서 문제가 어떻게 분해되는지 확인해보세요
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* 왼쪽: 문제 트리 - 스크롤 가능 영역 */}
                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="label-sm text-text-muted font-mono">
                                문제 분해 트리
                            </h3>
                            <motion.button
                                onClick={handleReset}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="btn-secondary flex items-center gap-2 bg-bg-surface/50 border border-white/10 text-text-muted hover:text-text-dim"
                            >
                                <RotateCcw size={12} />
                                초기화
                            </motion.button>
                        </div>

                        {/* 스크롤 가능한 트리 컨테이너 */}
                        <div
                            className="h-[380px] overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-accent-purple/30 scrollbar-track-transparent"
                            style={{
                                scrollbarWidth: "thin",
                                scrollbarColor:
                                    "rgba(139,92,246,0.3) transparent",
                            }}
                        >
                            {renderNode(problemTree)}
                        </div>
                    </div>

                    {/* 오른쪽: 설명 패널 */}
                    <motion.div
                        layout
                        className="lg:col-span-2 rounded-xl border border-accent-purple/20 bg-bg-surface/50 backdrop-blur-sm p-5 h-fit"
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-5 h-5 text-accent-gold" />
                            <h3 className="card-title">핵심 원리</h3>
                        </div>

                        <div className="space-y-3">
                            <div className="p-3 rounded-lg bg-accent-purple/10 border border-accent-purple/20">
                                <p className="label-sm text-accent-purple font-medium mb-1">
                                    Divide & Conquer
                                </p>
                                <p className="card-text">
                                    큰 문제를 작은 문제로 나누면
                                    <br />
                                    각각은 해결하기 쉬워져요
                                </p>
                            </div>

                            <div className="p-3 rounded-lg bg-accent-cyan/10 border border-accent-cyan/20">
                                <p className="label-sm text-accent-cyan font-medium mb-1">
                                    단계별 접근
                                </p>
                                <p className="card-text">
                                    "배달 앱 만들기"는 어렵지만
                                    <br />
                                    "버튼 만들기"는 쉬워요
                                </p>
                            </div>

                            <AnimatePresence>
                                {showComplete && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-3 rounded-lg bg-accent-gold/10 border border-accent-gold/30"
                                    >
                                        <p className="label-sm text-accent-gold font-bold mb-1">
                                            모든 문제를 분해했어요!
                                        </p>
                                        <p className="card-text">
                                            이제 각 작은 문제들을 하나씩
                                            해결하면
                                            <br />큰 프로젝트도 완성할 수 있어요
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* 진행률 */}
                        <div className="mt-4">
                            <div className="flex justify-between label-sm text-text-muted mb-2">
                                <span>분해 진행률</span>
                                <span>
                                    {Math.round((expandedNodes.size / 5) * 100)}
                                    %
                                </span>
                            </div>
                            <div className="h-2 bg-bg-elevated rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full"
                                    initial={{ width: "20%" }}
                                    animate={{
                                        width: `${Math.min(
                                            (expandedNodes.size / 5) * 100,
                                            100
                                        )}%`,
                                    }}
                                    transition={{ duration: 0.5 }}
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="hint-text text-center mt-4"
                >
                    개발자는{" "}
                    <span className="text-accent-purple">"어떻게 나눌까?"</span>
                    를 먼저 생각해요
                </motion.p>
            </div>
        </section>
    );
}
