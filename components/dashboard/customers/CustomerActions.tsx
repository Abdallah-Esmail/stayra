"use client";

import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

interface CustomerActionsProps {
  customerName: string;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const MENU_HEIGHT = 140; // approx., used to decide whether to open upwards

/**
 * Row actions dropdown. The menu is rendered in a portal with fixed positioning
 * so it isn't clipped by the table's horizontal scroll container.
 */
export default function CustomerActions({
  customerName,
  onView,
  onEdit,
  onDelete,
}: CustomerActionsProps) {
  const [position, setPosition] = useState<{ top?: number; bottom?: number; right: number } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const open = position !== null;

  const close = () => setPosition(null);

  const toggle = () => {
    if (open) return close();
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const right = window.innerWidth - rect.right;
    const openUp = window.innerHeight - rect.bottom < MENU_HEIGHT + 8;
    setPosition(
      openUp ? { bottom: window.innerHeight - rect.top + 4, right } : { top: rect.bottom + 4, right },
    );
  };

  useEffect(() => {
    if (!open) return;

    menuRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    const onViewportChange = () => close();

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  }, [open]);

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const index = items.indexOf(document.activeElement as HTMLElement);
    const next = e.key === "ArrowDown" ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  const run = (action: () => void) => () => {
    close();
    action();
  };

  const itemClass =
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none";

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Actions for ${customerName}`}
        className={`flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
          open ? "bg-slate-100 text-slate-900" : ""
        }`}
      >
        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
      </button>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            aria-label={`Actions for ${customerName}`}
            onKeyDown={onMenuKeyDown}
            style={{ top: position.top, bottom: position.bottom, right: position.right }}
            className="fixed z-50 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
          >
            <button
              type="button"
              role="menuitem"
              onClick={run(onView)}
              className={`${itemClass} text-slate-700 hover:bg-slate-50 focus-visible:bg-slate-50`}
            >
              <Eye className="h-4 w-4 text-slate-400" aria-hidden="true" />
              View Details
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={run(onEdit)}
              className={`${itemClass} text-slate-700 hover:bg-slate-50 focus-visible:bg-slate-50`}
            >
              <Pencil className="h-4 w-4 text-slate-400" aria-hidden="true" />
              Edit
            </button>
            <div className="my-1 border-t border-slate-100" role="separator" />
            <button
              type="button"
              role="menuitem"
              onClick={run(onDelete)}
              className={`${itemClass} text-red-600 hover:bg-red-50 focus-visible:bg-red-50`}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Delete
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
