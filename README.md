# TypeScript Form Builder 과제

TypeScript의 핵심 타입 기능을 활용하여 폼 빌더 시스템을 구현하는 과제입니다.

## 시작하기

```bash
npm install
npm test        # 테스트 실행 (전부 실패 상태)
npm run dev     # 개발 서버
```

## 과제 목표

현재 테스트는 **전부 실패**합니다. 아래 파일들을 구현하여 모든 테스트를 통과시키세요.

---

## 구현 파일

### 1. `src/types/index.ts` — 타입 정의

**FieldConfig** — Discriminated Union

세 가지 필드 타입을 하나의 Union으로 묶습니다.

| 타입 | 공통 필드 | 전용 필드 |
|------|-----------|-----------|
| `'text'` | type, name, label, required? | placeholder?, maxLength? |
| `'select'` | type, name, label, required? | options: { label, value }[] |
| `'checkbox'` | type, name, label, required? | 없음 |

**FormState\<T\>** — Generic + Utility Types

```ts
type FormState<T extends FormValues> = {
  values: T
  errors: ???   // Partial + Record 조합으로 구현
  isSubmitting: boolean
}
```

---

### 2. `src/utils/validators.ts` — 유효성 검사

```ts
validateField(field: FieldConfig, value: string | boolean): string | null
```

- `switch` 문 + Discriminated Union으로 타입별 분기
- `'text'`: required 검사, maxLength 초과 검사
- `'select'`: required이고 빈 문자열이면 에러
- `'checkbox'`: required이고 false면 에러
- 타입마다 **다른 에러 메시지** 반환

```ts
validateForm(fields: FieldConfig[], values: Record<string, string | boolean>): Record<string, string>
```

- 모든 필드를 순회하며 `validateField` 호출
- 에러가 있는 필드만 포함한 객체 반환

---

### 3. `src/hooks/useForm.ts` — 폼 상태 관리

```ts
useForm<T extends FormValues>(fields: FieldConfig[], initialValues: T)
```

반환값:

| 반환 | 설명 |
|------|------|
| `formState` | `FormState<T>` — values, errors, isSubmitting |
| `register(name)` | `{ value, onChange }` — onChange 호출 시 해당 에러 초기화 |
| `handleSubmit(onSubmit)` | 검증 후 통과 시에만 onSubmit 호출 |
| `setError(name, message)` | 특정 필드에 수동 에러 설정 |

---

### 4. `src/components/FormRenderer.tsx` — 렌더링

`fields` 배열을 순회하며 `field.type`에 따라 컴포넌트를 렌더링합니다.

```
'text'     → <TextField />
'select'   → <SelectField />
'checkbox' → <CheckboxField />
```

`switch` 문과 Discriminated Union을 활용하면 각 `case` 블록에서 타입이 자동으로 좁혀져
`maxLength`, `options` 등 타입 전용 props에 안전하게 접근할 수 있습니다.

---

## 제약 조건

- `any` 사용 금지 (`types/index.ts`의 TODO 두 줄 교체)
- 타입 단언(`as`) 남용 금지
- `FieldConfig`는 반드시 Discriminated Union으로 구현
- `FormState<T>`는 반드시 Generic으로 구현
- `Partial`, `Record` 중 최소 2개 사용

## 테스트

```bash
npm test
```

테스트는 런타임 동작만 검사합니다. 단, 올바른 런타임 구현을 위해서는 타입 시스템을 제대로 설계해야 합니다.

총 **30개** 테스트 케이스가 있습니다.

| 파일 | 테스트 수 | 검증 항목 |
|------|-----------|-----------|
| `validators.test.ts` | 12 | 타입별 검증 로직, 에러 메시지 구분 |
| `useForm.test.ts` | 13 | 상태 관리, 제출 흐름, 에러 초기화 |
| `FormRenderer.test.tsx` | 10 | 컴포넌트 렌더링, 이벤트 핸들링, 에러 표시 |

## 보너스

- `App.tsx`를 실행했을 때 폼이 정상 동작하도록 만들기 (`npm run dev`)
- 외부 API 제출 시 서버 에러를 `setError`로 표시하기
