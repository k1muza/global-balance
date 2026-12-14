'use client';

import { useEffect } from 'react';
import { initCatalogue } from '../scripts/catalogue';
import { initQuoteForm } from '../scripts/quote-form';

function initializeNavigation(): () => void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return () => undefined;

  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const mobileNav = header.querySelector<HTMLElement>('nav[aria-label="Mobile"]');
  const dropdown = header.querySelector<HTMLElement>('[data-dropdown]');
  const dropdownToggle = dropdown?.querySelector<HTMLButtonElement>('[data-dropdown-toggle]');
  const dropdownPanel = dropdown?.querySelector<HTMLElement>('[data-dropdown-panel]');

  for (const link of header.querySelectorAll<HTMLAnchorElement>('nav a[href]')) {
    const href = link.getAttribute('href');
    if (!href || href !== path) continue;
    link.setAttribute('aria-current', 'page');
    if (mobileNav?.contains(link)) {
      const marker = document.createElement('span');
      marker.className = 'slash';
      marker.setAttribute('aria-hidden', 'true');
      link.append(marker);
    } else {
      link.classList.add('nav-active');
    }
  }

  if (path === '/solutions' || path.startsWith('/solutions/')) {
    dropdownToggle?.classList.add('nav-active');
  }

  const setDropdownOpen = (open: boolean) => {
    dropdownToggle?.setAttribute('aria-expanded', String(open));
    dropdownPanel?.classList.toggle('hidden', !open);
  };
  const onDropdownClick = () => {
    setDropdownOpen(dropdownToggle?.getAttribute('aria-expanded') !== 'true');
  };
  const onDropdownFocusOut = (event: FocusEvent) => {
    if (!dropdown?.contains(event.relatedTarget as Node | null)) setDropdownOpen(false);
  };
  const onDocumentClick = (event: MouseEvent) => {
    if (!dropdown?.contains(event.target as Node)) setDropdownOpen(false);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && dropdownToggle?.getAttribute('aria-expanded') === 'true') {
      setDropdownOpen(false);
      dropdownToggle.focus();
    }
    if (event.key === 'Escape' && mobileToggle?.getAttribute('aria-expanded') === 'true') {
      setMobileOpen(false);
      mobileToggle.focus();
    }
  };

  dropdownToggle?.addEventListener('click', onDropdownClick);
  dropdown?.addEventListener('focusout', onDropdownFocusOut);
  document.addEventListener('click', onDocumentClick);

  const mobileToggle = header.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const mobileMenu = header.querySelector<HTMLElement>('[data-mobile-menu]');
  const mobileLabel = mobileToggle?.querySelector<HTMLElement>('[data-mobile-label]');
  const iconOpen = mobileToggle?.querySelector<HTMLElement>('[data-icon-open]');
  const iconClose = mobileToggle?.querySelector<HTMLElement>('[data-icon-close]');
  const setMobileOpen = (open: boolean) => {
    mobileToggle?.setAttribute('aria-expanded', String(open));
    mobileMenu?.classList.toggle('hidden', !open);
    iconOpen?.classList.toggle('hidden', open);
    iconClose?.classList.toggle('hidden', !open);
    if (mobileLabel) mobileLabel.textContent = open ? 'Close menu' : 'Open menu';
    document.documentElement.classList.toggle('overflow-hidden', open);
  };
  const onMobileClick = () => {
    setMobileOpen(mobileToggle?.getAttribute('aria-expanded') !== 'true');
  };
  const mediaQuery = window.matchMedia('(min-width: 1024px)');
  const onMediaChange = (event: MediaQueryListEvent) => {
    if (event.matches) setMobileOpen(false);
  };

  mobileToggle?.addEventListener('click', onMobileClick);
  document.addEventListener('keydown', onKeyDown);
  mediaQuery.addEventListener('change', onMediaChange);

  return () => {
    dropdownToggle?.removeEventListener('click', onDropdownClick);
    dropdown?.removeEventListener('focusout', onDropdownFocusOut);
    document.removeEventListener('click', onDocumentClick);
    mobileToggle?.removeEventListener('click', onMobileClick);
    document.removeEventListener('keydown', onKeyDown);
    mediaQuery.removeEventListener('change', onMediaChange);
  };
}

export function SiteInteractions() {
  useEffect(() => {
    const cleanupNavigation = initializeNavigation();
    initCatalogue();
    initQuoteForm();
    return cleanupNavigation;
  }, []);

  return null;
}
