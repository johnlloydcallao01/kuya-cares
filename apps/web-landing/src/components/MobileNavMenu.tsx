"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export default function MobileNavMenu({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnOutsidePointer(event: PointerEvent) {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(".header-contact-panel, .header-contact-backdrop")
      ) {
        return;
      }

      if (
        target instanceof Node &&
        !panelRef.current?.contains(target) &&
        !triggerRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (
        event.target instanceof Element &&
        event.target.closest(".header-contact-panel")
      ) {
        return;
      }

      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <div className="mobile-nav">
        <button
          aria-controls="mobile-nav-drawer"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="mobile-nav-trigger"
          onClick={() => setIsOpen((open) => !open)}
          ref={triggerRef}
          type="button"
        >
          <span />
          <span />
        </button>
      </div>
      {isOpen
        ? createPortal(
            <>
              <button
                aria-label="Close navigation menu"
                className="mobile-nav-backdrop"
                onClick={closeMenu}
                type="button"
              />
              <div
                aria-labelledby="mobile-nav-drawer-title"
                aria-modal="true"
                className="mobile-nav-drawer"
                id="mobile-nav-drawer"
                ref={panelRef}
                role="dialog"
              >
                <div className="mobile-nav-drawer-head">
                  <div>
                    <span className="mobile-nav-drawer-label">SPA CENTRAL MASSAGE</span>
                    <h2 id="mobile-nav-drawer-title">Menu</h2>
                  </div>
                  <button
                    aria-label="Close navigation menu"
                    className="mobile-nav-drawer-close"
                    onClick={closeMenu}
                    ref={closeButtonRef}
                    type="button"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <nav
                  aria-label="Mobile navigation"
                  className="mobile-nav-drawer-links"
                  onClick={(event) => {
                    if (
                      event.target instanceof Element &&
                      event.target.closest("a")
                    ) {
                      closeMenu();
                    }
                  }}
                >
                  {children}
                </nav>
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}
