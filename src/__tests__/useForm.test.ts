import { renderHook, act } from '@testing-library/react';
import { useForm } from '../hooks/useForm';

/**
 * useForm 테스트
 *
 * 실패 원인 분석:
 *   - useForm이 throw → 미구현
 *   - formState.values가 initialValues와 다름 → 상태 초기화 미구현
 *   - register().onChange 후 values 미반영 → 상태 업데이트 미구현
 *   - 에러 있을 때 onSubmit 호출됨 → validateForm 연동 미구현
 *   - 값 변경 후 에러가 유지됨 → onChange에서 에러 초기화 미구현
 */

const FIELDS = [
  { type: 'text', name: 'username', label: '이름', required: true },
  { type: 'select', name: 'role', label: '역할', required: true, options: [] },
  { type: 'checkbox', name: 'agree', label: '동의', required: true },
];

const INITIAL_VALUES = { username: '', role: '', agree: false };

describe('useForm — 초기 상태', () => {
  it('initialValues가 formState.values에 반영된다', () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));
    expect(result.current.formState.values).toEqual(INITIAL_VALUES);
  });

  it('초기 errors는 비어있다', () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));
    expect(result.current.formState.errors).toEqual({});
  });

  it('초기 isSubmitting은 false다', () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));
    expect(result.current.formState.isSubmitting).toBe(false);
  });
});

describe('useForm — register', () => {
  it('register().onChange 호출 시 해당 필드의 값이 업데이트된다', () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    act(() => {
      result.current.register('username').onChange('홍길동');
    });

    expect(result.current.formState.values.username).toBe('홍길동');
  });

  it('다른 필드의 값은 변경되지 않는다', () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    act(() => {
      result.current.register('username').onChange('홍길동');
    });

    expect(result.current.formState.values.role).toBe('');
    expect(result.current.formState.values.agree).toBe(false);
  });

  it('register().value는 현재 필드의 값을 반환한다', () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    act(() => {
      result.current.register('role').onChange('admin');
    });

    expect(result.current.register('role').value).toBe('admin');
  });
});

describe('useForm — handleSubmit (유효하지 않은 폼)', () => {
  it('에러가 있으면 onSubmit이 호출되지 않는다', async () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));
    const onSubmit = vi.fn();

    await act(async () => {
      await result.current.handleSubmit(onSubmit)();
    });

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('에러가 있으면 formState.errors가 설정된다', async () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    await act(async () => {
      await result.current.handleSubmit(vi.fn())();
    });

    expect(Object.keys(result.current.formState.errors).length).toBeGreaterThan(0);
  });

  it('에러가 있으면 isSubmitting이 true로 변경되지 않는다', async () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    await act(async () => {
      await result.current.handleSubmit(vi.fn())();
    });

    expect(result.current.formState.isSubmitting).toBe(false);
  });
});

describe('useForm — handleSubmit (유효한 폼)', () => {
  const VALID_VALUES = { username: 'test', role: 'admin', agree: true };

  it('에러가 없으면 onSubmit이 values와 함께 호출된다', async () => {
    const { result } = renderHook(() => useForm(FIELDS, VALID_VALUES));
    const onSubmit = vi.fn();

    await act(async () => {
      await result.current.handleSubmit(onSubmit)();
    });

    expect(onSubmit).toHaveBeenCalledWith(VALID_VALUES);
  });

  it('onSubmit 완료 후 isSubmitting이 false로 돌아온다', async () => {
    const { result } = renderHook(() => useForm(FIELDS, VALID_VALUES));

    await act(async () => {
      await result.current.handleSubmit(vi.fn())();
    });

    expect(result.current.formState.isSubmitting).toBe(false);
  });
});

describe('useForm — 에러 초기화', () => {
  it('값 변경 시 해당 필드의 에러가 초기화된다', async () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    // 먼저 submit으로 에러 발생
    await act(async () => {
      await result.current.handleSubmit(vi.fn())();
    });
    expect(result.current.formState.errors.username).toBeTruthy();

    // 값 변경
    act(() => {
      result.current.register('username').onChange('홍길동');
    });

    expect(result.current.formState.errors.username).toBeFalsy();
  });

  it('다른 필드의 에러는 초기화되지 않는다', async () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    await act(async () => {
      await result.current.handleSubmit(vi.fn())();
    });

    act(() => {
      result.current.register('username').onChange('홍길동');
    });

    // role 에러는 유지
    expect(result.current.formState.errors.role).toBeTruthy();
  });
});

describe('useForm — setError', () => {
  it('setError로 특정 필드에 에러를 설정할 수 있다', () => {
    const { result } = renderHook(() => useForm(FIELDS, INITIAL_VALUES));

    act(() => {
      result.current.setError('username', '이미 사용 중인 이름입니다.');
    });

    expect(result.current.formState.errors.username).toBe('이미 사용 중인 이름입니다.');
  });
});
