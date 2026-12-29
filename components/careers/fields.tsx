import type { ReactNode } from "react";

const controlClass =
  "w-full px-4 py-3 bg-[#1a1a1a] border rounded-xl focus:border-[#c9a84c] focus:ring-2 focus:ring-[#c9a84c]/20 outline-none text-white placeholder:text-[#8a827b] text-sm";

/** Props every control inside a Field needs for labels and errors to work. */
export function controlProps(
  name: string,
  error?: string,
  hasHint = false,
): {
  id: string;
  name: string;
  className: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
} {
  const describedBy = [hasHint && `${name}-hint`, error && `${name}-error`]
    .filter(Boolean)
    .join(" ");
  return {
    id: name,
    name,
    className: `${controlClass} ${error ? "border-red-400" : "border-[#333333]"}`,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy || undefined,
  };
}

export function Field({
  name,
  label,
  optional = false,
  hint,
  error,
  children,
}: {
  name: string;
  label: string;
  optional?: boolean;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-white mb-1.5"
      >
        {label}
        {optional && (
          <span className="font-normal text-[#b8b0a8]"> (optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
      {hint && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-[#b8b0a8]">
          {hint}
        </p>
      )}
    </div>
  );
}
