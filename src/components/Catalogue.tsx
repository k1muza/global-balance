'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useRef, useState, type Ref } from 'react';
import { catalogue, searchSynonyms, type FamilyId } from '../data/catalogue';
import { quoteHref } from '../data/divisions';
import { Icon } from './Icon';
import { SiteLink } from './SiteLink';

type Filter = FamilyId | 'all';

const familyIcon = { tools: 'tools', bolt: 'bolt', flame: 'flame', home: 'home' } as const;
const TOTAL = catalogue.reduce((sum, f) => sum + f.categories.length, 0);
const isFamily = (value: string | null): value is FamilyId => catalogue.some((f) => f.id === value);

export const normalise = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** Every query word (or its trade synonym) must appear, in any order. */
export function matches(haystack: string, query: string): boolean {
  const tokens = normalise(query).split(' ').filter(Boolean);
  return tokens.every((token) => {
    const synonym = searchSynonyms[token];
    return (
      haystack.includes(token) || (synonym !== undefined && haystack.includes(normalise(synonym)))
    );
  });
}

const index = catalogue.map((family) => ({
  family,
  items: family.categories.map((category) => ({
    category,
    haystack: normalise(
      [family.name, category.name, category.description, ...category.examples].join(' '),
    ),
  })),
}));

function updateUrl(filter: Filter, term: string) {
  const url = new URL(window.location.href);
  if (filter === 'all') url.searchParams.delete('category');
  else url.searchParams.set('category', filter);
  if (term.trim()) url.searchParams.set('q', term.trim());
  else url.searchParams.delete('q');
  window.history.replaceState(window.history.state, '', url);
}

interface ViewProps {
  filter: Filter;
  term: string;
  ready: boolean;
  onFilter?: (filter: Filter) => void;
  onTerm?: (term: string) => void;
  onClear?: () => void;
  searchRef?: Ref<HTMLInputElement>;
}

function CatalogueView({ filter, term, ready, onFilter, onTerm, onClear, searchRef }: ViewProps) {
  const groups = useMemo(
    () =>
      index
        .map(({ family, items }) => ({
          family,
          items: items.filter(
            (item) =>
              (filter === 'all' || family.id === filter) &&
              (!term.trim() || matches(item.haystack, term)),
          ),
        }))
        .filter((group) => group.items.length > 0),
    [filter, term],
  );
  const visible = groups.reduce((sum, g) => sum + g.items.length, 0);
  const filterButtons: { id: Filter; label: string; count: number }[] = [
    { id: 'all', label: 'All categories', count: TOTAL },
    ...catalogue.map((f) => ({ id: f.id, label: f.name, count: f.categories.length })),
  ];

  return (
    <div data-catalogue data-ready={ready ? 'true' : 'false'}>
      <div className="border-b border-line bg-white">
        <div className="container-site py-6 lg:py-8">
          <form
            role="search"
            className="max-w-xl"
            onSubmit={(event) => event.preventDefault()}
            action="/products"
            method="get"
          >
            <label htmlFor="catalogue-search" className="field-label">
              Search products and categories
            </label>
            <div className="relative">
              <Icon
                name="search"
                className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
              />
              <input
                ref={searchRef}
                id="catalogue-search"
                name="q"
                type="search"
                autoComplete="off"
                maxLength={60}
                value={term}
                disabled={!ready}
                onChange={(event) => onTerm?.(event.target.value)}
                placeholder="Angle grinder, bolts, PPE…"
                className="field-input pl-12"
                aria-describedby="catalogue-count"
              />
            </div>
          </form>

          <fieldset className="mt-6">
            <legend className="field-label">Filter by product family</legend>
            <div className="flex flex-wrap gap-2">
              {filterButtons.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  disabled={!ready}
                  aria-pressed={filter === b.id}
                  onClick={() => onFilter?.(b.id)}
                  className="inline-flex min-h-11 items-center gap-2 border border-field bg-white px-4 font-display text-[0.9rem] font-bold text-navy-900 transition-colors hover:border-navy-800 disabled:opacity-70 aria-pressed:border-navy-900 aria-pressed:bg-navy-900 aria-pressed:text-white"
                >
                  {b.label}
                  <span className="font-sans text-sm font-medium opacity-80">({b.count})</span>
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <p
              id="catalogue-count"
              role="status"
              aria-live="polite"
              className="font-semibold text-navy-900"
            >
              {visible === 0
                ? 'No matching categories'
                : `Showing ${visible} of ${TOTAL} categories`}
            </p>
            {ready && (filter !== 'all' || term.trim()) && visible > 0 && (
              <button type="button" onClick={onClear} className="link text-sm">
                Clear filters and search
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="bg-paper">
        <div className="container-site section-tight">
          {visible === 0 ? (
            <div className="max-w-2xl border border-line bg-white p-8">
              <h2 className="font-display text-2xl font-extrabold">
                No categories match your search
              </h2>
              <p className="mt-3 text-muted">
                Try another item or send us your list. We source many items beyond the categories
                listed here.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={onClear} className="btn btn-secondary">
                  Clear filters and search
                </button>
                <SiteLink
                  href={quoteHref('hardware-industrial', 'Mixed or bulk order')}
                  className="btn btn-primary"
                >
                  Send us your list
                </SiteLink>
              </div>
            </div>
          ) : (
            <div className="space-y-12">
              {groups.map(({ family, items }) => (
                <section key={family.id} aria-labelledby={`family-${family.id}`}>
                  <div className="flex items-start gap-4">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center bg-navy-900 text-white">
                      <Icon name={familyIcon[family.icon]} className="size-6" />
                    </span>
                    <div>
                      <h2
                        id={`family-${family.id}`}
                        className="font-display text-2xl font-extrabold"
                      >
                        {family.name}
                      </h2>
                      <p className="mt-1 text-muted">{family.description}</p>
                    </div>
                  </div>
                  <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map(({ category }) => (
                      <li
                        key={category.name}
                        className="flex flex-col border border-line bg-white p-6"
                      >
                        <h3 className="font-display text-lg font-bold">{category.name}</h3>
                        <p className="mt-2 text-muted">{category.description}</p>
                        <p className="mt-3 text-sm text-ink">
                          <span className="font-semibold">Examples:</span>{' '}
                          {category.examples.join(', ')}
                        </p>
                        <SiteLink
                          href={quoteHref('hardware-industrial', category.name)}
                          className="link-arrow mt-auto pt-5 text-[0.95rem]"
                        >
                          Request a quote
                          <span className="sr-only"> for {category.name.toLowerCase()}</span>
                          <Icon name="arrowRight" className="size-4" />
                        </SiteLink>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
          <p className="mt-10 max-w-3xl text-sm text-muted">
            This catalogue lists product categories, not live stock. Prices, availability and lead
            times are confirmed in each quotation.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Rendered before hydration and without JavaScript: the full list. */
export function CatalogueFallback() {
  return <CatalogueView filter="all" term="" ready={false} />;
}

export function Catalogue() {
  const params = useSearchParams();
  const initialCategory = params?.get('category') ?? null;
  const [filter, setFilter] = useState<Filter>(isFamily(initialCategory) ? initialCategory : 'all');
  const [term, setTerm] = useState((params?.get('q') ?? '').slice(0, 60));
  const searchRef = useRef<HTMLInputElement>(null);

  return (
    <CatalogueView
      ready
      filter={filter}
      term={term}
      searchRef={searchRef}
      onFilter={(next) => {
        setFilter(next);
        updateUrl(next, term);
      }}
      onTerm={(next) => {
        setTerm(next);
        updateUrl(filter, next);
      }}
      onClear={() => {
        setFilter('all');
        setTerm('');
        updateUrl('all', '');
        searchRef.current?.focus();
      }}
    />
  );
}
