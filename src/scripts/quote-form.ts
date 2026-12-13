/**
 * Request-a-quote form: contextual preselection, validation and enquiry
 * generation. By default the enquiry is handed to the customer's own email
 * application (mailto:). If a form endpoint is configured in
 * src/data/site.ts, the enquiry is POSTed there instead.
 */

interface QuoteConfig {
  email: string;
  companyName: string;
  whatsapp: string | null;
  formEndpoint: string | null;
  divisions: { slug: string; name: string; categories: string[] }[];
}

type FieldName = 'name' | 'email' | 'phone' | 'division' | 'details';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

export function buildEnquiry(
  values: Record<string, string>,
  divisionName: string,
): { subject: string; body: string } {
  const topic = values['category'] || divisionName;
  const subject = `Quotation request: ${topic}${values['company'] ? ` (${values['company']})` : ''}`;
  const lines = [
    'Hello Global Balance Investments,',
    '',
    'I would like to request a quotation.',
    '',
    `Name: ${values['name']}`,
    values['company'] ? `Organisation: ${values['company']}` : null,
    `Email: ${values['email']}`,
    values['phone'] ? `Telephone: ${values['phone']}` : null,
    `Division: ${divisionName}`,
    values['category'] ? `Category: ${values['category']}` : null,
    '',
    'Requirements:',
    values['details'] ?? '',
    '',
    'Kind regards,',
    values['name'],
  ];
  return { subject, body: lines.filter((l): l is string => l !== null).join('\n') };
}

export function initQuoteForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-quote-form]');
  const configEl = document.getElementById('quote-config');
  if (!form || !configEl?.textContent) return;

  let config: QuoteConfig;
  try {
    config = JSON.parse(configEl.textContent) as QuoteConfig;
  } catch {
    return;
  }

  const divisionSelect = form.querySelector<HTMLSelectElement>('#q-division');
  const categorySelect = form.querySelector<HTMLSelectElement>('#q-category');
  const summary = form.querySelector<HTMLElement>('[data-error-summary]');
  const summaryList = form.querySelector<HTMLElement>('[data-error-list]');
  const result = form.querySelector<HTMLElement>('[data-result]');
  const preview = form.querySelector<HTMLTextAreaElement>('[data-preview]');
  const mailtoLink = form.querySelector<HTMLAnchorElement>('[data-mailto]');
  const copyBtn = form.querySelector<HTMLButtonElement>('[data-copy]');
  const copyLabel = form.querySelector<HTMLElement>('[data-copy-label]');
  const waLink = form.querySelector<HTMLAnchorElement>('[data-whatsapp]');
  const resultTitle = form.querySelector<HTMLElement>('[data-result-title]');
  const resultText = form.querySelector<HTMLElement>('[data-result-text]');
  const submitBtn = form.querySelector<HTMLButtonElement>('[data-submit]');
  if (!divisionSelect || !categorySelect) return;

  const allCategories = [...new Set(config.divisions.flatMap((d) => d.categories))];

  const populateCategories = (slug: string, selected = '') => {
    const division = config.divisions.find((d) => d.slug === slug);
    const options = division ? division.categories : slug === 'not-sure' ? allCategories : [];
    categorySelect.replaceChildren();
    const placeholder = new Option(
      options.length ? 'Select a category' : 'Select a division first',
      '',
    );
    categorySelect.add(placeholder);
    for (const c of options) categorySelect.add(new Option(c, c));
    if (options.length) categorySelect.add(new Option('Other / not listed', 'Other'));
    categorySelect.disabled = options.length === 0;
    if (selected) {
      // Carry a preselected category even if it is not in the list.
      if (![...categorySelect.options].some((o) => o.value === selected)) {
        categorySelect.add(new Option(selected, selected), 1);
      }
      categorySelect.value = selected;
    }
  };

  // Contextual preselection from ?division=…&category=…
  const params = new URLSearchParams(window.location.search);
  const presetDivision = params.get('division') ?? '';
  const presetCategory = (params.get('category') ?? '').slice(0, 80);
  if ([...divisionSelect.options].some((o) => o.value === presetDivision && o.value)) {
    divisionSelect.value = presetDivision;
    populateCategories(presetDivision, presetCategory);
  } else if (presetCategory) {
    divisionSelect.value = 'not-sure';
    populateCategories('not-sure', presetCategory);
  }

  divisionSelect.addEventListener('change', () => populateCategories(divisionSelect.value));

  const field = (name: FieldName) =>
    form.elements.namedItem(name) as
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;

  const validators: Record<FieldName, (v: string) => string | null> = {
    name: (v) => (v.length < 2 ? 'Enter your full name.' : null),
    email: (v) =>
      !v
        ? 'Enter your email address.'
        : !EMAIL_RE.test(v)
          ? 'Enter a valid email address, like name@example.com.'
          : null,
    phone: (v) =>
      v && !PHONE_RE.test(v)
        ? 'Enter a valid telephone number, using digits and an optional +.'
        : null,
    division: (v) => (!v ? 'Select the business division your enquiry relates to.' : null),
    details: (v) =>
      v.length < 20 ? 'Describe your requirements in at least 20 characters.' : null,
  };

  const setError = (name: FieldName, message: string | null) => {
    const input = field(name);
    const error = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (!input || !error) return;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    error.textContent = message ?? '';
    error.classList.toggle('hidden', !message);
  };

  const validate = (): { name: FieldName; message: string }[] => {
    const errors: { name: FieldName; message: string }[] = [];
    for (const name of Object.keys(validators) as FieldName[]) {
      const message = validators[name]((field(name)?.value ?? '').trim());
      setError(name, message);
      if (message) errors.push({ name, message });
    }
    return errors;
  };

  // Re-validate a field once the user has corrected it.
  for (const name of Object.keys(validators) as FieldName[]) {
    field(name)?.addEventListener('blur', () => {
      const input = field(name);
      if (input?.getAttribute('aria-invalid') === 'true') {
        setError(name, validators[name](input.value.trim()));
      }
    });
  }

  let enquiryText = '';

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const errors = validate();

    if (errors.length && summary && summaryList) {
      summaryList.replaceChildren(
        ...errors.map((e) => {
          const li = document.createElement('li');
          const a = document.createElement('a');
          a.href = `#${field(e.name)?.id ?? ''}`;
          a.textContent = e.message;
          a.className = 'underline underline-offset-2';
          a.addEventListener('click', (ev) => {
            ev.preventDefault();
            field(e.name)?.focus();
          });
          li.append(a);
          return li;
        }),
      );
      summary.classList.remove('hidden');
      summary.focus();
      result?.classList.add('hidden');
      return;
    }
    summary?.classList.add('hidden');

    const data = new FormData(form);
    const values: Record<string, string> = {};
    for (const [k, v] of data.entries()) values[k] = String(v).trim();
    const divisionName =
      config.divisions.find((d) => d.slug === values['division'])?.name ??
      'Not sure / more than one';
    const { subject, body } = buildEnquiry(values, divisionName);
    enquiryText = `Subject: ${subject}\n\n${body}`;
    const mailto = `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (preview) preview.value = enquiryText;
    if (mailtoLink) mailtoLink.href = mailto;
    if (waLink && config.whatsapp) {
      waLink.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(body)}`;
    }

    if (config.formEndpoint) {
      if (submitBtn) submitBtn.disabled = true;
      try {
        const response = await fetch(config.formEndpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        });
        if (!response.ok) throw new Error(String(response.status));
        if (resultTitle) resultTitle.textContent = 'Enquiry sent';
        if (resultText)
          resultText.textContent = 'Thank you. Your enquiry was received by our form service.';
      } catch {
        if (resultTitle) resultTitle.textContent = 'We could not send your enquiry';
        if (resultText)
          resultText.textContent =
            'Please use “Open email again” or copy the enquiry below and email it to us.';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    } else {
      window.location.href = mailto;
    }

    result?.classList.remove('hidden');
    result?.focus();
  });

  copyBtn?.addEventListener('click', async () => {
    if (!enquiryText) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(enquiryText);
      copied = true;
    } catch {
      // Clipboard unavailable (e.g. insecure context): select the text for manual copying.
      preview?.focus();
      preview?.select();
    }
    if (copyLabel) {
      copyLabel.textContent = copied ? 'Copied' : 'Select the text above to copy';
      window.setTimeout(() => (copyLabel.textContent = 'Copy enquiry'), 2500);
    }
  });
}
