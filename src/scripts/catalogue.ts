/** Client-side filtering and search for the product catalogue. */
export function initCatalogue(): void {
  const root = document.querySelector<HTMLElement>('[data-catalogue]');
  if (!root) return;

  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const groups = [...root.querySelectorAll<HTMLElement>('[data-group]')];
  const search = root.querySelector<HTMLInputElement>('[data-search]');
  const count = root.querySelector<HTMLElement>('[data-result-count]');
  const empty = root.querySelector<HTMLElement>('[data-empty]');
  const emptyTerm = root.querySelector<HTMLElement>('[data-empty-term]');
  const clear = root.querySelector<HTMLButtonElement>('[data-clear]');

  const validFilters = new Set(['all', ...groups.map((g) => g.dataset['group'] ?? '')]);
  const initial = new URLSearchParams(window.location.search).get('category') ?? 'all';
  let filter = validFilters.has(initial) ? initial : 'all';

  const apply = () => {
    const term = (search?.value ?? '').trim().toLowerCase();
    let visible = 0;

    for (const group of groups) {
      const inFilter = filter === 'all' || group.dataset['group'] === filter;
      let groupVisible = 0;
      for (const item of group.querySelectorAll<HTMLElement>('[data-item]')) {
        const match = inFilter && (!term || (item.dataset['searchText'] ?? '').includes(term));
        item.hidden = !match;
        if (match) groupVisible += 1;
      }
      group.hidden = groupVisible === 0;
      visible += groupVisible;
    }

    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset['filter'] === filter));
    if (count) {
      count.textContent =
        visible === 0
          ? 'No matching categories'
          : `Showing ${visible} ${visible === 1 ? 'category' : 'categories'}`;
    }
    if (empty) empty.classList.toggle('hidden', visible !== 0);
    if (emptyTerm) emptyTerm.textContent = term || filter;
  };

  for (const b of buttons) {
    b.addEventListener('click', () => {
      filter = b.dataset['filter'] ?? 'all';
      const url = new URL(window.location.href);
      if (filter === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', filter);
      window.history.replaceState(null, '', url);
      apply();
    });
  }
  search?.addEventListener('input', apply);
  clear?.addEventListener('click', () => {
    if (search) search.value = '';
    filter = 'all';
    apply();
    search?.focus();
  });

  apply();
}
