"use client";

const fieldClassName =
  "w-full rounded-xl border border-[#d5ddd8] bg-white px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[#2f7d6f33]";

const labelClassName = "text-sm font-medium text-[var(--foreground)]";

const errorClassName = "mt-1 text-sm text-[#b42318]";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
};

export function FormField({ id, label, error, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className={labelClassName}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className={errorClassName} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${fieldClassName} ${props.className ?? ""}`} />;
}

export function SelectInput(
  props: React.SelectHTMLAttributes<HTMLSelectElement>,
) {
  return (
    <select {...props} className={`${fieldClassName} ${props.className ?? ""}`} />
  );
}

export function TextAreaInput(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  return (
    <textarea
      {...props}
      className={`${fieldClassName} min-h-24 resize-y ${props.className ?? ""}`}
    />
  );
}

export function PrimaryButton(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>,
) {
  return (
    <button
      {...props}
      className={`rounded-xl bg-[var(--accent)] px-5 py-3 text-base font-medium text-white transition hover:bg-[#25695d] disabled:cursor-not-allowed disabled:opacity-60 ${props.className ?? ""}`}
    />
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-2xl border border-[#dde5df] bg-white p-5 shadow-[0_8px_24px_rgba(23,33,31,0.04)] ${className}`}
    >
      {children}
    </section>
  );
}
