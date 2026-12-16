import { useEffect, useRef, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

import { EASE_OUT_EXPO } from "@/lib/motion";
import { pauseScroll } from "@/lib/scroll";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog (read by screen readers). */
  title: string;
  children: ReactNode;
  /** Enter duration in seconds. */
  duration?: number;
  className?: string;
};

// Dialog with focus trap, Esc / backdrop / X close, and focus restored to the trigger on close.
export function Modal({ open, onClose, title, children, duration = 0.4, className }: ModalProps) {
  // Remember what had focus when the dialog opened, to hand focus back on close.
  const opener = useRef<HTMLElement | null>(null);
  const wasOpen = useRef(false);
  if (open && !wasOpen.current && typeof document !== "undefined") {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  wasOpen.current = open;

  useEffect(() => {
    if (!open) return;
    pauseScroll(true);
    return () => pauseScroll(false);
  }, [open]);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              forceMount
              aria-describedby={undefined}
              data-lenis-prevent
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                opener.current?.focus();
              }}
              className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4 outline-hidden sm:p-8"
              onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
              }}
            >
              <Dialog.Title className="sr-only">{title}</Dialog.Title>
              <motion.div
                className={`relative will-change-transform ${className ?? ""}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                transition={{ duration, ease: EASE_OUT_EXPO }}
              >
                {children}
              </motion.div>
              <Dialog.Close
                aria-label="Close"
                className="fixed right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-surface-2 text-foreground shadow-lift transition-transform duration-200 hover:scale-105 sm:right-6 sm:top-6"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
