"use client";

import { useState } from "react";
import { advanceOrderStatusAction } from "@/lib/admin-actions";

export default function OrderPipelineControl({
  orderId,
  nextStatus,
  nextLabel,
}: {
  orderId: number;
  nextStatus: string;
  nextLabel: string;
}) {
  const [note, setNote] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 border-t border-cream/10 pt-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="btn-fill !px-5 !py-2.5 !text-[10px]"
        aria-expanded={open}
      >
        Move to “{nextLabel}”
      </button>
      {open && (
        <form action={advanceOrderStatusAction} className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input type="hidden" name="orderId" value={orderId} />
          <input type="hidden" name="status" value={nextStatus} />
          <label className="sr-only" htmlFor={`note-${orderId}`}>
            Optional note
          </label>
          <input
            id={`note-${orderId}`}
            name="note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional note the customer will see (e.g. “Rider: Musa, bike 12”)"
            className="w-full border border-cream/20 bg-coal px-4 py-2.5 text-[13px] text-cream placeholder:text-cream/35 focus:border-brown focus:outline-none"
          />
          <button type="submit" className="btn-fill shrink-0 !px-6 !py-2.5 !text-[10px]">
            Confirm “{nextLabel}”
          </button>
        </form>
      )}
    </div>
  );
}
