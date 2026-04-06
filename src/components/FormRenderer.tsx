import React from "react";
import TextField from "./fields/TextField";
import SelectField from "./fields/SelectField";
import CheckboxField from "./fields/CheckboxField";
import type { FieldConfig } from "../types/index";

type FormRendererProps = {
  fields: FieldConfig[]; 
  values: Record<string, string | boolean>;
  errors: Record<string, string | undefined>;
  onChange: (name: string, value: string | boolean) => void;
};

/**
 * TODO: fields 배열을 순회하며 각 타입에 맞는 컴포넌트를 렌더링하세요.
 *
 *   'text'     → <TextField />
 *   'select'   → <SelectField />
 *   'checkbox' → <CheckboxField />
 *
 * switch 문과 Discriminated Union을 활용하면 각 case 블록에서
 * field의 타입이 자동으로 좁혀져 타입 전용 props(maxLength, options 등)에
 * 안전하게 접근할 수 있습니다.
 *
 * 각 컴포넌트의 props 타입은 fields/ 디렉토리의 컴포넌트를 참고하세요.
 */
export default function FormRenderer({
  fields,
  values,
  errors,
  onChange
}: FormRendererProps) {
  return (
    <form>
      {fields.map(field => {
        const raw = values[field.name];
        switch (field.type) {
          case 'text':
            return (
              <TextField
                key={field.name}
                name={field.name}
                label={field.label}
                placeholder={field.placeholder}
                maxLength={field.maxLength}
                value={typeof raw === 'string' ? raw : ''}
                error={errors[field.name]}
                onChange={v => onChange(field.name, v)}
              />
            );
          case 'select':
            return (
              <SelectField
                key={field.name}
                name={field.name}
                label={field.label}
                options={field.options ?? []}
                value={typeof raw === 'string' ? raw : ''}
                error={errors[field.name]}
                onChange={v => onChange(field.name, v)}
              />
            );
          case 'checkbox':
            return (
              <CheckboxField
                key={field.name}
                name={field.name}
                label={field.label}
                checked={typeof raw === 'boolean' ? raw : false}
                error={errors[field.name]}
                onChange={v => onChange(field.name, v)}
              />
            );
        }
      })}
    </form>
  );
}
