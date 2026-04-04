import React from 'react';

type TextFieldProps = {
  name: string;
  label: string;
  value: string;
  placeholder?: string;
  maxLength?: number;
  error?: string;
  onChange: (value: string) => void;
};

export default function TextField({
  name,
  label,
  value,
  placeholder,
  maxLength,
  error,
  onChange,
}: TextFieldProps) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type="text"
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
      />
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
