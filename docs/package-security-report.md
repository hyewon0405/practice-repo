# npm 패키지 배포 및 보안 자동화 보고서

## 1. 실습 목적

GitHub Packages를 활용한 npm 패키지 배포 및 버전 관리, Docker 이미지 자동 배포, Dependabot 의존성 관리 및 보안 검사 자동화를 구현한다.

## 2. npm 패키지 배포

- 패키지명: @hyewon0405/practice-calculator
- 최초 배포 버전: 1.0.0
- 업데이트 버전: 1.0.1
- 배포 방식: GitHub Actions
- 배포 저장소: GitHub Packages

### 실행 결과

- Publish NPM and Docker #4: Success (25초)
- Publish NPM and Docker #5: Success (27초)

기존 버전의 중복 배포로 발생한 E409 오류를 해결하기 위해 이미 존재하는 버전의 npm 배포는 생략하고 Docker 배포를 계속 수행하도록 워크플로우를 개선하였다.

## 3. Docker 이미지 자동 배포

- 이미지명: ghcr.io/hyewon0405/practice-calculator
- 기반 이미지: node:22-alpine
- 배포 태그: 1.0.0, 1.0.1, latest
- 자동 Build 및 Push: 성공
- 로컬 실행 검증: 성공

### 로컬 실행 명령어

`docker pull ghcr.io/hyewon0405/practice-calculator:1.0.1`

`docker run --rm ghcr.io/hyewon0405/practice-calculator:1.0.1`

### 문제 해결 과정

Windows의 Virtual Machine Platform 기능이 비활성화되어 Docker 엔진이 실행되지 않는 문제가 발생하였다. 관리자 권한 PowerShell에서 해당 기능을 활성화하고 Windows를 재부팅하여 문제를 해결하였다.

## 4. Dependabot 정책

| 항목 | 설정 |
|---|---|
| 업데이트 스케줄 | 매주 월요일 오전 9시 |
| Patch 업데이트 | 그룹화 |
| Minor 업데이트 | 그룹화 |
| 자동 머지 대상 | npm Patch 업데이트 |
| 자동 머지 조건 | 테스트 및 보안 검사 통과 |
| Minor 및 Major | 수동 검토 |
| Docker 업데이트 | 매주 검사 |
| GitHub Actions 업데이트 | 매주 검사 |

## 5. 보안 검사 자동화

npm audit을 활용하여 Push, Pull Request 및 정기 실행 시 의존성 보안 검사를 수행하도록 구성하였다.

검사 결과는 audit-report.json 파일로 저장하며 GitHub Actions Artifact를 통해 확인할 수 있도록 구성하였다.

High 및 Critical 수준의 취약점이 발견될 경우 보안 검사를 실패 처리하도록 설정하였다.

### 보안 검사 결과

| 취약점 등급 | 발견 건수 |
|---|---:|
| Low | 0 |
| Moderate | 0 |
| High | 0 |
| Critical | 0 |
| Total | 0 |

## 6. 관련 링크

- Repository: https://github.com/hyewon0405/practice-repo
- Actions: https://github.com/hyewon0405/practice-repo/actions
- Packages: https://github.com/hyewon0405?tab=packages

## 7. 결론

GitHub Actions를 활용한 npm 패키지 버전 관리 및 배포, Docker 이미지 자동 빌드와 배포를 구현하고 로컬 실행을 검증하였다.

또한 Dependabot 정책과 npm audit 보안 검사 자동화를 구성하여 프로젝트의 유지보수성과 보안성을 개선하였다.
