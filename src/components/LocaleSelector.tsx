"use client";

import type { KeyboardEvent } from "react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useGT, useSetLocale } from "gt-next";

const MENU_GAP = 6;
const MENU_MAX_HEIGHT = 200;
const VIEWPORT_PADDING = 8;

const localeOptions = [
  { code: "de", name: "Deutsch" },
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "it", name: "Italiano" },
  { code: "sw", name: "Kiswahili" },
  { code: "nl", name: "Nederlands" },
  { code: "no", name: "Norsk" },
  { code: "pt", name: "Português" },
  { code: "el", name: "Ελληνικά" },
  { code: "ru", name: "Русский" },
  { code: "ko", name: "한국어" },
  { code: "zh", name: "中文" },
  { code: "ja", name: "日本語" },
];

export default function LocaleSelector({ locale }: { locale: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLSpanElement>(null);
  const id = useId();
  const gt = useGT();
  const setLocale = useSetLocale();
  const currentLocale = localeOptions.find((option) => option.code === locale) ?? localeOptions[1];

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen]);

  useLayoutEffect(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!isOpen || !trigger || !menu) return;

    const updateMenuPosition = () => {
      const triggerRect = trigger.getBoundingClientRect();
      const spaceBelow = window.innerHeight - triggerRect.bottom - MENU_GAP - VIEWPORT_PADDING;
      const spaceAbove = triggerRect.top - MENU_GAP - VIEWPORT_PADDING;
      const openAbove = spaceAbove >= MENU_MAX_HEIGHT || spaceAbove >= spaceBelow;
      const maxLeft = document.documentElement.clientWidth - menu.offsetWidth - VIEWPORT_PADDING;
      menu.style.left = `${Math.max(VIEWPORT_PADDING, Math.min(triggerRect.left, maxLeft))}px`;
      menu.style.maxHeight = `${Math.max(0, Math.min(MENU_MAX_HEIGHT, openAbove ? spaceAbove : spaceBelow))}px`;
      menu.style.top = openAbove ? "auto" : `${triggerRect.bottom + MENU_GAP}px`;
      menu.style.bottom = openAbove ? `${window.innerHeight - triggerRect.top + MENU_GAP}px` : "auto";
    };

    updateMenuPosition();
    menu.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }

  function navigateOptions(event: KeyboardEvent<HTMLSpanElement>) {
    if (event.key === "Tab" || event.key === "Escape") {
      if (event.key === "Escape") event.preventDefault();
      closeMenu();
      return;
    }

    const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'));
    const index = options.indexOf(event.target as HTMLButtonElement);
    let nextIndex: number;
    switch (event.key) {
      case "ArrowDown":
        nextIndex = (index + 1) % options.length;
        break;
      case "ArrowUp":
        nextIndex = (index - 1 + options.length) % options.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = options.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    options[nextIndex].focus();
  }

  return (
    <span className="language-selector" ref={rootRef}>
      <button
        ref={triggerRef}
        id={id}
        className="language-selector__trigger"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? `${id}-options` : undefined}
        aria-label={`${gt`Select language`}, ${currentLocale.name}`}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <svg className="language-selector__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" />
        </svg>
        <span lang={currentLocale.code}>{currentLocale.name}</span>
        <svg className="language-selector__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <span
          ref={menuRef}
          id={`${id}-options`}
          className="language-selector__menu"
          role="listbox"
          aria-labelledby={id}
          onKeyDown={navigateOptions}
        >
          {localeOptions.map((option) => {
            const isSelected = option.code === currentLocale.code;

            return (
              <button
                key={option.code}
                className="language-selector__option"
                type="button"
                role="option"
                aria-selected={isSelected}
                tabIndex={-1}
                lang={option.code}
                onClick={() => {
                  closeMenu();
                  if (!isSelected) setLocale(option.code);
                }}
              >
                {option.name}
                {isSelected && <span aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </span>
      )}
    </span>
  );
}
