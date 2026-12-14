'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { divisions } from '../data/divisions';
import { company, primaryPhone } from '../data/site';
import {
  NOT_SURE_LABEL,
  buildEnquiry,
  mailtoHref,
  resolvePreset,
  validate,
  validators,
  type FieldName,
  type QuoteValues,
} from '../lib/quote';
import { Icon } from './Icon';

const EMPTY: QuoteValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  division: 'not-sure',
  category: '',
  details: '',
};

type Errors = Partial<Record<FieldName, string>>;

interface FieldsProps {
  values: QuoteValues;
  errors: Errors;
  disabled?: boolean;
  onChange?: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
}

const describedBy = (name: FieldName, errors: Errors, hint = true) =>
  [hint ? `q-${name}-hint` : null, errors[name] ? `q-${name}-error` : null]
    .filter(Boolean)
    .join(' ') || undefined;

function FieldError({ name, errors }: { name: FieldName; errors: Errors }) {
  if (!errors[name]) return null;
  return (
    <p id={`q-${name}-error`} className="field-error">
      <Icon name="alert" className="mt-0.5 size-4" />
      <span>
        <span className="sr-only">Error: </span>
        {errors[name]}
      </span>
    </p>
  );
}

function QuoteFields({ values, errors, disabled = false, onChange }: FieldsProps) {
  const selected = divisions.find((d) => d.slug === values.division);
  const invalid = (name: FieldName) => (errors[name] ? true : undefined);

  return (
    <fieldset disabled={disabled} className="min-w-0 space-y-8 disabled:opacity-80">
      <legend className="sr-only">Quotation request details</legend>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="q-name" className="field-label">
            Full name
          </label>
          <input
            id="q-name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={onChange}
            aria-invalid={invalid('name')}
            aria-describedby={describedBy('name', errors, false)}
            className="field-input"
          />
          <FieldError name="name" errors={errors} />
        </div>
        <div>
          <label htmlFor="q-company" className="field-label">
            Company or organisation <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="q-company"
            name="company"
            autoComplete="organization"
            value={values.company}
            onChange={onChange}
            className="field-input"
          />
        </div>
        <div>
          <label htmlFor="q-phone" className="field-label">
            Telephone <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="q-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={onChange}
            aria-invalid={invalid('phone')}
            aria-describedby={describedBy('phone', errors)}
            className="field-input"
          />
          <p id="q-phone-hint" className="field-hint">
            Include the country code if you are outside Zimbabwe.
          </p>
          <FieldError name="phone" errors={errors} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-email" className="field-label">
            Reply email <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id="q-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange}
            aria-invalid={invalid('email')}
            aria-describedby={describedBy('email', errors)}
            className="field-input"
          />
          <p id="q-email-hint" className="field-hint">
            Add an email address if you’d like us to reply somewhere else.
          </p>
          <FieldError name="email" errors={errors} />
        </div>
      </div>

      <div className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
        <div>
          <label htmlFor="q-division" className="field-label">
            Division
          </label>
          <select
            id="q-division"
            name="division"
            value={values.division}
            onChange={onChange}
            className="field-input"
          >
            <option value="not-sure">{NOT_SURE_LABEL}</option>
            {divisions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.label}: {d.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="q-category" className="field-label">
            Category <span className="font-normal text-muted">(optional)</span>
          </label>
          <select
            id="q-category"
            name="category"
            value={values.category}
            onChange={onChange}
            className="field-input"
          >
            <option value="">Select a category</option>
            {selected
              ? selected.quoteCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))
              : divisions.map((d) => (
                  <optgroup key={d.slug} label={d.name}>
                    {d.quoteCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </optgroup>
                ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="q-details" className="field-label">
            Project or purchasing requirements
          </label>
          <textarea
            id="q-details"
            name="details"
            rows={6}
            required
            value={values.details}
            onChange={onChange}
            aria-invalid={invalid('details')}
            aria-describedby={describedBy('details', errors)}
            className="field-input resize-y"
          />
          <p id="q-details-hint" className="field-hint">
            Include item names and quantities, or describe the work, location and timing. You can
            attach a list or drawing in your email.
          </p>
          <FieldError name="details" errors={errors} />
        </div>
      </div>
    </fieldset>
  );
}

/**
 * Rendered by the page outside the Suspense boundary, so it paints with the
 * initial HTML in both states (and is not a late LCP candidate).
 */
export function QuoteFormNote() {
  return (
    <p id="quote-form-note" className="mb-6 text-[0.95rem] text-muted">
      All fields are optional except your name and requirements. This form prepares an email on your
      device; nothing is sent until you send it from your email.
    </p>
  );
}

/**
 * Server-rendered placeholder. It contains no <form> element and every
 * control is disabled, so nothing typed can be submitted before the
 * interactive form is ready, or at all if scripts fail.
 */
export function QuoteFormFallback() {
  return (
    <div data-quote-form="unavailable">
      <p className="mb-6 border-l-4 border-green-600 bg-paper px-5 py-4 text-[0.95rem]">
        If the quote form is unavailable, email your requirements to{' '}
        <a href={`mailto:${company.email}`} className="link">
          {company.email}
        </a>{' '}
        or call{' '}
        <a href={`tel:${primaryPhone.tel}`} className="link whitespace-nowrap">
          {primaryPhone.display}
        </a>
        .
      </p>
      <QuoteFields values={EMPTY} errors={{}} disabled />
      <button type="button" disabled className="btn btn-primary mt-8 w-full opacity-60 sm:w-auto">
        Prepare email draft
      </button>
    </div>
  );
}

interface Draft {
  subject: string;
  body: string;
  text: string;
  href: string;
}

export function QuoteForm() {
  const params = useSearchParams();
  const [values, setValues] = useState<QuoteValues>(() => {
    const preset = resolvePreset(params?.get('division') ?? null, params?.get('category') ?? null);
    return { ...EMPTY, division: preset.division, category: preset.category };
  });
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState<{ name: FieldName; message: string }[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [status, setStatus] = useState('');
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const previewRef = useRef<HTMLTextAreaElement>(null);
  const focusTarget = useRef<'summary' | 'result' | null>(null);

  useEffect(() => {
    if (focusTarget.current === 'summary') summaryRef.current?.focus();
    if (focusTarget.current === 'result') resultHeadingRef.current?.focus();
    focusTarget.current = null;
  }, [summary, draft]);

  const onChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const name = event.target.name as FieldName;
    const value = event.target.value;
    setValues((current) => {
      const next = { ...current, [name]: value };
      // A category that does not belong to the newly selected division is cleared.
      if (name === 'division') {
        const division = divisions.find((d) => d.slug === value);
        if (division && !division.quoteCategories.includes(current.category)) next.category = '';
      }
      return next;
    });
    // Errors are only cleared while typing, never on blur, so an inline
    // message cannot disappear and move the button during a click.
    const check = validators[name];
    if (errors[name] && check)
      setErrors((current) => ({ ...current, [name]: check(value) ?? undefined }));
    if (draft) {
      setDraft(null);
      setStatus(
        'Your details changed, so the email draft was cleared. Prepare it again when you are ready.',
      );
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(Object.fromEntries(found.map((e) => [e.name, e.message])));
    setSummary(found);
    if (found.length) {
      setDraft(null);
      setStatus('');
      focusTarget.current = 'summary';
      return;
    }
    const { subject, body } = buildEnquiry(values);
    setDraft({
      subject,
      body,
      text: `To: ${company.email}\nSubject: ${subject}\n\n${body}`,
      href: mailtoHref(subject, body),
    });
    setStatus('');
    focusTarget.current = 'result';
  };

  const copy = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft.text);
      setStatus('Enquiry copied.');
    } catch {
      previewRef.current?.focus();
      previewRef.current?.select();
      setStatus('Copy the selected text and paste it into your email.');
    }
  };

  return (
    <form noValidate onSubmit={onSubmit} data-quote-form="ready" aria-describedby="quote-form-note">
      {summary.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="quote-summary-title"
          className="mb-8 border-2 border-red-700 bg-red-50 p-5 focus:outline-3 focus:outline-offset-2 focus:outline-red-700"
        >
          <h2 id="quote-summary-title" className="font-display text-lg font-bold text-red-800">
            Please correct the following
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-red-800">
            {summary.map((e) => (
              <li key={e.name}>
                <a
                  href={`#q-${e.name}`}
                  className="underline underline-offset-2"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(`q-${e.name}`)?.focus();
                  }}
                >
                  {e.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <QuoteFields values={values} errors={errors} onChange={onChange} />

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary">
          Prepare email draft
          <Icon name="arrowRight" className="size-4" />
        </button>
        <p className="text-sm text-muted">Nothing is sent from this page.</p>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="mt-4 min-h-6 text-[0.95rem] font-semibold text-navy-900"
      >
        {status}
      </p>

      {draft && (
        <section
          aria-labelledby="draft-title"
          data-draft
          className="mt-4 border-2 border-navy-800 bg-navy-50 p-5 sm:p-7"
        >
          <h2
            id="draft-title"
            ref={resultHeadingRef}
            tabIndex={-1}
            className="font-display text-2xl font-extrabold focus:outline-none"
          >
            Your email draft is ready
          </h2>
          <p className="mt-3">
            Review the draft below, then open your email app or copy it into an email to{' '}
            <strong className="break-all">{company.email}</strong>. Send the email when you’re
            ready.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a href={draft.href} className="btn btn-primary" data-mailto>
              <Icon name="mail" className="size-4" />
              Open email app
            </a>
            <button type="button" onClick={copy} className="btn btn-secondary" data-copy>
              <Icon name="copy" className="size-4" />
              Copy enquiry
            </button>
          </div>
          <label htmlFor="q-preview" className="field-label mt-6">
            Email draft
          </label>
          <textarea
            id="q-preview"
            ref={previewRef}
            readOnly
            rows={12}
            value={draft.text}
            className="field-input font-mono text-sm"
            data-preview
          />
          <p className="mt-3 text-sm text-muted">
            If your email app does not open, or your list is long, copy the enquiry and paste it
            into a new email. You can attach drawings or spreadsheets there.
          </p>
        </section>
      )}
    </form>
  );
}
