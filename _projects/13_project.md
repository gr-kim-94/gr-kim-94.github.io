---
layout: page
title: 펫로그
description: 시니어 반려동물 건강 기록 · 가입자 90명+ · React Native · Next.js · Supabase
img: projects/13_project.png
importance: 1
category: 운영 프로젝트
purpose: "노령견을 돌보며 필요했던 일상 기록을 남기고, 평소와 달라진 상태를 확인해 진료 때 전달하도록 지원"
highlights:
  - "식사·배변·발작 등 건강 기록 15종 이상을 하나의 이벤트 모델로 설계"
  - "최근 7일과 이전 21일의 개인 기준선을 비교하고, 기록이 부족하면 판단을 보류하는 규칙 기반 리포트"
  - "발작·혈토·혈변·혈뇨 같은 위험 증상은 1건만 있어도 표시"
outcomes:
  - "2026.04 iOS·Android 출시"
  - "가입자 90명 이상"
---

<span class="badge bg-success">Play Store 출시</span> <span class="badge bg-success">App Store 출시</span> <span class="badge bg-secondary">운영 프로젝트</span>

**React Native · Expo · Next.js · Supabase(PostgreSQL)**

시니어 반려동물 건강 기록 앱 · 1인 기획·개발·운영

---

### 핵심 구현

- 이메일 로그인, Google OAuth, Apple 로그인(iOS)
- 건강 기록을 하나의 이벤트 모델로 통합하고, 기존 테이블은 유지한 채 백필로 새 서버에 이전
- 기록한 날이 최근 7일 중 3일, 이전 21일 중 7일 이상일 때만 평소와 비교
- 위험도와 질환을 기준으로 우선순위를 정해 리포트 구성

---

### 개발 방식

- 코딩 에이전트로 계획 → 계획 검토 → 구현 → 테스트 → 리뷰 순서로 진행
- 다른 AI 모델로 코드 리뷰, Maestro로 시뮬레이터 QA

---

### App Store

[펫로그 다운로드](https://apps.apple.com/kr/app/%ED%8E%AB%EB%A1%9C%EA%B7%B8-%EC%8B%9C%EB%8B%88%EC%96%B4%ED%8E%AB-%EB%8D%B0%EC%9D%BC%EB%A6%AC-%EC%BC%80%EC%96%B4/id6762546544)
