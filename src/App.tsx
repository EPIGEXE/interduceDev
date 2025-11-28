import { useScrollSlide } from "./hooks/useScrollSlide";
import { SlideContainer } from "./components/layout/SlideContainer";
import { Navigation } from "./components/layout/Navigation";
import { TOTAL_SLIDES } from "./data/slideStructure";
import {
    HeroSlide,
    AboutSlide,
    DevDefinition,
    DevRoles,
    CodeMagic,
    ThinkingProcess,
    DailyIntro,
    DailyMorning,
    DailyWork,
    DailyEvening,
    DailyTools,
    DailyMeetings,
    EverydayTech,
    TechCategories,
    BuildTogether,
    MyProjects,
    DevValue,
    ContactSlide,
} from "./components/slides";

// 슬라이드 형태의 프로젝트
function App() {
    // ================================ Hooks ================================
    const {
        currentSlide, // 현재 슬라이드 인덱스
        goToSlide, // 특정 인덱스의 슬라이드 이동
        nextSlide, // 다음 슬라이드 이동
    } = useScrollSlide({
        totalSlides: TOTAL_SLIDES,
    });

    const slides = [
        // Section 1: Hero
        <HeroSlide key="hero" onNext={nextSlide} />,
        // Section 2: About
        <AboutSlide key="about" />,
        // Section 3: 개발자란?
        <DevDefinition key="dev-definition" />,
        <DevRoles key="dev-roles" />,
        <ThinkingProcess key="thinking-process" />,
        <CodeMagic key="code-magic" />,
        // Section 4: 개발자의 하루
        <DailyIntro key="daily-intro" />,
        <DailyMorning key="daily-morning" />,
        <DailyWork key="daily-work" />,
        <DailyTools key="daily-tools" />,
        <DailyMeetings key="daily-meetings" />,
        <DailyEvening key="daily-evening" />,
        // Section 5: 개발자가 만드는 것들
        <EverydayTech key="everyday-tech" />,
        <TechCategories key="tech-categories" />,
        <BuildTogether key="build-together" />,
        <MyProjects key="my-projects" />,
        <DevValue key="dev-value" />,
        // Section 6: Q&A
        <ContactSlide key="qna-list" />,
    ];

    return (
        <>
            <SlideContainer currentSlide={currentSlide}>
                {slides}
            </SlideContainer>
            <Navigation currentSlide={currentSlide} onNavigate={goToSlide} />
        </>
    );
}

export default App;
