# Photopot 디자인 시스템

`draft-to-storybook` skill로 생성된 **초기 디자인 시스템**입니다. 드래프트 화면(`app/consumer`, `app/business`, `app/admin` 등)은 그대로 두고, **토큰 레이어와 Atomic 컴포넌트 라이브러리 + Storybook** 뼈대를 추가했습니다.

---

## 스택

- **Framework**: Next.js 16.2.3 (App Router)
- **런타임**: React 19.2.4
- **언어**: TypeScript
- **스타일링**: Tailwind CSS v4 (`@theme inline` 기반)
- **Package Manager**: pnpm
- **Storybook**: 신규 추가 (`@storybook/nextjs-vite`) — 의존성 미설치 (아래 "설치" 참고)

## 발견된 기존 자산

`app/globals.css`에 브랜드 컬러 alias 8개(`--color-primary/…/--color-success`)가 있었고, 드래프트 화면들이 `text-primary` / `bg-warning` 같은 유틸리티로 직접 참조하고 있었습니다.

→ **alias는 모두 유지**한 채 semantic 레이어를 그 위에 얹었습니다. 기존 화면 코드는 깨지지 않습니다.

## 토큰 레이어 구조

```
Primitive (:root, --p-*)   →   Semantic (@theme inline, --color-*/--radius-*/--shadow-*/--text-*)   →   UI 코드
```

- **Primitive (raw)** — 색상 ramp, radius scale, shadow scale. `app/globals.css`의 `:root` 블록에 선언. `--p-brand-500`, `--p-neutral-200`, `--p-radius-3` 등.
- **Semantic (역할)** — 역할 기반 이름. `--color-background`, `--color-card-foreground`, `--radius-card`, `--shadow-card-hover` 등. `@theme inline`에 넣어 Tailwind v4 utility(`bg-card`, `text-foreground`, `rounded-card`, `shadow-card-hover`)가 자동 생성됩니다.
- **원칙: UI 코드는 semantic만 참조**합니다. primitive를 직접 쓰지 마세요.

### Color 토큰 (semantic)

| 카테고리 | 토큰 | 매핑 | 용도 |
|---|---|---|---|
| Surface | `--color-background` | `--p-surface-app` (#fff7fa) | 앱 배경 |
| Surface | `--color-card` | `--p-neutral-0` (#fff) | 카드 배경 |
| Surface | `--color-muted` | `--p-neutral-50` | 섹션 구분 |
| Foreground | `--color-foreground` | `--p-neutral-900` | 기본 텍스트 |
| Foreground | `--color-muted-foreground` | `--p-neutral-500` | 보조 텍스트 |
| Foreground | `--color-subtle-foreground` | `--p-neutral-400` | 가장 약한 텍스트 |
| Brand | `--color-brand` | `--p-brand-500` (#e85d93) | 브랜드 컬러 |
| Brand | `--color-brand-foreground` | `--p-neutral-0` | 브랜드 위 텍스트 |
| Brand | `--color-brand-subtle` | `--p-brand-50` | 브랜드 약한 배경 |
| Brand | `--color-accent` | `--p-brand-100` | 강조 배경 |
| Border | `--color-border` | `--p-neutral-200` | 기본 보더 |
| Border | `--color-border-muted` | `--p-neutral-100` | 약한 보더 |
| Status | `--color-destructive` / `-subtle` | danger ramp | 에러·삭제 |
| Status | `--color-warn` / `-subtle` | warning ramp | 경고·대기 |
| Status | `--color-ok` / `-subtle` | success ramp | 성공·완료 |
| Legacy | `--color-primary` / `-light` / `-dark` / `-bg` | brand ramp | **draft 호환용 alias** |

### Radius 토큰

| 토큰 | 값 | 용도 |
|---|---|---|
| `rounded-control` | 8px | 버튼·인풋 |
| `rounded-card` | 12px | 기본 카드 |
| `rounded-card-lg` | 16px | 강조 카드 |
| `rounded-icon-container` | 28px | 로고 컨테이너 |
| `rounded-pill` | 9999px | Pill·원형 |

### Shadow 토큰

| 토큰 | 용도 |
|---|---|
| `shadow-card` | 기본 카드 (저엘리베이션) |
| `shadow-card-hover` | 호버 상태 |
| `shadow-overlay` | 드롭다운·팝오버 |
| `shadow-modal` | 모달·시트 |

### Typography 토큰 (size)

| 토큰 | 크기 | 역할 |
|---|---|---|
| `text-display` | 36px | Hero 타이틀 |
| `text-title-lg` | 24px | 큰 섹션 타이틀 |
| `text-title` | 20px | 섹션 타이틀 |
| `text-title-sm` | 18px | 카드 제목 |
| `text-body-lg` | 16px | 강조 본문 |
| `text-body` | 14px | 기본 본문 |
| `text-label` | 12px | 폼 레이블·칩 |
| `text-caption` | 10px | 타임스탬프·마이크로 라벨 |

### Spacing

Tailwind v4의 4px-base 기본 스케일을 그대로 사용합니다. 가이드:
- **Component 간격**: `gap-1`~`gap-4`, `p-2`~`p-4`
- **Layout 간격**: `gap-6`~`gap-12`, `p-6`~`p-10`

## 컴포넌트 인벤토리 (초판)

### Atoms (5)

| 컴포넌트 | 역할 |
|---|---|
| `Button` | Primary / Secondary / Ghost / Destructive — sm/md/lg |
| `Badge` | 상태 표시 pill — brand / neutral / success / warn / destructive |
| `Input` | 기본 텍스트 입력 — sm/md, invalid 상태 |
| `KeywordPill` | 검색 키워드·카테고리 칩 (active/inactive) |
| `IconBadge` | 원형·사각형 아이콘 컨테이너 |

### Molecules (3)

| 컴포넌트 | 역할 |
|---|---|
| `Card` | surface / surface-lg / outlined — interactive 옵션 |
| `CategoryCircle` | 소비자 홈의 카테고리 원형 칩 |
| `FormField` | Label + Input + hint/error 묶음 (a11y 연결 포함) |

### Foundations (토큰 시각화)

`Foundations/Colors`, `Foundations/Typography`, `Foundations/Spacing`, `Foundations/Radius`, `Foundations/Shadow` — Storybook에서 토큰을 직접 확인하고 디자이너가 검증하는 entry.

## 설치 & 실행

Storybook 의존성은 **아직 설치되지 않았습니다**. 아래 명령으로 설치하세요(`pnpm` 기준).

```bash
pnpm add -D @storybook/nextjs-vite @storybook/react @storybook/addon-essentials @storybook/addon-a11y storybook
```

`package.json`에 스크립트 추가 권장:

```json
"scripts": {
  "storybook": "storybook dev -p 6006",
  "build-storybook": "storybook build"
}
```

실행:
```bash
pnpm storybook
```

## 확장 레시피

### 1. 새 semantic 컬러 추가
1. `app/globals.css`의 `:root`에 primitive가 이미 있는지 확인 (없으면 추가).
2. `@theme inline` 안에 `--color-<역할>: var(--p-<primitive>);` 추가.
3. 바로 `bg-<역할>` / `text-<역할>` 유틸리티 사용 가능.

### 2. Atom에 새 variant 추가
1. 해당 컴포넌트의 `VARIANT_CLASS` map에 한 줄 추가.
2. `Variant` 타입 유니온에 추가.
3. `.stories.tsx`에 `export const NewVariant: Story = { args: { variant: "new" } };` 추가.

### 3. 드래프트에서 반복되는 패턴을 Molecule로 승격
1. 동일 구조가 **2개 이상의 화면**에 나타나는지 먼저 확인.
2. `app/components/molecules/<Name>/<Name>.tsx` 생성, 기존 하드코딩 값을 semantic 토큰으로 치환하며 옮김.
3. `.stories.tsx` 추가, 최소 2가지 variant 시연.
4. 드래프트 화면은 당분간 그대로 두고, 개별 PR로 점진 마이그레이션.

## 디자이너 워크플로우

1. `pnpm storybook`으로 Storybook을 띄웁니다.
2. `Foundations/*`에서 토큰을, `Atoms/*` · `Molecules/*`에서 컴포넌트를 확인합니다.
3. 변경하고 싶은 부분은 Claude Code에 "이 Storybook의 Button 컴포넌트를 이렇게 고쳐줘"처럼 **컴포넌트 단위로** 의뢰하면, 드래프트 화면 전체에 자동 전파됩니다(해당 컴포넌트를 사용하도록 이후 마이그레이션되는 화면 기준).
4. 토큰값을 바꾸고 싶을 땐 `app/globals.css`의 semantic 레이어만 수정하면 됩니다.

## 의도적으로 뒤로 미룬 것 (follow-up)

- **드래프트 화면 → 신규 컴포넌트 마이그레이션**: `consumer/page.tsx` (1494줄), `business/page.tsx` (1831줄), `admin/page.tsx` (2040줄) 는 마크업과 로직이 강하게 얽혀 있어, 이번 패스에서 건드리면 버그 위험이 큽니다. 화면별 별도 PR로 진행 권장.
- **추가 Molecule 후보**: `StudioCard`, `BookingRow`, `StatSummary`, `SortDropdown`, `SearchBar`, `NotificationItem` — 드래프트에 반복 등장하지만 1차 패스에서는 보수적으로 제외.
- **Organism**: `AppHeader`, `BottomTabBar`, `PolicyArea` 등은 아직 한 화면에만 속해 있어 승격하지 않음.
- **다크 모드·반응형 variant**: 현재 시스템은 라이트 단일. `:root` 선언을 테마별로 분기시키면 확장 가능.
- **Motion 토큰**: skill 가이드에 따라 범위에서 제외.
- **Code Connect / Figma 매핑**: 디자이너 Figma와의 연결은 별도 단계.
