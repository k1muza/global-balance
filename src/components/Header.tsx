'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import logo from '../assets/brand/logo-lockup.png';
import { divisions } from '../data/divisions';
import { company, primaryPhone } from '../data/site';
import { Icon } from './Icon';
import { SiteLink } from './SiteLink';

const primaryLinks = [
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
];

const megaDescriptions: Record<string, string> = {
  'hardware-industrial': 'Tools, fixings, welding and safety supplies, quoted to your list',
  'construction-engineering': 'Renovations, construction support and project management',
  'technology-security': 'Software, computer applications and security systems installation',
};

/** Elements outside the header that the open mobile menu covers. */
const COVERED_SELECTOR = '#main, [data-site-footer], [data-skip-link], [data-site-ribbon]';

/** The thin navy ribbon above the main bar: motto, location and direct contact. */
function Ribbon() {
  return (
    <div
      data-site-ribbon
      className="bg-navy-950 text-[0.75rem] text-navy-100 min-[400px]:text-[0.8rem] sm:text-[0.82rem]"
    >
      <div className="container-site flex min-h-9 items-center justify-between gap-2 sm:gap-4">
        <p className="flex items-center gap-3 whitespace-nowrap">
          <span className="font-display font-bold tracking-[0.01em] text-white">
            <span className="text-green-400">Supply.</span> Build. Innovate.
          </span>
          <span aria-hidden="true" className="hidden h-3.5 w-px bg-navy-700 lg:block" />
          <span className="hidden lg:inline">
            {company.address.locality}, {company.address.city}, {company.address.country}
          </span>
        </p>
        <ul className="flex items-center gap-1 sm:gap-3" aria-label="Direct contact">
          {company.phones.map((phone, index) => (
            <li key={phone.tel} className={index > 0 ? 'hidden lg:block' : ''}>
              <a
                href={`tel:${phone.tel}`}
                className="inline-flex min-h-7 items-center gap-1.5 px-1 font-semibold whitespace-nowrap text-white hover:text-green-400"
              >
                <Icon name="phone" className="hidden size-3.5 text-green-400 min-[400px]:block" />
                {phone.display}
              </a>
            </li>
          ))}
          <li className="hidden md:block">
            <a
              href={`mailto:${company.email}`}
              className="inline-flex min-h-7 items-center gap-1.5 px-1 font-semibold text-white hover:text-green-400"
            >
              <Icon name="mail" className="size-3.5 text-green-400" />
              {company.email}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(0);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const menuId = useId();
  const solutionsId = useId();
  const barRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const solutionsButtonRef = useRef<HTMLButtonElement>(null);

  const isCurrent = (href: string) => pathname === href;
  const inSolutions = pathname === '/solutions' || pathname.startsWith('/solutions/');

  const closeMenu = useCallback((restoreFocus: boolean) => {
    setMenuOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Close menus when the route changes (link selection, back/forward).
  useEffect(() => {
    setMenuOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  // While the full-height mobile menu is open, the page behind it is inert:
  // it cannot receive focus or clicks and the document does not scroll.
  useEffect(() => {
    const covered = document.querySelectorAll<HTMLElement>(COVERED_SELECTOR);
    for (const el of covered) el.inert = menuOpen;
    document.documentElement.classList.toggle('overflow-hidden', menuOpen);
    return () => {
      for (const el of covered) el.inert = false;
      document.documentElement.classList.remove('overflow-hidden');
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (menuOpen) closeMenu(true);
      if (solutionsOpen) {
        setSolutionsOpen(false);
        solutionsButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (solutionsOpen && !dropdownRef.current?.contains(event.target as Node)) {
        setSolutionsOpen(false);
      }
    };
    desktop.addEventListener('change', onChange);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      desktop.removeEventListener('change', onChange);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen, solutionsOpen, closeMenu]);

  const toggleMenu = () => {
    // The panel starts directly below the bar, wherever the ribbon has scrolled to.
    setMenuTop(barRef.current?.getBoundingClientRect().bottom ?? 0);
    setMenuOpen((open) => !open);
  };

  const navLinkClass = (active: boolean) =>
    `relative inline-flex min-h-11 items-center px-3 font-display text-[0.95rem] font-semibold transition-colors hover:text-green-800 ${
      active
        ? 'text-navy-900 after:absolute after:inset-x-3 after:bottom-1 after:h-[3px] after:bg-green-600'
        : 'text-navy-800'
    }`;

  return (
    <>
      <Ribbon />
      <header
        ref={barRef}
        data-site-header
        className="sticky top-0 z-50 border-b border-line bg-white"
      >
        <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-[76px]">
          <SiteLink
            href="/"
            className="flex shrink-0 items-center"
            aria-label={`${company.name}, home`}
          >
            <Image
              src={logo}
              alt=""
              width={200}
              height={52}
              loading="eager"
              sizes="(min-width: 1024px) 200px, 160px"
              className="h-auto w-40 lg:w-[200px]"
            />
          </SiteLink>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              <li>
                <SiteLink
                  href="/about"
                  className={navLinkClass(isCurrent('/about'))}
                  aria-current={isCurrent('/about') ? 'page' : undefined}
                >
                  About
                </SiteLink>
              </li>
              <li>
                <div
                  ref={dropdownRef}
                  className="relative"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
                      setSolutionsOpen(false);
                  }}
                >
                  <button
                    ref={solutionsButtonRef}
                    type="button"
                    className={`${navLinkClass(inSolutions)} gap-1`}
                    aria-expanded={solutionsOpen}
                    aria-controls={solutionsId}
                    onClick={() => setSolutionsOpen((open) => !open)}
                  >
                    Solutions
                    <Icon
                      name="chevronDown"
                      className={`size-4 transition-transform ${solutionsOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Mega menu: three divisions with a navy quick-links aside. */}
                  <div
                    id={solutionsId}
                    hidden={!solutionsOpen}
                    className="absolute top-[calc(100%+0.85rem)] left-1/2 w-[46rem] -translate-x-1/2 border-t-4 border-green-600 bg-white shadow-[0_24px_48px_-20px_rgb(4_36_79/0.45)]"
                  >
                    <div className="grid grid-cols-[1fr_15rem]">
                      <ul className="divide-y divide-line py-2">
                        {divisions.map((d, index) => (
                          <li key={d.slug}>
                            <SiteLink
                              href={d.href}
                              aria-current={isCurrent(d.href) ? 'page' : undefined}
                              className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-2 px-6 py-4 transition-colors hover:bg-navy-50 aria-[current=page]:bg-navy-50"
                            >
                              <span
                                aria-hidden="true"
                                className="pt-0.5 font-display text-sm font-extrabold text-green-700"
                              >
                                0{index + 1}
                              </span>
                              <span>
                                <span className="block font-display text-[0.7rem] font-bold tracking-[0.14em] text-green-700 uppercase">
                                  {d.label}
                                </span>
                                <span className="mt-0.5 block font-display text-[1.02rem] font-bold text-navy-900 group-hover:text-green-800">
                                  {d.name}
                                </span>
                                <span className="mt-1 block text-sm text-muted">
                                  {megaDescriptions[d.slug]}
                                </span>
                              </span>
                              <Icon
                                name="arrowRight"
                                className="mt-5 size-4 text-navy-800 transition-transform group-hover:translate-x-1"
                              />
                            </SiteLink>
                          </li>
                        ))}
                      </ul>
                      <div className="on-dark grid-lines relative flex flex-col bg-navy-900 p-6 text-white">
                        <span
                          aria-hidden="true"
                          className="absolute top-0 right-6 h-10 w-3 -skew-x-[24deg] bg-green-600"
                        />
                        <p className="font-display text-[0.7rem] font-bold tracking-[0.14em] text-green-400 uppercase">
                          Quick links
                        </p>
                        <ul className="mt-4 space-y-1">
                          <li>
                            <SiteLink
                              href="/solutions"
                              aria-current={isCurrent('/solutions') ? 'page' : undefined}
                              className="flex min-h-10 items-center justify-between gap-3 font-display text-sm font-bold text-white hover:text-green-400"
                            >
                              Compare all divisions <Icon name="arrowRight" className="size-4" />
                            </SiteLink>
                          </li>
                          <li>
                            <SiteLink
                              href="/products"
                              className="flex min-h-10 items-center justify-between gap-3 font-display text-sm font-bold text-white hover:text-green-400"
                            >
                              Product catalogue <Icon name="arrowRight" className="size-4" />
                            </SiteLink>
                          </li>
                          <li>
                            <SiteLink
                              href="/experience"
                              className="flex min-h-10 items-center justify-between gap-3 font-display text-sm font-bold text-white hover:text-green-400"
                            >
                              Project approach <Icon name="arrowRight" className="size-4" />
                            </SiteLink>
                          </li>
                        </ul>
                        <SiteLink
                          href="/request-quote"
                          className="btn btn-primary btn-sm mt-auto self-start"
                        >
                          Request a quote
                        </SiteLink>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              {primaryLinks.slice(1).map((link) => (
                <li key={link.href}>
                  <SiteLink
                    href={link.href}
                    className={navLinkClass(isCurrent(link.href))}
                    aria-current={isCurrent(link.href) ? 'page' : undefined}
                  >
                    {link.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <SiteLink
              href="/request-quote"
              className="btn btn-primary btn-sm hidden sm:inline-flex"
            >
              Request a quote
            </SiteLink>
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex size-12 items-center justify-center border border-line text-navy-900 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              onClick={toggleMenu}
            >
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
              <Icon name={menuOpen ? 'close' : 'menu'} className="size-6" />
            </button>
          </div>
        </div>

        <div
          id={menuId}
          hidden={!menuOpen}
          style={{ top: menuTop }}
          className="fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-line bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="container-site pt-4 pb-10">
            <ul className="divide-y divide-line border-b border-line">
              <li>
                <SiteLink
                  href="/"
                  className="flex min-h-13 items-center py-3 font-display text-lg font-bold text-navy-900 aria-[current=page]:text-green-800"
                  aria-current={isCurrent('/') ? 'page' : undefined}
                >
                  Home
                </SiteLink>
              </li>
              <li className="py-3">
                <SiteLink
                  href="/solutions"
                  className="flex min-h-11 items-center font-display text-lg font-bold text-navy-900 aria-[current=page]:text-green-800"
                  aria-current={isCurrent('/solutions') ? 'page' : undefined}
                >
                  Solutions
                </SiteLink>
                <ul className="mt-1 mb-1 space-y-1 border-l-[3px] border-green-600 pl-4">
                  {divisions.map((d, index) => (
                    <li key={d.slug}>
                      <SiteLink
                        href={d.href}
                        aria-current={isCurrent(d.href) ? 'page' : undefined}
                        className="flex min-h-12 items-center gap-3 py-1 aria-[current=page]:text-green-800"
                      >
                        <span
                          aria-hidden="true"
                          className="font-display text-sm font-extrabold text-green-700"
                        >
                          0{index + 1}
                        </span>
                        <span className="flex flex-col">
                          <span className="font-display text-[0.7rem] font-bold tracking-[0.12em] text-green-700 uppercase">
                            {d.label}
                          </span>
                          <span className="font-display font-semibold text-navy-900">{d.name}</span>
                        </span>
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </li>
              {primaryLinks.map((link) => (
                <li key={link.href}>
                  <SiteLink
                    href={link.href}
                    className="flex min-h-13 items-center py-3 font-display text-lg font-bold text-navy-900 aria-[current=page]:text-green-800"
                    aria-current={isCurrent(link.href) ? 'page' : undefined}
                  >
                    {link.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
            <SiteLink href="/request-quote" className="btn btn-primary mt-6 w-full">
              Request a quote
            </SiteLink>
            <ul className="mt-6 space-y-1 text-navy-900">
              {company.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="flex min-h-11 items-center gap-3 font-semibold"
                  >
                    <Icon name="phone" className="size-4 text-green-700" />
                    {phone.display}
                    {phone !== primaryPhone && (
                      <span className="text-sm font-normal text-muted">(alternative)</span>
                    )}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex min-h-11 items-center gap-3 font-semibold break-all"
                >
                  <Icon name="mail" className="size-4 text-green-700" />
                  {company.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
