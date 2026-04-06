import React from "react";

type CheckboxFieldProps = {
  name: string;
  label: string;
  checked: boolean;
  error?: string;
  onChange: (value: boolean) => void;
};

export default function CheckboxField({
  name,
  label,
  checked,
  error,
  onChange
}: CheckboxFieldProps) {
  return (
    <div>
      <label>
        <input
          id={name}
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
        />
        {label}
      </label>
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
