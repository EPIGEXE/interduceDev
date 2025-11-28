import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { cn } from "../../lib/utils";
import {
    sections,
    getSectionBySlideIndex,
    getSectionStartIndex,
    type SectionInfo,
} from "../../data/slideStructure";

interface NavigationProps {
    currentSlide: number;
    onNavigate: (index: number) => void;
}

// 네비게이션 컴포넌트
export function Navigation({ currentSlide, onNavigate }: NavigationProps) {
    // ================================ 상태 ================================
    const [hoveredSection, setHoveredSection] = useState<string | null>(null); // 마우스 호버 상태
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null); // 호버 시간 지연 참조

    // ================================ 상수 ================================
    const currentSection = getSectionBySlideIndex(currentSlide); // 현재 섹션

    // 언마운트 시 호버 시간 지연 초기화
    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    // ================================ 핸들러 ================================
    // 마우스 호버 시 상태 업데이트
    const handleMouseEnter = (id: string) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setHoveredSection(id);
    };

    // 마우스 벗어날 시 상태 업데이트
    const handleMouseLeave = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
            setHoveredSection(null);
        }, 300); // 300ms 지연을 통해 커서가 툴팁으로 이동할 수 있도록 함
    };

	// ================================ 유틸 함수 ================================
    // 섹션 내 슬라이드의 글로벌 인덱스 계산 (섹션 시작 인덱스 + 로컬 인덱스)
    const getGlobalSlideIndex = (section: SectionInfo, localIndex: number) => {
        return getSectionStartIndex(section.id) + localIndex;
    };

    return (
        <nav className="fixed right-10 top-1/2 -translate-y-1/2 z-50">
            {/* 배경 컨테이너 (블러를 줘서 네비게이션 요소를 더 잘 보이게 함) */}
            <div className="absolute inset-y-0 -left-5 -right-5 bg-black/20 backdrop-blur-md rounded-full border border-white/5 shadow-2xl" />

            {/* 연결 선 배경 */}
            <div className="absolute left-1/2 -translate-x-1/2 top-6 bottom-6 w-0.5 bg-white/10 rounded-full" />

            <div className="relative flex flex-col gap-8 py-8 px-3">
                {sections.map((section, sectionIndex) => {
                    const isCurrentSection = currentSection?.id === section.id;
                    const sectionStartIndex = getSectionStartIndex(section.id);
                    const isMultiPage = section.slides.length > 1;
                    const isHovered = hoveredSection === section.id;

                    // 섹션 3-5 (인덱스 2, 3, 4) 는 툴팁에 상세 목록 표시
                    const isComplexSection =
                        sectionIndex >= 2 && sectionIndex <= 4;

                    // 현재 섹션 내에서의 슬라이드 인덱스 계산
                    const currentSlideInSection = isCurrentSection
                        ? currentSlide - sectionStartIndex
                        : -1;

                    // 이 섹션까지 진행된 슬라이드 수
                    const isPastSection =
                        currentSlide >=
                        sectionStartIndex + section.slides.length;

                    return (
                        <div
                            key={section.id}
                            className="relative flex items-center justify-center"
                        >
                            {/* 섹션 도트 */}
                            <motion.button
                                onClick={() => onNavigate(sectionStartIndex)}
                                onMouseEnter={() =>
                                    handleMouseEnter(section.id)
                                }
                                onMouseLeave={handleMouseLeave}
                                className="relative flex items-center justify-center outline-none z-10"
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`${section.title} 섹션`}
                            >
                                {/* 활성 섹션에 대한 광택 효과 */}
                                {isCurrentSection && (
                                    <motion.div
                                        layoutId="navGlow"
                                        className="absolute inset-0 rounded-full"
                                        style={{
                                            background: `radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)`,
                                            filter: "blur(8px)",
                                            width: "200%",
                                            height: "200%",
                                            left: "-50%",
                                            top: "-50%",
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 300,
                                            damping: 30,
                                        }}
                                    />
                                )}

                                {/* 메인 도트 */}
                                <motion.div
                                    className={cn(
                                        "relative rounded-full transition-all duration-300 border-2",
                                        isCurrentSection
                                            ? `bg-accent-purple shadow-[0_0_15px_rgba(139,92,246,0.7)] border-transparent`
                                            : isPastSection
                                            ? `bg-accent-purple border-transparent`
                                            : `bg-bg-surface border-white/20 hover:bg-accent-purple/50`,
                                        isMultiPage ? "w-5 h-5" : "w-4 h-4"
                                    )}
                                    animate={
                                        isCurrentSection
                                            ? { scale: [1, 1.1, 1] }
                                            : {}
                                    }
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                />
                            </motion.button>

                            {/* 툴팁 / 서브 메뉴 */}
                            <div
                                onMouseEnter={() =>
                                    handleMouseEnter(section.id)
                                }
                                onMouseLeave={handleMouseLeave}
                                className={cn(
                                    "absolute right-full top-1/2 -translate-y-1/2 transition-all duration-300 mr-8 z-20",
                                    isHovered
                                        ? "opacity-100 translate-x-0 pointer-events-auto"
                                        : "opacity-0 translate-x-2 pointer-events-none"
                                )}
                            >
                                <div
                                    className={cn(
                                        "rounded-xl backdrop-blur-md shadow-2xl",
                                        `bg-bg-surface/95 border border-accent-purple/30 origin-right`,
                                        // 콘텐츠 유형에 따른 패딩 및 너비 조정
                                        isComplexSection
                                            ? "p-4 min-w-[160px]"
                                            : "px-4 py-2 whitespace-nowrap"
                                    )}
                                >
                                    {/* 섹션 제목 */}
                                    <div
                                        className={cn(
                                            "font-bold transition-colors",
                                            "text-accent-purple",
                                            isComplexSection
                                                ? "text-sm mb-2 pb-2 border-b border-white/10 uppercase tracking-wider"
                                                : "text-sm"
                                        )}
                                    >
                                        {section.title}
                                    </div>

                                    {/* 복잡한 섹션 (3-5)에 대한 서브 목록 */}
                                    {isComplexSection && (
                                        <div className="flex flex-col gap-1">
                                            {section.slides.map(
                                                (slide, slideIndex) => {
                                                    const globalIndex =
                                                        getGlobalSlideIndex(
                                                            section,
                                                            slideIndex
                                                        );
                                                    const isCurrent =
                                                        currentSlide ===
                                                        globalIndex;

                                                    return (
                                                        <button
                                                            key={slide.id}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                onNavigate(
                                                                    globalIndex
                                                                );
                                                            }}
                                                            className={cn(
                                                                "text-left text-sm py-1 px-2 rounded transition-colors w-full",
                                                                isCurrent
                                                                    ? `bg-accent-purple/10 text-accent-purple font-medium`
                                                                    : "text-text-muted hover:bg-white/5 hover:text-text-primary"
                                                            )}
                                                        >
                                                            {slide.title}
                                                        </button>
                                                    );
                                                }
                                            )}
                                        </div>
                                    )}

                                    {/* 화살표 */}
                                    <div
                                        className={cn(
                                            "absolute top-1/2 -translate-y-1/2 -right-1 w-2 h-2 rotate-45 border-t border-r bg-bg-surface",
                                            "border-accent-purple/30"
                                        )}
                                    />
                                </div>
                            </div>

                            {/* 서브 요소: 진행 인디케이터 (하단 도트) */}
                            {isMultiPage && isCurrentSection && (
                                <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+8px)] z-20">
                                    <div className="flex gap-1.5">
                                        {section.slides.map((slide, idx) => {
                                            const globalIndex =
                                                getGlobalSlideIndex(
                                                    section,
                                                    idx
                                                );
                                            const isCurrentSubSlide =
                                                idx === currentSlideInSection;
                                            const isPastSubSlide =
                                                idx < currentSlideInSection;

                                            return (
                                                <motion.button
                                                    key={slide.id}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onNavigate(globalIndex);
                                                    }}
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{
                                                        delay: idx * 0.1,
                                                    }}
                                                    className={cn(
                                                        "w-2 h-2 rounded-full transition-colors cursor-pointer hover:scale-125",
                                                        isCurrentSubSlide
                                                            ? "bg-accent-purple"
                                                            : isPastSubSlide
                                                            ? "bg-accent-purple/60"
                                                            : "bg-white/20 hover:bg-white/40"
                                                    )}
                                                    aria-label={`${slide.title} 슬라이드`}
                                                    title={slide.title}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* 다음 섹션으로 연결하는 선 */}
                            {sectionIndex < sections.length - 1 && (
                                <div
                                    className={cn(
                                        "absolute left-1/2 -translate-x-1/2 w-0.5 -z-10",
                                        isMultiPage && isCurrentSection
                                            ? "top-[calc(100%+1.5rem)] h-4"
                                            : "top-full h-6",
                                        isPastSection
                                            ? "bg-white/30"
                                            : "bg-white/5"
                                    )}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </nav>
    );
}
