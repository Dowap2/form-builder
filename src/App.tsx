import React from "react";
import { FieldConfig, FormValues } from "./types";
import { useForm } from "./hooks/useForm";
import FormRenderer from "./components/FormRenderer";

/**
 * 이 파일은 useForm + FormRenderer의 사용 예시입니다.
 * 직접 수정하지 않아도 됩니다.
 * useForm과 FormRenderer를 올바르게 구현하면 이 앱이 정상 동작합니다.
 */

const FIELDS: FieldConfig[] = [
  {
    type: "text",
    name: "username",
    label: "이름",
    placeholder: "이름을 입력하세요",
    required: true,
    maxLength: 20
  },
  {
    type: "select",
    name: "role",
    label: "역할",
    required: true,
    options: [
      { label: "관리자", value: "admin" },
      { label: "사용자", value: "user" }
    ]
  },
  {
    type: "checkbox",
    name: "agree",
    label: "이용약관에 동의합니다",
    required: true
  }
];

type MyFormValues = FormValues & {
  username: string;
  role: string;
  agree: boolean;
};

const INITIAL_VALUES: MyFormValues = {
  username: "",
  role: "",
  agree: false
};

export default function App() {
  const { formState, register, handleSubmit } = useForm<MyFormValues>(
    FIELDS,
    INITIAL_VALUES
  );

  const handleChange = (name: string, value: string | boolean) => {
    register(name as keyof MyFormValues).onChange(
      value as MyFormValues[keyof MyFormValues]
    );
  };

  return (
    <div style={{ maxWidth: 480, margin: "40px auto", padding: "0 16px" }}>
      <h1>회원 등록</h1>
      <FormRenderer
        fields={FIELDS}
        values={formState.values}
        errors={formState.errors as Record<string, string | undefined>}
        onChange={handleChange}
      />
      <button
        onClick={handleSubmit(values => alert(JSON.stringify(values, null, 2)))}
        disabled={formState.isSubmitting}
      >
        {formState.isSubmitting ? "처리 중..." : "제출"}
      </button>
    </div>
  );
}
