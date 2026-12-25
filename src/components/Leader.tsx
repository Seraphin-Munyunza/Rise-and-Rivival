import { useEffect, useState } from "react";

export default function Loader() {
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const fade = setTimeout(() => setLeaving(true), 3500); // time on screen
    const remove = setTimeout(() => setDone(true), 4600); // after the fade
    return () => {
      clearTimeout(fade);
      clearTimeout(remove);
    };
  }, []);

  if (done) return null;

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#e8dcc4] px-6 text-center text-[#2b2925] transition-opacity duration-1000 ease-in-out ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className={`flex flex-col items-center transition duration-1000 ease-in-out starting:scale-95 starting:opacity-0 motion-reduce:transition-none ${leaving ? "-translate-y-6 opacity-0" : "opacity-100"}`}>
      <p className="font-[Cinzel,serif] text-3xl font-semibold text-[#0b3d2e] transition duration-1000 md:text-5xl starting:translate-y-3 starting:opacity-0">
        Rise &amp; Revival
      </p>
      <blockquote className="mt-5 max-w-[38ch] transition delay-300 duration-1000 starting:opacity-0">
        <p className="italic">“Won’t you revive us again, so your people can rejoice in you?”</p>
        <cite className="mt-2 block text-sm not-italic">Psalms 85:6</cite>
      </blockquote>
      <div aria-hidden="true" className="mt-10 flex gap-2">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="size-3 animate-bounce rounded-full bg-[#0b3d2e] motion-reduce:animate-none"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>
      </div>
    </div>
  );
}