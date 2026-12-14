import { divisions, legacyCategoryAliases, type DivisionSlug } from '../data/divisions';
import { company } from '../data/site';

export type FieldName =
  'name' | 'company' | 'email' | 'phone' | 'division' | 'category' | 'details';
export type QuoteValues = Record<FieldName, string>;
export type DivisionChoice = DivisionSlug | 'not-sure';

export const NOT_SURE_LABEL = 'Not sure / more than one';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_RE = /^\+?[\d\s().-]+$/;

export const validators: Partial<Record<FieldName, (value: string) => string | null>> = {
  name: (v) => (v.trim().length < 2 ? 'Enter your full name.' : null),
  email: (v) =>
    v.trim() && !EMAIL_RE.test(v.trim())
      ? 'Enter a valid email address, like name@example.com, or leave this blank.'
      : null,
  phone: (v) => {
    const value = v.trim();
    if (!value) return null;
    const digits = value.replace(/\D/g, '').length;
    return !PHONE_CHARS_RE.test(value) || digits < 7 || digits > 15
      ? 'Enter at least 7 digits. You can include spaces, hyphens and an international dialling code.'
      : null;
  },
  details: (v) =>
    v.trim().length < 3
      ? 'Describe what you need, for example item names and quantities or the work required.'
      : null,
};

export function validate(values: QuoteValues): { name: FieldName; message: string }[] {
  const errors: { name: FieldName; message: string }[] = [];
  for (const [name, check] of Object.entries(validators) as [
    FieldName,
    (v: string) => string | null,
  ][]) {
    const message = check(values[name] ?? '');
    if (message) errors.push({ name, message });
  }
  return errors;
}

export function divisionName(slug: string): string {
  return divisions.find((d) => d.slug === slug)?.name ?? NOT_SURE_LABEL;
}

/**
 * Resolves ?division=&category= deep links. Only known divisions and
 * categories are applied; legacy category names are mapped forward.
 */
export function resolvePreset(divisionParam: string | null, categoryParam: string | null) {
  const rawCategory = (categoryParam ?? '').trim().slice(0, 80);
  const category = legacyCategoryAliases[rawCategory] ?? rawCategory;
  const division = divisions.find((d) => d.slug === divisionParam);

  if (division) {
    return {
      division: division.slug as DivisionChoice,
      category: division.quoteCategories.includes(category) ? category : '',
    };
  }
  const owner = category ? divisions.find((d) => d.quoteCategories.includes(category)) : undefined;
  if (owner) return { division: owner.slug as DivisionChoice, category };
  return { division: 'not-sure' as DivisionChoice, category: '' };
}

export function buildEnquiry(values: QuoteValues): { subject: string; body: string } {
  const division = divisionName(values.division);
  const topic =
    values.category.trim() || (values.division === 'not-sure' ? 'General enquiry' : division);
  const organisation = values.company.trim();
  const subject = `Quotation request: ${topic}${organisation ? ` (${organisation})` : ''}`;
  const lines = [
    `Hello ${company.name},`,
    '',
    'I would like to request a quotation.',
    '',
    `Name: ${values.name.trim()}`,
    organisation ? `Organisation: ${organisation}` : null,
    values.email.trim() ? `Reply email: ${values.email.trim()}` : null,
    values.phone.trim() ? `Telephone: ${values.phone.trim()}` : null,
    `Division: ${division}`,
    values.category.trim() ? `Category: ${values.category.trim()}` : null,
    '',
    'Requirements:',
    values.details.trim(),
    '',
    'Kind regards,',
    values.name.trim(),
  ];
  return { subject, body: lines.filter((line): line is string => line !== null).join('\n') };
}

export function mailtoHref(subject: string, body: string): string {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
