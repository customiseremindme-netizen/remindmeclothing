/** Small helpers shared by the enquiry and job application forms. */

type Errors = Partial<Record<string, string>>;

/** aria-invalid / aria-describedby for a field, so screen readers announce its error. */
export function fieldAria(name: string, errors: Errors) {
  return {
    "aria-invalid": errors[name] ? (true as const) : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  };
}

export function Field({
  id,
  label,
  required,
  optional,
  error,
  wide,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && (
          <>
            <span aria-hidden="true"> *</span>
            <span className="sr-only"> (required)</span>
          </>
        )}
        {optional && <span className="normal-case tracking-normal"> (optional)</span>}
      </label>
      {children}
      <ErrorText id={`${id}-error`} error={error} />
    </div>
  );
}

export function ErrorText({ id, error }: { id: string; error?: string }) {
  return (
    <p id={id} className={`mt-2 text-sm text-error ${error ? "" : "sr-only"}`}>
      {error}
    </p>
  );
}
