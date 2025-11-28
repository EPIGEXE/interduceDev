// 슬라이드 구조 정의: 섹션 > 페이지
export interface SlideInfo {
  id: string;
  title: string;
  sectionId: string;
}

export interface SectionInfo {
  id: string;
  title: string;
  slides: SlideInfo[];
}

export const sections: SectionInfo[] = [
  {
    id: "hero",
    title: "시작",
    slides: [
      { id: "hero", title: "환영", sectionId: "hero" },
    ],
  },
  {
    id: "about",
    title: "소개",
    slides: [
      { id: "about", title: "나는 누구?", sectionId: "about" },
    ],
  },
  {
    id: "what-is-dev",
    title: "개발자란?",
    slides: [
      { id: "dev-definition", title: "정의", sectionId: "what-is-dev" },
      { id: "dev-roles", title: "역할", sectionId: "what-is-dev" },
      { id: "thinking-process", title: "사고방식", sectionId: "what-is-dev" },
      { id: "code-magic", title: "코드의 마법", sectionId: "what-is-dev" },
    ],
  },
  {
    id: "daily-life",
    title: "개발자의 하루",
    slides: [
      { id: "daily-intro", title: "하루 소개", sectionId: "daily-life" },
      { id: "daily-morning", title: "아침", sectionId: "daily-life" },
      { id: "daily-work", title: "업무", sectionId: "daily-life" },
      { id: "daily-tools", title: "도구들", sectionId: "daily-life" },
      { id: "daily-meetings", title: "협업", sectionId: "daily-life" },
      { id: "daily-evening", title: "저녁", sectionId: "daily-life" },
    ],
  },
  {
    id: "what-devs-make",
    title: "만드는 것들",
    slides: [
      { id: "everyday-tech", title: "일상 속 기술", sectionId: "what-devs-make" },
      { id: "tech-categories", title: "개발 분야", sectionId: "what-devs-make" },
      { id: "build-together", title: "함께 만들기", sectionId: "what-devs-make" },
      { id: "my-projects", title: "내 프로젝트", sectionId: "what-devs-make" },
      { id: "dev-value", title: "개발의 가치", sectionId: "what-devs-make" },
    ],
  },
  {
    id: "qna",
    title: "Q&A",
    slides: [
      { id: "qna-list", title: "예상 질문", sectionId: "qna" },
    ],
  },
];

// 평탄화된 슬라이드 목록 (인덱스로 접근용)
export const flatSlides: SlideInfo[] = sections.flatMap(section => section.slides);

// 슬라이드 인덱스로 섹션 정보 가져오기
export function getSectionBySlideIndex(slideIndex: number): SectionInfo | undefined {
  const slide = flatSlides[slideIndex];
  if (!slide) return undefined;
  return sections.find(s => s.id === slide.sectionId);
}

// 슬라이드 인덱스로 슬라이드 정보 가져오기
export function getSlideByIndex(slideIndex: number): SlideInfo | undefined {
  return flatSlides[slideIndex];
}

// 섹션의 시작 슬라이드 인덱스 가져오기
export function getSectionStartIndex(sectionId: string): number {
  let index = 0;
  for (const section of sections) {
    if (section.id === sectionId) return index;
    index += section.slides.length;
  }
  return -1;
}

// 총 슬라이드 수
export const TOTAL_SLIDES = flatSlides.length;
