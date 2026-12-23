"use client";

import { ChangeEvent, FocusEvent, useState } from "react";

type FormFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  options?: string[];
  error?: string;
  touched?: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onBlur: (e: FocusEvent<HTMLInputElement | HTMLSelectElement>) => void;
};

const inputStyles = {
  normal:
    "w-full rounded border border-gray-300 p-2 outline-none focus:ring-2 focus:ring-blue-500",
  error:
    "w-full rounded border border-red-500 p-2 outline-none focus:ring-2 focus:ring-red-500",
  valid:
    "w-full rounded border border-green-500 p-2 outline-none focus:ring-2 focus:ring-blue-500",
};

export default function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  options,
  error,
  touched,
  onChange,
  onBlur,
}: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);

  const status = !touched ? "normal" : error ? "error" : "valid";
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={name}>{label}</label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={inputStyles[status]}
        >
          <option value="">-- Select --</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <div className="flex gap-2">
          <input
            id={name}
            name={name}
            type={isPassword && showPassword ? "text" : type}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            onBlur={onBlur}
            className={inputStyles[status]}
          />
          {isPassword && (
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(!showPassword)}
              className="rounded border border-gray-300 p-2"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          )}
        </div>
      )}

      <p className="h-5 text-sm text-red-600">{touched && error}</p>
    </div>
  );
}
