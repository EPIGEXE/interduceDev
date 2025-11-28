import { motion, AnimatePresence } from "framer-motion";
import { type ReactNode, useState } from "react";

interface SlideContainerProps {
    children: ReactNode[];
    currentSlide: number;
}

// 슬라이드 애니메이션 변수
const slideVariants = {
    enter: (direction: number) => ({
        y: direction > 0 ? "100%" : "-100%", // 다음: 아래에서 위로, 이전: 위에서 아래로
        opacity: 0,
    }),
    center: {
        y: 0, // 중앙에 위치
        opacity: 1,
    },
    exit: (direction: number) => ({
        y: direction < 0 ? "100%" : "-100%", // 다음: 위로 사라짐, 이전: 아래로 사라짐
        opacity: 0,
    }),
};

// 슬라이드 컨테이너 컴포넌트
export function SlideContainer({
    children,
    currentSlide,
}: SlideContainerProps) {
    // 방향과 이전 슬라이드 인덱스를 상태로 관리
    const [state, setState] = useState({
        prevSlide: currentSlide,
        direction: 1,
    });

    // props인 currentSlide가 변경되었을 때 상태 업데이트 (렌더링 중 업데이트)
    if (currentSlide !== state.prevSlide) {
        setState({
            prevSlide: currentSlide,
            direction: currentSlide > state.prevSlide ? 1 : -1,
        });
    }

    const { direction } = state;

    return (
        <div className="h-screen w-screen overflow-hidden relative bg-background">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                    key={currentSlide}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        y: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.3 },
                    }}
                    className="absolute inset-0"
                >
                    {children[currentSlide]}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
