---
layout: page
title: Triver — 한국 여행지 추천 서비스
description: Multi-Agent RAG · LangGraph · Qdrant · AWS · 최종 1위 · 앱 출시
img: projects/1_project.png
importance: 1
category: AI
purpose: "Multi-Agent RAG 설계를 통해 실서비스 수준의 여행지 추천 및 질의응답 기능 구현"
highlights:
  - "LangGraph Intent/Planner Agent 기반 의도 분석 및 여행 일정 수립"
  - "CLIP + BGE-M3 하이브리드 임베딩, Qdrant SparseDB 하이브리드 검색 및 Reranker 적용"
  - "AWS(EC2·RDS·S3) + GitHub Actions CI/CD, EventBridge Scheduler·CloudWatch 구축"
  - "병렬 처리·모델 최적화·SSE 적용으로 레이턴시 개선"
outcomes:
  - "전체 응답 20초 → 10초, 첫 답변 표시 4~5초 단축"
  - "LLM 7종 비교 후 모델 교체로 모델 TTFT 735ms → 499ms, 장소 검색 Recall 약 0.84"
  - "SK 네트웍스 FAMILY AI 캠프 최종 프로젝트 1위 (기업 참여 프로젝트 팀 우수상)"
  - "수료 후 React Native·FastAPI 앱으로 1인 재개발해 2026.09.29 출시, 운영 중"
---

<span class="badge bg-primary">SK 네트웍스 FAMILY AI 캠프</span> <span class="badge bg-success">🏆 최종 1위</span> <span class="badge bg-success">앱 출시</span>

**5명 (팀장/AI&Backend)** · **2개월** · Python · DBML · React

아키텍처 설계와 AWS 구축, 데이터 전처리 및 LangGraph 챗봇 담당

---

### 오픈소스

LangGraph · FastAPI · MySQL · Qdrant · GoogleSignIn

---

### LangGraph 설계

| 노드               | 역할                                              |
| ------------------ | ------------------------------------------------- |
| **Intent Agent**   | 사용자 질의 의도 분석, 다음 노드 결정             |
| **Planner Agent**  | 여행 일정 수립                                    |
| **Retriever Node** | SparseDB, 이미지·텍스트 하이브리드 검색, Reranker |
| **Executor Node**  | 최종 답변 출력                                    |

### 데이터 전처리

- 결측치 제거
- JSON 데이터를 LLM으로 정서적 데이터 보강
- 이미지는 photos Collection에 별도 저장

### Embedding Model

| 모델       | 용도             | 특징                                        |
| ---------- | ---------------- | ------------------------------------------- |
| **CLIP**   | Vision Embedding | 이미지·텍스트 교차 검색, 추상적 문장 검색   |
| **BGE-M3** | Text Embedding   | 다국어 지원, Sparse DB, CLIP 영어 한계 보완 |

### 아키텍처

- HTTPS + Route 53 / DB: RDS + Qdrant + S3 / CI/CD: GitHub Actions

---

### 앱 서비스 전환

수료 후 같은 서비스를 React Native·FastAPI 앱으로 1인 재개발해 2026.09.29 출시했으며, 현재 운영 중입니다.

- SSE 응답, 서버 권한 재검증
- 도구 호출 최대 6회·토큰 한도 적용 및 응답 시나리오 평가
