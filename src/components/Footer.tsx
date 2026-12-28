import { useState } from "react";
import { FaArrowUp, FaCheck, FaCopy } from "react-icons/fa6";

const branches = [
  { id: "usa", name: "United States", service: "Sundays at 9:00 PM (EST)" },
  { id: "uganda", name: "Uganda", service: "Saturday at 10:00 PM" },
  { id: "malawi", name: "Malawi", service: "Sundays at 3:30 PM" },
];

const links = [
  { label: "Mission and vision", href: "#mission" },
  { label: "Our branches", href: "#locations" },
];

export default function Footer() {
  const [branch, setBranch] = useState(branches[1]);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const email = `${branch.id}@riseandrevival.org`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <footer className="border-t border-[#d6b85a]/45 bg-[#10251d] text-[#edf1e7]">
      <div className="mx-auto grid w-full max-w-[1140px] gap-10 px-4 py-16 md:grid-cols-[1.3fr_0.7fr_1.2fr]">
        <div>
          <h2 className="font-[Cinzel,serif] text-2xl font-semibold">Rise &amp; Revival Ministry</h2>
          <p className="mt-4 max-w-[36ch] text-sm leading-relaxed text-[#edf1e7]/65">
            One ministry in multiple nations, growing together in faith.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="space-y-3 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block text-[#edf1e7]/65 transition hover:translate-x-1.5 hover:text-[#d6b85a]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <div className="flex flex-wrap gap-2">
            {branches.map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={branch.id === b.id}
                onClick={() => {
                  setBranch(b);
                  setStatus("idle");
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs transition ${
                  branch.id === b.id
                    ? "border-[#d6b85a] bg-[#d6b85a] text-[#18372b]"
                    : "border-[#c7a95b]/35 text-[#edf1e7]/70 hover:border-[#d6b85a] hover:text-[#d6b85a]"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
          <p className="mt-5 text-lg">{branch.service}</p>
          <div className="mt-2 flex items-center gap-3 text-sm">
            <a href={`mailto:${email}`} className="break-all text-[#d6b85a] hover:text-[#edf1e7] hover:underline">
              {email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="cursor-pointer rounded-md border border-[#c7a95b]/35 p-2 transition hover:border-[#d6b85a] active:scale-90"
            >
              {status === "copied" ? <FaCheck /> : <FaCopy />}
            </button>
          </div>
          <p role="status" className="mt-2 min-h-5 text-xs text-[#edf1e7]/55">
            {status === "copied" && "Email copied"}
            {status === "failed" && "Couldn’t copy. Select the address instead."}
          </p>
        </div>
      </div>

      <div className="border-t border-[#c7a95b]/20">
        <div className="mx-auto flex w-full max-w-[1140px] items-center justify-between gap-4 px-4 py-5 text-xs text-[#edf1e7]/55">
          <span>© {new Date().getFullYear()} Rise &amp; Revival Ministry</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex cursor-pointer items-center gap-2 hover:text-[#d6b85a]"
          >
            Back to top <FaArrowUp className="transition group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}