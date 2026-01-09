# 🏗️ Global Development Log: 쇼핑몰 (대장간)

본 문서는 '쇼핑몰' 프로젝트 전체의 아키텍처, 모듈별 개발 현황 및 기술적 통합 과정을 기록한 통합 로그입니다.

## 🌟 프로젝트 비전: '대장간 (Forge)'
- **Concept**: 장인 정신을 기반으로 한 프리미엄 도구 및 자재 쇼핑몰.
- **Identity**: Dark-mode 기반의 미니멀리즘, Amber 포인트 컬러를 통한 고급스러운 UI/UX 지향.

---

## 🏗️ 시스템 아키텍처 및 모듈별 현황

### 1. 실시간 데이터 연동 (Data Integration)
- **위치**: `[데이타 연동]` 폴더
- **핵심 기술**: Google Apps Script (GAS) + SWR (Stale-While-Revalidate)
- **상태**: **v2.0 안정화**
- **내용**: 
    - 구글 스프레드시트 데이터를 JSON API로 변환하여 실시간 동기화.
    - LocalStorage 캐싱(6시간) 및 Skeleton UI를 통한 로딩 성능 극대화.

### 2. UI/UX 디자인 및 애니메이션 (Design & Animation)
- **위치**: `[애니메이션]`, `[기획]` 폴더
- **핵심 기술**: Vanta.js (Waves), Three.js, Google Fonts (Outfit)
- **상태**: **Premium UI 적용 완료**
- **내용**:
    - 대장간 브랜드 정체성을 담은 다이나믹한 배경 애니메이션 구현.
    - 반응형 레이아웃 및 Glassmorphism 버튼 디자인 적용.

### 3. 쇼핑몰 플랫폼 API 통합 (Automation & MCP)
- **위치**: `[카페24_MCP]` 폴더
- **핵심 기술**: Cafe24 Admin API, OAuth 2.0, Python (Token Manager)
- **상태**: **API 인증 체계 구축 완료**
- **내용**:
    - Cafe24 쇼핑몰 연동을 위한 액세스 토큰 발급 및 자동 갱신 프로세스 구축.
    - 상품 데이터 조회 및 동기화를 위한 기반 인프라 확보.

---

## 🛠 공통 기술 스택 (Global Stack)
- **Frontend**: HTML5, Vanilla JavaScript, CSS3
- **Backend**: Google Apps Script, Python (Automation)
- **Storage**: LocalStorage, Google Sheets
- **Design**: Vanta.js, CSS Flex/Grid, Google Fonts

---

## 📅 향후 로드맵
- [ ] Cafe24 상품 데이터와 구글 스프레드시트 실시간 양방향 동기화 고도화.
- [ ] 관리자 전용 데이터 대시보드 및 자동 재고 관리 시스템 확장.
- [ ] 사용자 맞춤형 견적서 자동 생성 및 이메일 발송 기능 통합.

---
## 📝 관리 정보
- **최종 업데이트**: 2025-12-26
- **총괄 책임**: Antigravity (Senior Full-Stack Engineer Persona)
