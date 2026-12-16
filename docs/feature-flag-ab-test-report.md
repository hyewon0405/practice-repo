# Feature Flag 및 A/B 테스트 실습 보고서

## 1. 실습 목적

환경 변수 및 사용자 기반 Feature Flag 제어 기능을 구현하고, A/B 테스트의 사용자 할당 일관성과 이벤트 추적 기능을 검증한다.

## 2. 기술 스택

| 항목 | 기술 |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Vercel Functions, Node.js |
| Feature Flag | Environment Variables |
| User Assignment | SHA-256, localStorage |
| Event Tracking | Vercel Runtime Logs |
| Deployment | Vercel |

## 3. Feature Flag 구성

| Flag | 유형 | 기능 |
|---|---|---|
| FLAG_BANNER | Release Flag | 공지 배너 제어 |
| FLAG_DARK_MODE | Permissioning Flag | Beta 사용자 다크 모드 제공 |
| FLAG_RECOMMENDATIONS | Ops Flag | 추천 기능 활성화 및 비활성화 |

Vercel Environment Variables를 활용하여 소스코드 수정 없이 환경별 기능 활성화 여부를 제어하도록 구성하였다.

BETA_USERS 환경 변수를 활용하여 대상 사용자별 기능 제공 여부를 결정하도록 구현하였다.

### 환경 변수 구성

| 환경 변수 | 기본 설정값 |
|---|---|
| FLAG_BANNER | true |
| FLAG_DARK_MODE | true |
| FLAG_RECOMMENDATIONS | true |
| BETA_USERS | demo-beta |

### Feature Flag 검증 결과

Node.js 22.16.0 환경에서 API 소스코드와 동일한 로직을 실행하여 환경 변수 및 대상 사용자 기반 기능 제어를 검증하였다.

| 검증 항목 | 예상 결과 | 로컬 API 검증 결과 |
|---|---|---|
| FLAG_BANNER=true | 배너 활성화 | 성공 |
| FLAG_BANNER=false | 배너 비활성화 | 성공 |
| 일반 사용자 다크 모드 | OFF | 성공 |
| Beta 사용자 다크 모드 | ON | 성공 |
| FLAG_DARK_MODE=false | 전체 다크 모드 OFF | 성공 |
| FLAG_RECOMMENDATIONS=true | 추천 기능 활성화 | 성공 |
| FLAG_RECOMMENDATIONS=false | 추천 기능 비활성화 | 성공 |

환경 변수의 값과 사용자 그룹에 따라 API에서 반환하는 기능 활성화 상태가 정상적으로 변경되는 것을 확인하였다.

Beta 사용자 구분은 실습용 사용자 ID 기반으로 구현하였으며, 실제 서비스의 인증 및 접근 권한 관리와는 구분된다.

## 4. A/B 테스트 구성

실험명: cta-v1

### Variant A

- 파란색 버튼
- 버튼 문구: 시작하기
- 대조군
- 목표 할당 비율: 50%

### Variant B

- 초록색 버튼
- 버튼 문구: 지금 무료로 시작하기
- 실험군
- 목표 할당 비율: 50%

두 가지 버튼 디자인 및 문구에 대한 사용자 반응을 비교할 수 있도록 구성하였다.

## 5. 사용자 할당 일관성

사용자 ID와 실험 ID를 결합하여 SHA-256 해시값을 계산하고, 이를 기준으로 Variant A 또는 B에 배정하였다.

해시값을 0 이상 1 미만의 Bucket 값으로 변환하고, 0.5 미만인 경우 Variant A, 그 외에는 Variant B로 할당하도록 구현하였다.

localStorage를 활용하여 브라우저에서 사용자 ID를 유지하도록 구성하였다.

### 사용자 할당 검증 결과

동일한 사용자 ID로 API 로직을 각각 3회 호출하여 사용자 할당 일관성을 검증하였다.

| 사용자 | Bucket 값 | 최초 할당 | 반복 호출 결과 | 일관성 |
|---|---:|---|---|---|
| demo-regular | 0.886611 | B | B, B, B | 100% |
| demo-beta | 0.077747 | A | A, A, A | 100% |

총 6회의 API 로직 호출에서 동일한 사용자 ID에 동일한 Variant가 배정되는 것을 확인하였다.

따라서 사용자 할당이 무작위로 변경되지 않고 SHA-256 해시값을 기반으로 일관되게 유지되는 것을 검증하였다.

브라우저 새로고침 이후에도 사용자 ID를 유지하도록 localStorage 로직을 구성하였다.

## 6. 이벤트 추적

사용자가 실험 화면에 노출되거나 버튼을 클릭할 때 이벤트를 기록하도록 구현하였다.

| 이벤트 | 설명 |
|---|---|
| impression | 실험 화면 노출 |
| click | CTA 버튼 클릭 |

각 이벤트에는 다음 정보가 포함된다.

- experiment: 실험 ID
- userId: 사용자 ID
- variant: 사용자에게 할당된 실험 그룹
- event: 이벤트 종류
- timestamp: 이벤트 발생 시간

이벤트를 Vercel Functions로 전송하고 Runtime Logs에 기록하도록 구성하였다.

또한 브라우저의 localStorage에 최근 100개의 이벤트를 저장하여 실습 화면에서도 이벤트 기록을 확인할 수 있도록 구현하였다.

### 이벤트 추적 검증 결과

로컬 API 테스트에서 Variant A와 Variant B의 impression 및 click 이벤트를 각각 전송하였다.

| 검증 항목 | 결과 |
|---|---|
| Impression 이벤트 처리 | 성공 |
| Click 이벤트 처리 | 성공 |
| 사용자 ID 기록 | 성공 |
| Variant 정보 기록 | 성공 |
| 이벤트 발생 시간 기록 | 성공 |
| AB_EVENT 로그 출력 | 성공 |
| 이벤트 API 응답 | HTTP 200 |

총 4개의 테스트 이벤트가 정상적으로 처리되었다.

## 7. A/B 테스트 측정 결과

### 로컬 기능 검증 데이터

| 측정 항목 | Variant A | Variant B |
|---|---:|---:|
| 테스트 사용자 수 | 1명 | 1명 |
| 노출 횟수 | 1회 | 1회 |
| 클릭 횟수 | 1회 | 1회 |
| 노출당 클릭률 | 100% | 100% |
| 사용자 할당 일관성 | 100% | 100% |

클릭률 = 클릭 횟수 / 노출 횟수 × 100

Variant A = 1 / 1 × 100 = 100%

Variant B = 1 / 1 × 100 = 100%

### 결과 분석

두 Variant 모두 정상적으로 할당되었으며, 노출 및 클릭 이벤트가 정상적으로 기록되었다.

동일한 사용자 ID에 대한 반복 호출에서도 동일한 Variant가 반환되어 사용자 할당 일관성을 확인하였다.

위 측정값은 실제 서비스 이용자 통계가 아닌 기능 검증을 위해 생성한 로컬 테스트 데이터이다. 따라서 두 Variant 간 사용자 선호도 또는 통계적으로 유의한 성과 차이를 판단하는 근거로 사용하지 않는다.

## 8. 배포 및 관련 링크

Vercel을 활용한 Feature Flag 및 A/B 테스트 실습 페이지의 배포를 확인하였다.

- [GitHub Repository](https://github.com/hyewon0405/practice-repo)
- [Frontend Production](https://practice-repo-tawny.vercel.app/)
- [Feature Flag & A/B Test Demo](https://practice-repo-tawny.vercel.app/flags.html)
- [Experiment API Source Code](https://github.com/hyewon0405/practice-repo/blob/main/frontend-demo/api/experiment.mjs)
- [Frontend Source Code](https://github.com/hyewon0405/practice-repo/blob/main/frontend-demo/flags.html)

## 9. 결론

환경 변수 및 대상 사용자 기반 Feature Flag 3개를 구현하였다.

Release Flag, Permissioning Flag, Ops Flag를 활용하여 기능별 활성화 여부를 제어하도록 구성하였다.

또한 두 가지 A/B 테스트 Variant를 구현하고 SHA-256 기반 사용자 할당 로직을 적용하였다. 반복 API 호출 테스트를 통해 사용자 할당 일관성 100%를 확인하였다.

Impression 및 Click 이벤트의 처리와 로그 기록을 검증하여 실험 데이터 수집을 위한 환경을 구축하였다.

Vercel 프런트엔드 페이지의 배포를 확인하였으며, 운영 환경 변수 변경에 따른 화면 동작 및 Vercel Runtime Logs의 실제 이벤트 수집 결과는 추가 검증 대상으로 남겨 두었다.
