import { FieldConfig } from '../types';

/**
 * TODO: 각 필드 타입에 맞는 유효성 검사를 구현하세요.
 *
 * [validateField]
 * - field.type에 따라 다른 검증 로직을 적용합니다.
 * - switch 문 + Discriminated Union을 활용하면 각 case 블록에서 타입이 자동으로 좁혀집니다.
 *
 * 검증 규칙:
 *   'text'     → required이고 값이 비어있으면 에러 / maxLength 초과 시 에러
 *   'select'   → required이고 값이 빈 문자열이면 에러
 *   'checkbox' → required이고 값이 false면 에러
 *
 * 유효하면 null, 유효하지 않으면 에러 메시지(string) 반환
 *
 * [validateForm]
 * - 모든 필드를 순회하며 validateField를 호출합니다.
 * - 에러가 있는 필드만 포함한 객체를 반환합니다.
 */

export function validateField(field: FieldConfig, value: string | boolean): string | null {
  switch (field.type) {
    case 'text':
      if (field.required && value === '') return '이름은 필수 필드입니다.';
      if (field.maxLength && typeof value === 'string' && value.length > field.maxLength) return `최대 ${field.maxLength}자까지 입력할 수 있습니다.`;
      return null;
    case 'select':
      if (field.required && value === '') return '역할은 필수 필드입니다.';
      return null;
    case 'checkbox':
      if (field.required && value === false) return '이용약관은은 필수 필드입니다.';
      return null;
  }
  return null;
}

export function validateForm(
  fields: FieldConfig[],
  values: Record<string, string | boolean>,
): Record<string, string> {
  return fields.reduce((acc, field) => {
    const error = validateField(field, values[field.name]);
    if (error) {
      acc[field.name] = error;
    }
    return acc;
  }, {} as Record<string, string>);
}
