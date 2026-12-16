# 단위 테스트 및 TDD 실습 보고서

## 1. 실습 목적

단위 테스트를 활용하여 코드의 정확성과 안정성을 검증하고, 80% 이상의 코드 커버리지를 달성한다.

TDD의 Red-Green-Refactor 사이클을 적용하여 핵심 기능 5개를 구현하고 GitHub Actions를 통해 테스트 실행을 자동화한다.

## 2. 기술 스택

| 항목 | 기술 |
|---|---|
| 개발 언어 | JavaScript |
| 실행 환경 | Node.js 22 |
| 테스트 도구 | Node.js Test Runner |
| 검증 도구 | node:assert/strict |
| 커버리지 | Node.js Code Coverage |
| CI | GitHub Actions |
| 개발 방법론 | TDD |

## 3. 핵심 기능 구현

| 기능 | 함수명 | 주요 검증 내용 |
|---|---|---|
| 덧셈 | add | 정상 계산 및 음수 처리 |
| 뺄셈 | subtract | 정상 계산 및 음수 결과 |
| 곱셈 | multiply | 정상 계산 및 0의 곱셈 |
| 나눗셈 | divide | 소수 계산 및 0으로 나누기 예외 처리 |
| 평균 | average | 배열 평균 및 빈 배열 예외 처리 |

모든 기능에 잘못된 입력값을 처리하기 위한 검증 로직을 적용하였다.

## 4. TDD 개발 전략

### Red

실제 기능을 구현하기 전에 테스트 코드를 작성하여 요구사항을 정의하고, 기능이 구현되지 않은 상태에서 테스트 실패를 확인한다.

### Green

작성한 테스트를 통과할 수 있도록 실제 기능을 구현한다.

### Refactor

테스트 결과를 유지하면서 중복된 코드를 제거하고 가독성을 개선한다.

덧셈, 뺄셈, 곱셈, 나눗셈, 평균 계산 기능을 대상으로 Red-Green-Refactor 개발 과정을 적용하였다.

단계별 수행 기록은 feature/tdd-testing 브랜치의 커밋 및 GitHub Actions 실행 기록을 통해 확인할 수 있다.

## 5. 리팩터링

- validateNumbers 공통 입력 검증 함수 사용
- 중복된 숫자 검증 로직 제거
- 평균 계산 반복문을 reduce()로 개선
- 예외 처리 로직 유지
- 테스트를 활용한 기존 기능 유지 검증

## 6. 실제 단위 테스트 결과

| 테스트 항목 | 실행 결과 |
|---|---|
| calculator exports five functions | PASS |
| add | PASS |
| subtract | PASS |
| multiply | PASS |
| divide | PASS |
| average | PASS |

### 최종 실행 결과

| 측정 항목 | 실제 결과 |
|---|---:|
| 전체 테스트 | 6개 |
| 성공 | 6개 |
| 실패 | 0개 |
| 테스트 성공률 | 100% |
| 테스트 실행 시간 | 약 74.81ms |

모든 단위 테스트가 정상적으로 통과하였다.

## 7. 코드 커버리지 측정 결과

측정 대상: tdd-demo/calculator.js

| 측정 항목 | 목표 | 실제 결과 | 달성 여부 |
|---|---:|---:|---|
| Line Coverage | 80% | 100% | 달성 |
| Branch Coverage | 80% | 100% | 달성 |
| Function Coverage | 80% | 100% | 달성 |

모든 커버리지 항목에서 목표인 80%를 20%p 초과하여 달성하였다.

실제 GitHub Actions 실행 결과에서 calculator.js 파일의 미실행 코드 줄이 없음을 확인하였다.

## 8. CI 자동화

GitHub Actions를 활용하여 Push 및 Pull Request 발생 시 단위 테스트와 코드 커버리지 측정을 자동 실행하도록 구성하였다.

- Node.js 실행 환경 자동 설정
- 단위 테스트 자동 실행
- 코드 커버리지 자동 측정
- main 및 PR에서 커버리지 80% 미달 시 CI 실패 처리
- 커버리지 보고서 Artifact 업로드
- GitHub Actions Summary에 실행 결과 출력

최종 CI 실행에서 단위 테스트 6개와 코드 커버리지 검사가 정상적으로 통과하였다.

## 9. 오류 해결 과정

초기 테스트 실행 과정에서 MODULE_NOT_FOUND 오류가 발생하였다.

calculator.js와 calculator.test.js의 파일 경로 및 모듈 참조를 확인하여 문제를 해결하였다.

이후 테스트가 1개만 실행되고 커버리지 측정 대상이 표시되지 않는 문제를 발견하였다. 테스트 파일의 내용을 수정하여 6개의 단위 테스트가 실행되도록 구성하였다.

최종적으로 calculator.js가 실제 커버리지 측정 대상에 포함되었으며, 모든 단위 테스트가 성공하였다.

## 10. 관련 링크

- [GitHub Repository](https://github.com/hyewon0405/practice-repo)
- [GitHub Actions](https://github.com/hyewon0405/practice-repo/actions)
- [Calculator Source Code](../tdd-demo/calculator.js)
- [Unit Test Source Code](../tdd-demo/calculator.test.js)
- [TDD Coverage Workflow](../.github/workflows/tdd-coverage.yml)

## 11. 결론

TDD 개발 방법론을 적용하여 핵심 계산 기능 5개를 구현하고 단위 테스트와 코드 커버리지 측정을 자동화하였다.

최종 GitHub Actions 실행 결과 전체 테스트 6개가 성공하였으며, Line, Branch, Function Coverage에서 각각 100%를 달성하였다.

이를 통해 목표 커버리지 80%를 충족하였으며, 지속적인 테스트 자동화를 통해 코드의 안정성과 유지보수성을 높일 수 있는 개발 환경을 구축하였다.
