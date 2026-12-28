"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FocusEvent as ReactFocusEvent, MouseEvent as ReactMouseEvent } from "react";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import UserStatusButton from "@/app/components/UserStatusButton";
import { MENUS, PRODUCTS } from "@/app/components/siteNav";
import type { NavLink, Product, ProductTab } from "@/app/components/siteNav";
import { inter } from "@/app/fonts/inter";
import styles from "./MarketingHeader.module.css";

const ALL_PAGES = "all pages";

const productFor = (path: string) =>
  PRODUCTS.find(({ pages }) =>
    pages.some((page) => path === page || path.startsWith(`${page}/`))
  );

/* the tab for this address; inner pages such as a single mold record light up their parent */
const currentTab = ({ tabs }: Product, path: string) =>
  tabs.find(({ href }) => href === path) ??
  tabs.slice(1).find(({ href }) => path.startsWith(`${href}/`));

/* scroll to a heading that lives inside an embedded page, once that page has loaded */
function showInFrame({ frame, heading }: NonNullable<ProductTab["inFrame"]>) {
  const box = document.getElementById(frame);
  if (!(box instanceof HTMLIFrameElement)) return;
  const found = box.contentDocument?.getElementById(heading);
  const inside = found ? found.getBoundingClientRect().top : 0;
  window.scrollTo({ top: window.scrollY + box.getBoundingClientRect().top + inside - 88 });
  if (!found) {
    box.addEventListener("load", () => showInFrame({ frame, heading }), { once: true });
  }
}

const watchTheme = (changed: () => void) => {
  const watcher = new MutationObserver(changed);
  watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => watcher.disconnect();
};
const isDark = () => !document.documentElement.classList.contains("light");

function ThemeButton() {
  const dark = useSyncExternalStore(watchTheme, isDark, () => true);

  const handleClick = () => {
    const root = document.documentElement;
    const next = dark ? "light" : "dark";
    root.classList.remove("light", "dark");
    root.classList.add(next);
    localStorage.setItem("theme", next);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${styles.item} ${styles.square}`}
      aria-label={dark ? "Switch to the light theme" : "Switch to the dark theme"}
    >
      {dark ? <Sun size={22} aria-hidden="true" /> : <Moon size={22} aria-hidden="true" />}
    </button>
  );
}

function MenuLink({ link, onClick }: { link: NavLink; onClick: () => void }) {
  return (
    <Link href={link.href} className={styles.menuLink} onClick={onClick}>
      {link.icon && <Image src={link.icon} alt="" width={34} height={34} className={styles.icon} />}
      {link.label}
    </Link>
  );
}

export default function MarketingHeader() {
  const pathname = usePathname() ?? "";
  const headerRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  // a menu belongs to the page it was opened on, so going to another page closes it
  const [opened, setOpened] = useState<{ menu: string; page: string } | null>(null);
  const open = opened?.page === pathname ? opened.menu : null;
  const close = () => setOpened(null);
  const toggle = (menu: string) =>
    setOpened(open === menu ? null : { menu, page: pathname });

  const product = productFor(pathname);
  const current = product && currentTab(product, pathname);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpened(null);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpened(null);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    // on a phone the tabs scroll sideways; bring the current one into view
    const row = tabsRef.current;
    const tab = row?.querySelector<HTMLElement>("[aria-current=page]");
    if (row && tab) row.scrollLeft = tab.offsetLeft + tab.offsetWidth + 24 - row.clientWidth;

    // arriving from another page at a heading inside an embedded page
    const here = pathname + window.location.hash;
    const target = productFor(pathname)?.tabs.find(({ href }) => href === here)?.inFrame;
    if (target) showInFrame(target);
  }, [pathname]);

  // on a product page the top row scrolls out of view; reaching it with the
  // keyboard returns the page to the top, where it is
  const handleTopFocus = (event: ReactFocusEvent<HTMLElement>) => {
    if (product && event.relatedTarget && event.target.matches(":focus-visible")) {
      window.scrollTo({ top: 0 });
    }
  };

  const handleTab = (event: ReactMouseEvent, { href, inFrame }: ProductTab) => {
    close();
    if (!inFrame || href.split("#")[0] !== pathname) return;
    event.preventDefault();
    window.history.replaceState(null, "", href);
    showInFrame(inFrame);
  };

  return (
    <header
      ref={headerRef}
      className={`${inter.variable} ${styles.header} ${product ? styles.withProduct : ""}`}
    >
      <div className={`${styles.wrap} ${styles.top}`} onFocus={handleTopFocus}>
        <Link href="/" className={styles.brand}>
          Predilytics
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          {MENUS.map(({ name, links }) => (
            <div key={name} className={styles.group}>
              <button
                type="button"
                onClick={() => toggle(name)}
                className={styles.item}
                aria-expanded={open === name}
                aria-controls={`${name.toLowerCase()}-menu`}
              >
                {name}
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              {open === name && (
                <div id={`${name.toLowerCase()}-menu`} className={styles.menu}>
                  {links.map((link) => (
                    <MenuLink key={link.href} link={link} onClick={close} />
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/pricing" className={styles.item} onClick={close}>
            Pricing
          </Link>
        </nav>

        <div className={styles.side}>
          <Link
            href="/billing/portal"
            prefetch={false}
            className={`${styles.item} ${styles.wide}`}
            onClick={close}
          >
            Manage your subscription
          </Link>
          <div className={styles.account}>
            <UserStatusButton />
          </div>
          <ThemeButton />
          <button
            type="button"
            onClick={() => toggle(ALL_PAGES)}
            className={`${styles.item} ${styles.menuButton}`}
            aria-label="Menu"
            aria-expanded={open === ALL_PAGES}
            aria-controls="all-pages-menu"
          >
            {open === ALL_PAGES ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {open === ALL_PAGES && (
        <nav id="all-pages-menu" aria-label="All pages" className={styles.sheet}>
          {MENUS.map(({ name, links }) => (
            <div key={name} role="group" aria-label={name}>
              <span className={styles.sheetTitle}>{name}</span>
              {links.map((link) => (
                <MenuLink key={link.href} link={link} onClick={close} />
              ))}
            </div>
          ))}
          <div className={styles.sheetEnd}>
            <Link href="/pricing" className={styles.menuLink} onClick={close}>
              Pricing
            </Link>
            <Link href="/billing/portal" prefetch={false} className={styles.menuLink} onClick={close}>
              Manage your subscription
            </Link>
          </div>
        </nav>
      )}

      {product && (
        <div className={styles.productRow}>
          <div ref={tabsRef} className={`${styles.wrap} ${styles.tabs}`}>
            <span className={styles.product}>
              <Image src={product.icon} alt="" width={30} height={30} className={styles.icon} />
              {product.name}
            </span>
            <nav aria-label={product.name} className={styles.tabList}>
              {product.tabs.map((tab) => (
                <Link
                  key={tab.label}
                  href={tab.href}
                  prefetch={tab.prefetch}
                  scroll={tab.inFrame ? false : undefined}
                  className={styles.tab}
                  aria-current={tab === current ? "page" : undefined}
                  onClick={(event) => handleTab(event, tab)}
                >
                  {tab.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
