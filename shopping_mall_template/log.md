# 🎨 Development Log: Shopping Mall Template (WOODLAND)

본 문서는 프리미엄 브랜드 'WOODLAND'를 위한 랜딩 페이지 템플릿(`shopping_mall_template`)의 개발 및 디자인 가이드를 기록한 로그입니다.

## 📅 프로젝트 개요
- **목표**: 고품질 원목 마루 제품을 위한 미니멀하고 고급스러운 단일 제품 상세 페이지 템플릿 구축.
- **주요 기술 스택**: HTML5, CSS3 (Custom Properties), Vanilla JavaScript.
- **상태**: 범용 템플릿 구축 완료 (Production Ready).

---

## 🏗️ 디자인 시스템 및 구성 요소

### 1. 디자인 철학 (Design Philosophy)
- **Visual Tone**: Deep Navy (#2C3E50)와 Wood Accent (#8B5E3C) 컬러를 사용하여 신뢰감과 자연 친화적인 이미지 전달.
- **Typography**: 'Noto Sans KR'를 활용한 가독성 중심의 타이포그래피.
- **Layout**: 넓은 여백(Section Spacing: 100px)과 일관된 컨테이너 너비(1200px)를 통한 시각적 개방감 확보.

### 2. 주요 섹션 아키텍처
- **Sticky Navbar**: 상단 고정 및 Backdrop-filter(Blur) 효과를 적용한 세련된 내비게이션.
- **Hero Section**: 핵심 가치 전달을 위한 대형 배너, 가격 정보 및 소구점(Badge) 배치.
- **Feature Grid**: 제품의 4대 특장점을 아이콘과 함께 직관적으로 전달.
- **Spec Table**: 복잡한 규격 정보를 깔끔한 표 형식으로 구조화.
- **Responsive Web**: Flexbox와 Grid를 활용하여 모바일 기기에서도 최적화된 레이아웃 제공.

---

## 🛠 기술적 구현 특징
- **CSS Variable**: `--primary-color`, Spacing 등을 변수화하여 유지보수 및 브랜드 컬러 커스터마이징 용이성 확보.
- **Smooth Scrolling**: 외부 라이브러리 없이 Vanilla JS로 구현된 부드러운 앵커 이동 로직.
- **Semantic HTML**: SEO 및 웹 접근성을 고려한 시맨틱 태그(`nav`, `header`, `section`, `footer`) 활용.

---

## 📝 관리 및 커스터마이징
- **이미지 변경**: `placehold.co` 경로를 실제 제품 이미지 경로로 교체하여 즉시 사용 가능.
- **최종 업데이트**: 2025-12-26
- **상태**: 확장 및 커스터마이징 준비 완료.
