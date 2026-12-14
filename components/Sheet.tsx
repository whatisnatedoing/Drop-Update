"use client";

import { useEffect, useRef } from "react";

/** A native <dialog> that React can open and close. */
export default function Sheet({ open, onClose, children, ...rest }: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  "aria-label": string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} {...rest}>
      {children}
    </dialog>
  );
}
