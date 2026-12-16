# 프런트엔드 및 클라우드 배포 자동화 보고서

## 1. 실습 목적

프런트엔드 자동 배포, Pull Request 기반 Preview 환경, Docker 기반 배포 파이프라인 및 외부 클라우드 배포 자동화를 구현한다. 또한 헬스체크 및 모니터링을 통해 서비스의 안정성을 검증한다.

## 2. 기술 스택

| 구분 | 기술 |
|---|---|
| Frontend | HTML, CSS |
| Backend | Python 3.12 |
| Frontend Hosting | Vercel |
| Cloud Platform | Render |
| Container | Docker |
| CI/CD | GitHub Actions |
| Monitoring | Render Logs, Network Metrics |

## 3. 프런트엔드 배포

- Vercel과 GitHub Repository 연동 완료
- Production 최초 배포 성공
- 최초 배포 소요 시간: 4초
- main 브랜치 기반 자동 배포 환경 구성
- Feature 브랜치 기반 PR Preview 환경 구성
- Vercel Deployment 검사 성공
- Vercel Preview Comments 검사 성공

### 배포 URL

- [Production URL](https://practice-repo-tawny.vercel.app/)
- [Preview URL](https://practice-repo-git-feature-vercel-preview-hyewon-88cb.vercel.app/)
- [Preview Pull Request](https://github.com/hyewon0405/practice-repo/pull/27)

### 검증 결과

feature/vercel-preview 브랜치를 활용하여 Pull Request 기반 Preview Deployment를 구성하였다.

Vercel에서 자동으로 Preview 환경을 생성하였으며, GitHub Pull Request의 배포 검사를 통해 정상적으로 배포된 것을 확인하였다.

Production 최초 배포와 PR 자동 프리뷰 배포에 성공하였다. main 브랜치 변경 이후의 Production 자동 재배포는 별도 검증이 필요하다.

## 4. Docker 기반 배포 전략

GitHub Actions에서 Docker 이미지를 자동으로 빌드하고 컨테이너를 실행한 후 헬스체크를 수행하도록 구성하였다.

### 배포 파이프라인

GitHub Push / Pull Request → Docker Build → Container Test → Health Check → CI Checks Pass → Render Deploy → Monitoring

### 배포 전략

- Pull Request 단계에서 Docker 이미지 빌드 및 테스트 수행
- 컨테이너 실행 후 HTTP 응답 검증
- 헬스체크 실패 시 CI 작업 실패 처리
- main 브랜치를 운영 환경 배포 대상으로 지정
- Render를 활용한 Docker 컨테이너 배포
- 배포 이후 로그 및 네트워크 상태 모니터링

### Docker CI 실행 결과

| 실행 항목 | 결과 | 소요 시간 |
|---|---|---:|
| Docker Cloud Deployment CI #3 | Failure | 23초 |
| Docker Cloud Deployment CI #4 | Success | 20초 |
| Docker Cloud Deployment CI #5 | Success | 22초 |
| Docker Build/Test Job | Success | 18초 |

### 문제 해결 과정

초기 Docker 컨테이너 헬스체크 과정에서 Connection reset by peer 오류와 curl 종료 코드 56이 발생하였다.

이를 해결하기 위해 다음과 같이 워크플로우를 개선하였다.

- 서버 시작 대기 시간 10초 추가
- 연결 오류 발생 시 재시도 설정
- 최대 요청 시간 5초 설정
- IPv4 주소 127.0.0.1을 통한 헬스체크 수행

수정 이후 GitHub Actions에서 Docker 빌드 및 헬스체크에 성공하였으며, Pull Request #31을 main 브랜치에 반영하였다.

## 5. 클라우드 배포 자동화

- 클라우드 플랫폼: Render
- 배포 방식: Docker Container
- 인스턴스 유형: Free
- 배포 브랜치: main
- 백엔드 실행 포트: 10000
- 자동 배포 전략: CI 검사 통과 후 배포
- 배포 상태: Live
- 배포 Commit: 5ae1118
- 관련 Pull Request: #31

### 실제 배포 결과

| 항목 | 결과 |
|---|---|
| 배포 날짜 | 2026년 12월 17일 |
| 배포 시작 | 01:42:52 |
| 서버 실행 | 01:42:56 |
| 서비스 활성화 | 01:43:03 |
| 로그 기준 배포 소요 시간 | 11초 |
| 최초 배포 상태 | 성공 |

Render Events에서 Deploy live 상태를 확인하였으며, Application Logs에서 Your service is live 메시지를 확인하였다.

최초 클라우드 배포에 성공하였으며, 이후 코드 변경에 따른 자동 재배포는 별도 검증이 필요하다.

### Backend URL

https://practice-repo-2wak.onrender.com

## 6. 헬스체크 및 모니터링

### 헬스체크 설정

| 항목 | 설정값 |
|---|---|
| Health Check Path | /health |
| 정상 응답 코드 | HTTP 200 |
| 서버 실행 포트 | 10000 |
| Docker 헬스체크 주기 | 30초 |
| 요청 제한 시간 | 5초 |
| Docker 헬스체크 재시도 | 3회 |
| 로그 모니터링 | Render Logs |
| 네트워크 모니터링 | Render Network Metrics |

### 실제 검증 결과

| 검증 항목 | 결과 |
|---|---|
| Docker 이미지 빌드 | 성공 |
| Docker 컨테이너 실행 | 성공 |
| Render 클라우드 배포 | 성공 |
| 백엔드 서버 실행 | 성공 |
| GET / | HTTP 200 |
| GET /health | HTTP 200 |
| 배포 이벤트 모니터링 | 정상 확인 |
| 애플리케이션 로그 | 정상 확인 |
| 네트워크 모니터링 | 정상 확인 |
| 월간 네트워크 사용량 | 화면 표시 기준 0 MB |
| CPU 및 메모리 사용량 | 무료 플랜 제한 |
| 장애 알림 | 설정 여부 미검증 |

### 애플리케이션 로그 확인

- Server running on port 10000
- Your service is live
- GET /health HTTP/1.1 200
- GET / HTTP/1.1 200
- Detected service running on port 10000

위 로그를 통해 서버가 정상적으로 실행되고 있으며, 기본 API와 헬스체크 엔드포인트가 정상적으로 응답하는 것을 확인하였다.

초기 HEAD 요청에 대한 HTTP 501 응답과 favicon.ico 요청에 대한 HTTP 404 응답도 확인되었으나, 이후 기본 API 및 헬스체크 요청은 HTTP 200으로 정상 처리되었다.

### 네트워크 모니터링

Render Metrics에서 최근 12시간 동안의 네트워크 사용량과 배포 이벤트 타임라인을 확인하였다.

월간 Outbound Bandwidth 사용량은 화면 표시 기준 0 MB였다.

Render 무료 인스턴스의 특성상 CPU 및 메모리 사용량에 대한 상세 메트릭은 제공되지 않으므로 애플리케이션 로그, 네트워크 메트릭 및 헬스체크를 중심으로 서비스 상태를 모니터링하였다.

또한 무료 인스턴스는 일정 시간 동안 사용하지 않을 경우 절전 상태로 전환되어 최초 요청의 응답이 지연될 수 있다.

## 7. 관련 링크

### GitHub

- [GitHub Repository](https://github.com/hyewon0405/practice-repo)
- [GitHub Actions](https://github.com/hyewon0405/practice-repo/actions)
- [Docker Cloud Deployment Workflow](https://github.com/hyewon0405/practice-repo/blob/main/.github/workflows/cloud-deploy.yml)
- [Docker CI 실행 결과](https://github.com/hyewon0405/practice-repo/actions/runs/49848584311)
- [헬스체크 개선 Pull Request](https://github.com/hyewon0405/practice-repo/pull/31)

### Live Deployment

- [Frontend Production - Vercel](https://practice-repo-tawny.vercel.app/)
- [Frontend PR Preview](https://practice-repo-git-feature-vercel-preview-hyewon-88cb.vercel.app/)
- [Backend Production - Render](https://practice-repo-2wak.onrender.com)
- [Backend Health Check](https://practice-repo-2wak.onrender.com/health)

## 8. 결론

Vercel과 GitHub를 연동하여 프런트엔드 Production 배포 및 Pull Request 기반 Preview 환경을 구성하였다.

GitHub Actions를 활용하여 Docker 이미지 빌드, 컨테이너 실행 및 헬스체크 파이프라인을 구현하였으며, 초기 연결 오류를 해결하여 최종 CI 검사에 성공하였다.

외부 클라우드 플랫폼인 Render에 Docker 기반 백엔드 서비스를 배포하였으며, 운영 환경의 기본 API와 헬스체크에서 HTTP 200 응답을 확인하였다.

또한 Render Events, Logs 및 Network Metrics를 활용하여 서비스 운영 상태를 확인하였다. 이를 통해 프런트엔드 및 백엔드 배포, 컨테이너 테스트와 서비스 모니터링 환경을 구축하였다.
