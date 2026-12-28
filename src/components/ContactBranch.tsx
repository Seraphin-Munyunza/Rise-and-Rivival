import { useState } from "react";
import { FaArrowRight, FaCheck, FaCopy } from "react-icons/fa6";

export default function ContactBranch({ phone }: { phone: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(phone);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="text-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          setOpen(!open);
          setStatus("idle");
        }}
        className="inline-flex cursor-pointer items-center gap-2 text-[#d4af37] hover:text-white"
      >
        Contact Branch
        <FaArrowRight aria-hidden className={`transition ${open ? "rotate-90" : ""}`} />
      </button>

      {open && (
        <div className="mt-3 flex flex-wrap items-center gap-3 transition starting:-translate-y-1 starting:opacity-0">
          <a href={`tel:${phone.replaceAll(" ", "")}`} className="text-base text-white select-all">
            {phone}
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#d4af37]/40 px-3 py-1.5 text-xs text-[#d4af37] active:scale-95"
          >
            {status === "copied" ? <FaCheck aria-hidden /> : <FaCopy aria-hidden />}
            {status === "copied" ? "Copied" : "Copy"}
          </button>
          <span role="status" className="text-xs text-[#999]">
            {status === "failed" && "Couldn’t copy. Select the number instead."}
          </span>
        </div>
      )}
    </div>
  );
}