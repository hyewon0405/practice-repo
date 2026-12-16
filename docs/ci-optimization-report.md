# CI/CD 최적화 전후 비교 리포트

## 1. 최적화 목적

GitHub Actions 기반 CI/CD 파이프라인의 실행 효율성, 재사용성 및 배포 안정성을 개선한다.

## 2. 최적화 전후 비교

| 항목 | 최적화 전 | 최적화 후 |
|---|---|---|
| OS | Ubuntu, Windows | Ubuntu, Windows, macOS |
| Python 버전 | 3.11, 3.12 | 3.11, 3.12, 3.13 |
| Matrix 조합 | 4개 | 9개 |
| Reusable Workflow | 미적용 | 적용 |
| Composite Action | 미적용 | 적용 |
| pip 캐싱 | 미적용 | 적용 |
| 변경 파일 감지 | 미적용 | 적용 |
| 선택적 배포 | 브랜치 중심 | 브랜치, PR, 변경 파일 조건 |

## 3. 캐싱 성능 측정

- 측정 환경: Ubuntu, Python 3.12
- 측정 대상: Optimized Python CI-CD #6
- 측정 방법: 동일한 환경에서 캐싱 적용 여부에 따른 Job 실행 시간 비교

| 측정 항목 | 결과 |
|---|---:|
| 캐싱 미적용 | 9초 |
| 캐싱 적용 | 8초 |
| 실행 시간 단축 | 1초 |
| 성능 개선률 | 11.11% |

개선률 = (9 - 8) / 9 × 100 = 11.11%

이번 측정에서는 pip 캐싱 적용 시 실행 시간이 1초 감소하여 약 11.11%의 개선률을 기록하였다. 단일 측정 결과이므로 실행 환경에 따라 차이가 발생할 수 있다.

## 4. Matrix 확장 테스트

기존 4개 테스트 조합을 9개로 확장하여 테스트 환경을 125% 증가시켰다.

## 5. 워크플로우 재사용

- Reusable Workflow를 통해 공통 테스트 Job을 분리하였다.
- Composite Action을 통해 의존성 설치, Lint, Test 단계를 통합하였다.
- 중복 코드를 제거하고 유지보수성을 개선하였다.

## 6. 선택적 배포

- main 브랜치의 관련 파일 변경 시 배포
- feature 브랜치에서는 빌드 및 테스트만 실행
- Pull Request에서는 배포 생략
- README 및 보고서만 변경할 경우 해당 워크플로우 실행 생략

## 7. 결론

Matrix 확장, 워크플로우 재사용, 의존성 캐싱 및 선택적 배포를 적용하였다. 캐싱 벤치마크에서 11.11%의 실행 시간 개선률을 확인하였으며, 테스트 환경 확대와 코드 중복 제거를 통해 CI/CD 파이프라인을 개선하였다.

## 8. 실행 결과

- GitHub Repository: https://github.com/hyewon0405/practice-repo
- GitHub Actions: https://github.com/hyewon0405/practice-repo/actions
