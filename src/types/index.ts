/**
 * TODO: 아래 타입들을 올바르게 구현하세요.
 *
 * -----------------------------------------------------------------------
 * [1] FieldConfig — Discriminated Union
 * -----------------------------------------------------------------------
 * 세 가지 타입('text' | 'select' | 'checkbox')을 하나의 Union으로 묶습니다.
 * 공통 필드: type, name, label, required?
 *
 * type === 'text'     → placeholder?: string, maxLength?: number 추가
 * type === 'select'   → options: { label: string; value: string }[] 추가
 * type === 'checkbox' → 추가 필드 없음
 *
 * -----------------------------------------------------------------------
 * [2] FormState<T> — Generic + Utility Types
 * -----------------------------------------------------------------------
 * T extends FormValues 제약을 사용하세요.
 *
 * {
 *   values: T
 *   errors: ???   ← T의 키를 기반으로 선택적 에러 메시지 (Partial + Record 활용)
 *   isSubmitting: boolean
 * }
 *
 * -----------------------------------------------------------------------
 * [3] FormValues — 기본 타입 (변경 불필요)
 * -----------------------------------------------------------------------
 */

// ❌ any 사용 금지 — 아래 두 줄을 올바른 타입으로 교체하세요.
export type FieldConfig = {
    type: 'text' | 'select' | 'checkbox';
    name: string;
    label: string;
    required?: boolean;
    placeholder?: string;
    maxLength?: number;
    options?: { label: string; value: string }[];
};

export type FormValues = Record<string, string | boolean>;

export type FormState<T> = {
    values: T;
    errors: Partial<Record<keyof T, string>>;
    isSubmitting: boolean;
}
