# Git/GitHub & OSS Practice

Git, GitHub 및 오픈소스 소프트웨어(OSS) 실습을 위한 저장소입니다. GitHub 기반 협업, 프로젝트 관리, CI/CD 파이프라인, 패키지 배포 및 보안 자동화를 학습합니다.

## 1. 학습 목표

- GitHub 저장소 생성 및 관리
- README.md 및 프로젝트 문서 작성
- Commit을 통한 변경 사항 기록
- Git과 GitHub의 기본 사용법 학습
- 오픈소스 협업 및 프로젝트 관리
- GitHub Actions 기반 CI/CD 자동화
- 패키지 배포 및 의존성 보안 관리

## 2. DORA Metrics Dashboard

GitHub Actions를 이용하여 소프트웨어 개발 및 배포 성과를 측정하는 DORA 4대 지표를 수집합니다.

| 지표 | 설명 |
|---|---|
| Lead Time | 코드 변경부터 운영 환경 배포까지 걸리는 시간 |
| Deployment Frequency | 운영 환경에 배포하는 빈도 |
| MTTR | 장애 발생 후 서비스를 복구하는 데 걸리는 시간 |
| Change Failure Rate | 전체 변경 및 배포 중 장애를 발생시킨 비율 |

### 대시보드 시안

![DORA Dashboard](dashboard.svg)

![DORA Dashboard](pff.jpg)

## 3. Project Management

GitHub의 프로젝트 관리 기능을 활용하여 개발 일정과 작업 진행 상황을 관리합니다.

- GitHub Projects 기반 Kanban Board
- Backlog / To Do / In Progress / Review / Done
- Issue 및 Label 관리
- Sprint 및 Milestone 설정
- Bug Report 및 Feature Request 템플릿

### 관련 링크

- [Project Proposal](PROJECT_PROPOSAL.md)
- [GitHub Issues](https://github.com/hyewon0405/practice-repo/issues)
- [Milestones](https://github.com/hyewon0405/practice-repo/milestones)
- [GitHub Projects](https://github.com/users/hyewon0405/projects)

## 4. Open Source

본 프로젝트는 오픈소스 협업 학습을 위한 저장소입니다.

### Project Documents

- [License](LICENSE)
- [Contributing Guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

### Collaboration Rules

- Feature 브랜치 전략 사용
- Conventional Commits 적용
- Pull Request 기반 협업
- MUST, SHOULD 태그를 활용한 코드 리뷰
- 프로젝트 문서 및 협업 규칙 준수

### Wiki

프로젝트 개발 및 협업에 필요한 문서를 관리합니다.

- Getting Started
- Development Guide
- Troubleshooting

[GitHub Wiki 바로가기](https://github.com/hyewon0405/practice-repo/wiki)

## 5. CI/CD Pipeline

GitHub Actions를 활용하여 Python 프로젝트의 빌드, 테스트 및 배포를 자동화합니다.

### 주요 구현 기능

- Ruff 기반 Lint 자동 실행
- pytest 기반 Test 자동 실행
- Matrix 전략을 활용한 OS 및 Python 버전별 테스트
- GitHub Secrets를 활용한 민감정보 관리
- Build → Test → Deploy 의존성 구성
- Artifact 업로드 및 다운로드
- GitHub Pages 자동 배포

### 실행 결과

- [CI/CD Workflow](.github/workflows/python-ci-cd.yml)
- [GitHub Actions 실행 내역](https://github.com/hyewon0405/practice-repo/actions)
- [GitHub Pages 배포 사이트](https://hyewon0405.github.io/practice-repo/)

## 6. CI/CD Optimization

기존 CI/CD 파이프라인의 재사용성, 실행 효율성 및 배포 안정성을 개선합니다.

### 주요 최적화 기능

- Matrix 테스트 환경 확장
- Reusable Workflow 적용
- Composite Action을 활용한 중복 코드 제거
- pip 의존성 캐싱 적용
- 캐싱 전후 실행 시간 비교
- 브랜치 및 Pull Request 조건 설정
- 변경 파일 감지를 활용한 선택적 배포

### 최적화 전후 비교

| 비교 항목 | 최적화 전 | 최적화 후 |
|---|---|---|
| 운영체제 | Ubuntu, Windows | Ubuntu, Windows, macOS |
| Python 버전 | 3.11, 3.12 | 3.11, 3.12, 3.13 |
| Matrix 테스트 조합 | 4개 | 9개 |
| Reusable Workflow | 미적용 | 적용 |
| Composite Action | 미적용 | 적용 |
| 의존성 캐싱 | 미적용 | 적용 |
| 변경 파일 감지 | 미적용 | 적용 |
| 선택적 배포 | 기본 브랜치 조건 | 브랜치, PR 및 변경 파일 조건 |

### 관련 파일 및 보고서

- [Reusable Workflow](.github/workflows/reusable-python-test.yml)
- [Composite Action](.github/actions/python-check/action.yml)
- [CI/CD 최적화 전후 비교 리포트](docs/ci-optimization-report.md)

## 7. Package Publishing and Security

GitHub Packages를 활용하여 npm 패키지 및 Docker 이미지를 배포하고, 의존성 관리와 보안 검사를 자동화합니다.

### npm Package Publishing

- 패키지명: @hyewon0405/practice-calculator
- GitHub Packages 기반 패키지 배포
- 버전 업데이트: 1.0.0 → 1.0.1
- GitHub Actions 기반 자동 배포

### Docker Build and Push

- Docker 이미지 자동 빌드
- GitHub Container Registry(GHCR) 이미지 배포
- 버전별 이미지 태그 관리
- Docker Desktop을 활용한 로컬 실행 검증

**Docker 이미지 실행 명령어**

`docker pull ghcr.io/hyewon0405/practice-calculator:1.0.1`

`docker run --rm ghcr.io/hyewon0405/practice-calculator:1.0.1`

### Dependabot

- 매주 월요일 오전 9시 npm 의존성 업데이트 검사
- Patch 및 Minor 업데이트 그룹화
- Patch 업데이트 조건부 자동 머지
- 테스트 및 보안 검사 통과 조건 설정
- Docker 및 GitHub Actions 의존성 관리

### Security Scan

- npm audit 기반 의존성 취약점 검사
- Push 및 Pull Request 발생 시 자동 검사
- 정기 보안 검사
- High 및 Critical 취약점 발견 시 검사 실패 처리
- 보안 검사 결과 JSON Artifact 자동 생성

### 관련 파일 및 보고서

- [npm 프로젝트](npm-demo/)
- [Package Publishing Workflow](.github/workflows/publish-packages.yml)
- [Dependabot Configuration](.github/dependabot.yml)
- [Dependabot Auto Merge](.github/workflows/dependabot-auto-merge.yml)
- [Security Audit Workflow](.github/workflows/security-audit.yml)
- [GitHub Packages](https://github.com/hyewon0405?tab=packages)
- [패키지 배포 및 보안 자동화 보고서](docs/package-security-report.md)

## 8. Reports

OSS 실습 과정에서 작성한 결과 보고서를 확인할 수 있습니다.

| 보고서 | 주요 내용 | 바로가기 |
|---|---|---|
| CI/CD 최적화 전후 비교 리포트 | Matrix, 캐싱, Reusable Workflow | [Report](docs/ci-optimization-report.md) |
| 패키지 배포 및 보안 자동화 보고서 | npm, Docker, Dependabot, npm audit | [Report](docs/package-security-report.md) |
| 프런트엔드 및 클라우드 배포 자동화 보고서 | Vercel, Render, 헬스체크, 모니터링 | [Report](docs/cloud-deployment-report.md) |
| Feature Flag 및 A/B 테스트 보고서 | 기능 토글, 사용자 할당, 이벤트 추적 | [Report](docs/feature-flag-ab-test-report.md) |
| 단위 테스트 및 TDD 실습 보고서 | TDD, 단위 테스트, 코드 커버리지 100% | [Report](docs/tdd-coverage-report.md) |
| LLM 사용자 피드백 및 A/B 테스트 보고서 | LLM 페르소나 10개, CTR 측정 | [Report](docs/user-feedback-ab-study-report.md) |

## 9. Quick Links

- [GitHub Repository](https://github.com/hyewon0405/practice-repo)
- [GitHub Actions](https://github.com/hyewon0405/practice-repo/actions)
- [GitHub Issues](https://github.com/hyewon0405/practice-repo/issues)
- [Pull Requests](https://github.com/hyewon0405/practice-repo/pulls)
- [GitHub Wiki](https://github.com/hyewon0405/practice-repo/wiki)
- [GitHub Packages](https://github.com/hyewon0405?tab=packages)
- [GitHub Pages](https://hyewon0405.github.io/practice-repo/)

## 10. License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.

## 11. Cloud Deployment and Monitoring

Vercel과 Render를 활용하여 프런트엔드 및 백엔드 배포 자동화 환경을 구성합니다.

### 주요 구현 기능

- Vercel 프런트엔드 자동 배포
- Pull Request 기반 Preview 환경
- Docker 이미지 빌드 및 컨테이너 테스트
- Render 기반 클라우드 컨테이너 배포
- HTTP Health Check
- Application Logs 및 Network Monitoring

### Deployment Results

| 항목 | 결과 |
|---|---|
| Vercel 최초 배포 | Success (4초) |
| PR Preview | Success |
| Docker Build and Test | Success |
| Render 최초 배포 | Success (로그 기준 11초) |
| Health Check | HTTP 200 |
| Log Monitoring | 확인 완료 |
| Network Monitoring | 확인 완료 |

### Live URLs

- [Frontend Production - Vercel](https://practice-repo-tawny.vercel.app/)
- [Frontend PR Preview](https://practice-repo-git-feature-vercel-preview-hyewon-88cb.vercel.app/)
- [Backend Production - Render](https://practice-repo-2wak.onrender.com)
- [Backend Health Check](https://practice-repo-2wak.onrender.com/health)

### Related Documents

- [Cloud Deployment Workflow](.github/workflows/cloud-deploy.yml)
- [Frontend Source Code](frontend-demo/)
- [Backend Source Code](backend-demo/)
- [프런트엔드 및 클라우드 배포 자동화 보고서](docs/cloud-deployment-report.md)

## 12. Feature Flags and A/B Testing

환경 변수와 대상 사용자에 따른 기능 제어 및 A/B 테스트 환경을 구현합니다.

### Feature Flags

| Flag | 유형 | 기능 |
|---|---|---|
| FLAG_BANNER | Release Flag | 공지 배너 제어 |
| FLAG_DARK_MODE | Permissioning Flag | Beta 사용자 다크 모드 |
| FLAG_RECOMMENDATIONS | Ops Flag | 추천 기능 제어 |

### A/B Testing

- Variant A: 파란색 버튼 / 시작하기
- Variant B: 초록색 버튼 / 지금 무료로 시작하기
- 목표 사용자 할당 비율 50:50
- SHA-256 기반 일관된 사용자 할당
- localStorage 기반 사용자 ID 유지
- Impression 및 Click 이벤트 추적
- Vercel Runtime Logs 기반 이벤트 기록

### Local Verification Results

| 검증 항목 | 결과 |
|---|---|
| Feature Flag 3개 제어 | 성공 |
| 환경 변수 기반 ON/OFF | 성공 |
| 대상 사용자 기반 기능 제어 | 성공 |
| 사용자 할당 일관성 | 100% |
| Impression 이벤트 처리 | 성공 |
| Click 이벤트 처리 | 성공 |

위 결과는 로컬 API 기능 검증을 기준으로 하며 실제 운영 사용자 통계와는 구분합니다.

### Related Documents

- [Feature Flag 및 A/B 테스트 실습 페이지](https://practice-repo-tawny.vercel.app/flags.html)
- [Experiment API](frontend-demo/api/experiment.mjs)
- [Feature Flag Source Code](frontend-demo/flags.html)
- [Feature Flag 및 A/B 테스트 보고서](docs/feature-flag-ab-test-report.md)

## 13. Unit Testing and TDD

Node.js Test Runner를 활용하여 단위 테스트 및 코드 커버리지 측정을 자동화합니다.

### 주요 구현 기능

- 덧셈, 뺄셈, 곱셈, 나눗셈, 평균 계산 기능 구현
- Red-Green-Refactor 사이클 적용
- 정상값, 경계값 및 예외 처리 테스트
- 공통 입력 검증 함수를 활용한 리팩터링
- GitHub Actions 기반 단위 테스트 자동화
- 80% 커버리지 기준 적용
- Coverage Report Artifact 생성

### Test Results

| 측정 항목 | 실제 결과 |
|---|---:|
| 핵심 기능 | 5개 |
| 전체 단위 테스트 | 6개 |
| 성공 | 6개 |
| 실패 | 0개 |
| 테스트 성공률 | 100% |
| 테스트 실행 시간 | 74.81ms |

### Coverage Results

| 커버리지 항목 | 목표 | 실제 결과 |
|---|---:|---:|
| Line Coverage | 80% | 100% |
| Branch Coverage | 80% | 100% |
| Function Coverage | 80% | 100% |

GitHub Actions 실행 결과 모든 단위 테스트가 통과하였으며, 모든 커버리지 항목에서 목표 기준인 80%를 초과하여 달성하였습니다.

### Related Documents

- [Calculator Source Code](tdd-demo/calculator.js)
- [Unit Test Source Code](tdd-demo/calculator.test.js)
- [TDD Coverage Workflow](.github/workflows/tdd-coverage.yml)
- [단위 테스트 및 TDD 실습 보고서](docs/tdd-coverage-report.md)
- [GitHub Actions 실행 결과](https://github.com/hyewon0405/practice-repo/actions)

- ## 14. LLM Persona Feedback and A/B Study

LLM 페르소나 기반 사용자 평가 및 Feature Flag 기반 A/B 테스트 운영 환경을 구성합니다.

### 주요 구현 기능

- 사용자 시나리오 기반 코드 생성
- 서로 다른 LLM 사용자 페르소나 10개 구성
- 사용자 피드백 기반 UI 개선
- Feature Flag 기반 14일 A/B 실험
- SHA-256 기반 사용자 할당
- Supabase 기반 이벤트 저장
- Live 및 QA 데이터 분리
- 주차별 CTR 집계

### LLM Persona Evaluation

| 항목 | 모의 평가 결과 |
|---|---:|
| 평가 페르소나 | 10개 |
| Variant A 선호 | 40% |
| Variant B 선호 | 60% |

### Initial Event Tracking Results

| 항목 | 초기 검증 결과 |
|---|---:|
| 전체 노출 기록 | 7회 |
| 전체 클릭 기록 | 5회 |
| 클릭 미발생 | 2회 |
| Variant A 이벤트 저장 | Success |
| Variant B 이벤트 저장 | Success |
| Live 및 QA 데이터 분리 | Success |

위 수치는 초기 기능 검증 결과이며, 2주간의 운영 성과는 실험 종료 후 분석합니다.

### Related Documents

- [사용자 경험 실험 페이지](https://practice-repo-tawny.vercel.app/study.html)
- [QA 테스트 페이지](https://practice-repo-tawny.vercel.app/study.html?qa=1)
- [Study Source Code](frontend-demo/study.html)
- [AB Study API](frontend-demo/api/study.mjs)
- [LLM 사용자 피드백 및 A/B 테스트 보고서](docs/user-feedback-ab-study-report.md)
