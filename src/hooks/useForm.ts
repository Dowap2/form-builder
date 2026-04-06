import { useState, useCallback } from 'react';
import { FieldConfig, FormState, FormValues } from '../types';
import { validateForm } from '../utils/validators';

/**
 * TODO: useForm<T> 커스텀 훅을 구현하세요.
 *
 * 반환값:
 *
 *   formState: FormState<T>
 *     현재 폼의 values, errors, isSubmitting 상태
 *
 *   register(name: keyof T): { value: T[keyof T]; onChange: (value) => void }
 *     - 특정 필드를 등록합니다.
 *     - onChange 호출 시 해당 필드의 에러를 초기화해야 합니다.
 *
 *   handleSubmit(onSubmit): () => Promise<void>
 *     - validateForm으로 유효성 검사 후 에러가 있으면 onSubmit을 호출하지 않습니다.
 *     - 유효하면 isSubmitting = true로 설정 후 onSubmit(values)를 호출합니다.
 *
 *   setError(name: keyof T, message: string): void
 *     - 특정 필드에 수동으로 에러를 설정합니다.
 *
 * 힌트:
 *   - T extends FormValues 제약을 사용하세요.
 *   - useState<FormState<T>>로 상태를 관리하세요.
 *   - useCallback으로 register, handleSubmit, setError를 메모이제이션하세요.
 */

export function useForm<T extends FormValues>(
  fields: FieldConfig[],
  initialValues: T,
) {
  // TODO: 구현하세요
  const [formState, setFormState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
    isSubmitting: false,
  });

  const register = useCallback(
    (name: keyof T) => {
      return {
        value: formState.values[name],
        onChange: (value: T[keyof T]) => {
          setFormState((prev) => {
            const nextErrors = { ...prev.errors };
            delete nextErrors[name];

            return {
              ...prev,
              values: { ...prev.values, [name]: value } as T,
              errors: nextErrors,
            };
          });
        },
      };
    },
    [formState.values],
  );

  const handleSubmit = useCallback((onSubmit: (values: T) => void) => {
    return async () => {
      const errors = validateForm(fields, formState.values);
      if (Object.keys(errors).length > 0) {
        const typedErrors = errors as Partial<Record<keyof T, string>>;
        setFormState((prev) => ({
          ...prev,
          errors: typedErrors,
        }));
        return;
      }
      setFormState((prev) => ({
        ...prev,
        isSubmitting: true,
      }));
      await onSubmit(formState.values);
      setFormState((prev) => ({
        ...prev,
        isSubmitting: false,
      }));
    };
  }, [fields, formState.values]);

  const setError = useCallback((name: keyof T, message: string) => {
    setFormState((prev) => ({
      ...prev,
      errors: {
        ...prev.errors,
        [name]: message,
      },
    }));
  }, []);

  return { formState, register, handleSubmit, setError };
}
