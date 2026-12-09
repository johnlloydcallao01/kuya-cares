"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PHONE_CONTACTS } from "@/lib/site-data";

export default function HeaderContactMenu({
  mobile = false,
}: {
  mobile?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelId = `header-contact-panel-${mobile ? "mobile" : "desktop"}`;

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnOutsidePointer(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !panelRef.current?.contains(event.target) &&
        !triggerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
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
      <div className={`header-contact${mobile ? " header-contact-mobile" : ""}`}>
        <button
          aria-controls={panelId}
          aria-expanded={isOpen}
          className="header-contact-trigger"
          onClick={() => setIsOpen((open) => !open)}
          ref={triggerRef}
          type="button"
        >
          Contact <span aria-hidden="true">⌄</span>
        </button>
      </div>
      {isOpen
        ? createPortal(
            <>
              <button
                aria-label="Close contact menu"
                className="header-contact-backdrop"
                onClick={closeMenu}
                type="button"
              />
              <div
                aria-labelledby={`${panelId}-title`}
                aria-modal="true"
                className="header-contact-panel"
                id={panelId}
                ref={panelRef}
                role="dialog"
              >
                <div className="header-contact-panel-head">
                  <div>
                    <span className="header-contact-label">TALK TO US</span>
                    <h2 id={`${panelId}-title`}>Get in touch</h2>
                  </div>
                  <button
                    aria-label="Close contact menu"
                    className="header-contact-close"
                    onClick={closeMenu}
                    ref={closeButtonRef}
                    type="button"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
                <p className="header-contact-intro">
                  Call or message us to arrange your appointment.
                </p>
                <div className="header-contact-links">
                  {PHONE_CONTACTS.map((phone, index) => (
                    <a
                      href={`tel:${phone.international}`}
                      key={phone.international}
                    >
                      <span className="header-contact-link-detail">
                        <small>PHONE 0{index + 1}</small>
                        <strong>{phone.display}</strong>
                      </span>
                      <span
                        aria-hidden="true"
                        className="header-contact-link-icon"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                  <a
                    href="https://www.facebook.com/share/1a6B1RdkGm/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="header-contact-link-detail">
                      <small>SOCIAL</small>
                      <strong>Facebook page</strong>
                    </span>
                    <span
                      aria-hidden="true"
                      className="header-contact-link-icon"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}
