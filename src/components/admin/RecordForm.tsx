"use client";

import { startTransition, useActionState, useState } from "react";
import { Check, ChevronDown, LoaderCircle } from "lucide-react";
import { statusesFor, type RecordKind } from "@/lib/admin/statuses";
import type { SaveState } from "@/app/admin/actions";

/** Stage + internal notes for one enquiry or application. */
export default function RecordForm({
  kind,
  status,
  notes,
  action,
}: {
  kind: RecordKind;
  status: string;
  notes: string | null;
  action: (prev: SaveState, form: FormData) => Promise<SaveState>;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false, message: "" });
  // Submitted through onSubmit (not the form's `action`), so React doesn't reset the fields after saving.
  const [stage, setStage] = useState(status);
  const [text, setText] = useState(notes ?? "");
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  };
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div>
        <label htmlFor="status" className="field-label">
          Stage
        </label>
        <div className="relative">
          <select id="status" name="status" value={stage} onChange={(e) => setStage(e.target.value)} className="field">
            {statusesFor(kind).map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-fg-muted" />
        </div>
      </div>
      <div>
        <label htmlFor="notes" className="field-label">
          Internal notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={7}
          maxLength={4000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={kind === "enquiry" ? "Calls, quotes, sample dates, prices agreed…" : "Interview notes, references, next steps…"}
          className="field placeholder:text-fg-muted/70"
        />
        <p className="mt-2 text-xs text-fg-muted">Only visible here — never shown to the customer or applicant.</p>
      </div>
      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="btn btn-primary btn-sm disabled:opacity-70">
          {pending && <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />}
          {pending ? "Saving…" : "Save changes"}
        </button>
        <p role="status" aria-live="polite" className={`flex items-center gap-1.5 text-sm ${state.ok ? "text-success" : "text-error"}`}>
          {state.ok && <Check size={15} aria-hidden="true" />}
          {!pending && state.message}
        </p>
      </div>
    </form>
  );
}
