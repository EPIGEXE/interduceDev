import { useState, useEffect, useCallback } from "react";

interface UseScrollSlideOptions {
    totalSlides: number; // 총 슬라이드 개수
    threshold?: number; // 스크롤 임계값
}

// 스크롤 슬라이드 훅
export function useScrollSlide({
    totalSlides,
    threshold = 50,
}: UseScrollSlideOptions) {

    // ================================ 상태 ================================
    const [currentSlide, setCurrentSlide] = useState(0); // 현재 슬라이드 인덱스
    const [isAnimating, setIsAnimating] = useState(false); // 애니메이션 상태

	// ================================ useEffect 함수 ================================
	// 특정 인덱스의 슬라이드 이동
    const goToSlide = useCallback(
        (index: number) => {
            if (isAnimating) return;
            if (index < 0 || index >= totalSlides) return;

            setIsAnimating(true);
            setCurrentSlide(index);

            setTimeout(() => {
                setIsAnimating(false);
            }, 800);
        },
        [isAnimating, totalSlides]
    );

    // 다음 슬라이드 이동
    const nextSlide = useCallback(() => {
        goToSlide(currentSlide + 1);
    }, [currentSlide, goToSlide]);

    // 이전 슬라이드 이동
    const prevSlide = useCallback(() => {
        goToSlide(currentSlide - 1);
    }, [currentSlide, goToSlide]);

 	// ================================ useEffect ================================
	// 윈도우 이벤트에 휠 스크롤, 터치, 키보드 이벤트 등록
    useEffect(() => {
        let touchStartY = 0;
        let accumulatedDelta = 0;

		// 휠로 슬라이드 이동
        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();
            accumulatedDelta += e.deltaY;

            if (Math.abs(accumulatedDelta) > threshold) {
                if (accumulatedDelta > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
                accumulatedDelta = 0;
            }
        };

		// 터치로 슬라이드 이동
        const handleTouchStart = (e: TouchEvent) => {
            touchStartY = e.touches[0].clientY;
        };

        const handleTouchEnd = (e: TouchEvent) => {
            const touchEndY = e.changedTouches[0].clientY;
            const diff = touchStartY - touchEndY;

            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        };

		// 키보드로 슬라이드 이동
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown" || e.key === " ") {
                e.preventDefault();
                nextSlide();
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                prevSlide();
            }
        };

        window.addEventListener("wheel", handleWheel, { passive: false });
        window.addEventListener("touchstart", handleTouchStart);
        window.addEventListener("touchend", handleTouchEnd);
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchend", handleTouchEnd);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [nextSlide, prevSlide, threshold]);

    return {
        currentSlide,
        isAnimating,
        goToSlide,
        nextSlide,
        prevSlide,
    };
}
