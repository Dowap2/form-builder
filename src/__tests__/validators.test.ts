import { validateField, validateForm } from '../utils/validators';

/**
 * validators 테스트
 *
 * 실패 원인 분석:
 *   - validateField가 null만 반환 → required 검증 미구현
 *   - text/select/checkbox가 동일한 에러 메시지 → 타입별 분기 미구현
 *   - validateForm이 빈 객체 반환 → validateField 호출 미구현
 */

describe('validateField — text', () => {
  const field = {
    type: 'text',
    name: 'username',
    label: '이름',
    required: true,
    maxLength: 10,
  };

  it('required 필드가 비어있으면 에러를 반환한다', () => {
    expect(validateField(field, '')).not.toBeNull();
  });

  it('maxLength를 초과하면 에러를 반환한다', () => {
    expect(validateField(field, '12345678901')).not.toBeNull();
  });

  it('유효한 값이면 null을 반환한다', () => {
    expect(validateField(field, 'hello')).toBeNull();
  });

  it('required가 false이고 빈 값이면 null을 반환한다', () => {
    expect(validateField({ ...field, required: false }, '')).toBeNull();
  });
});

describe('validateField — select', () => {
  const field = {
    type: 'select',
    name: 'role',
    label: '역할',
    required: true,
    options: [{ label: '관리자', value: 'admin' }],
  };

  it('required 필드가 선택되지 않으면 에러를 반환한다', () => {
    expect(validateField(field, '')).not.toBeNull();
  });

  it('선택된 경우 null을 반환한다', () => {
    expect(validateField(field, 'admin')).toBeNull();
  });
});

describe('validateField — checkbox', () => {
  const field = {
    type: 'checkbox',
    name: 'agree',
    label: '동의',
    required: true,
  };

  it('required 체크박스가 체크되지 않으면 에러를 반환한다', () => {
    expect(validateField(field, false)).not.toBeNull();
  });

  it('체크된 경우 null을 반환한다', () => {
    expect(validateField(field, true)).toBeNull();
  });
});

describe('validateField — 타입별 에러 메시지 구분', () => {
  it('text 필드와 checkbox 필드의 에러 메시지가 다르다', () => {
    const textError = validateField(
      { type: 'text', name: 'a', label: 'a', required: true },
      '',
    );
    const checkboxError = validateField(
      { type: 'checkbox', name: 'b', label: 'b', required: true },
      false,
    );

    expect(textError).not.toBeNull();
    expect(checkboxError).not.toBeNull();
    // 타입별 분기 없이 공통 메시지만 반환하면 이 테스트가 실패합니다.
    expect(textError).not.toBe(checkboxError);
  });

  it('text 필드와 select 필드의 에러 메시지가 다르다', () => {
    const textError = validateField(
      { type: 'text', name: 'a', label: 'a', required: true },
      '',
    );
    const selectError = validateField(
      { type: 'select', name: 'b', label: 'b', required: true, options: [] },
      '',
    );

    expect(textError).not.toBeNull();
    expect(selectError).not.toBeNull();
    expect(textError).not.toBe(selectError);
  });
});

describe('validateForm', () => {
  const fields = [
    { type: 'text', name: 'username', label: '이름', required: true },
    { type: 'select', name: 'role', label: '역할', required: true, options: [] },
    { type: 'checkbox', name: 'agree', label: '동의', required: true },
  ];

  it('모든 필드가 유효하면 빈 객체를 반환한다', () => {
    const result = validateForm(fields, { username: 'test', role: 'admin', agree: true });
    expect(result).toEqual({});
  });

  it('유효하지 않은 필드의 에러만 포함한다', () => {
    const result = validateForm(fields, { username: '', role: 'admin', agree: true });
    expect(Object.keys(result)).toContain('username');
    expect(Object.keys(result)).not.toContain('role');
    expect(Object.keys(result)).not.toContain('agree');
  });

  it('모든 필드가 유효하지 않으면 모든 에러를 반환한다', () => {
    const result = validateForm(fields, { username: '', role: '', agree: false });
    expect(Object.keys(result)).toHaveLength(3);
  });

  it('반환된 에러 값은 문자열이다', () => {
    const result = validateForm(fields, { username: '', role: '', agree: false });
    Object.values(result).forEach((msg) => {
      expect(typeof msg).toBe('string');
      expect(msg.length).toBeGreaterThan(0);
    });
  });
});
