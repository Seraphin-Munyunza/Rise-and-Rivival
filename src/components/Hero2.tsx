import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

// Put your photos in public/cards/ with these names
const cards = [
  { title: "Prayer", text: "Seeking God together.", image: "/cards/prayer.jpg" },
  { title: "Bible study", text: "Growing in the Word.", image: "/cards/bible-study.jpg" },
  { title: "Worship", text: "Honouring God with our lives.", image: "/cards/worship.jpg" },
  { title: "Discipleship", text: "Following Christ, helping others follow.", image: "/cards/discipleship.jpg" },
  { title: "Revival", text: "Hearts made new again.", image: "/cards/revival.jpg" },
];

const arrow = "grid size-9 cursor-pointer place-items-center rounded-full transition active:scale-90";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Next card every 1.5s. Stops on hover, keyboard focus, or reduced-motion settings.
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % cards.length), 1500);
    return () => clearTimeout(timer);
  }, [index, paused]);

  const move = (step: number) => setIndex((i) => (i + step + cards.length) % cards.length);

  return (
    <section
      id="story"
      className="relative flex min-h-svh bg-[#e8dcc4] p-5 text-[#22201c] md:p-10"
    >
      <div className="relative flex w-full overflow-hidden rounded-3xl max-md:flex-col max-md:bg-[#f7f6f3] max-md:pb-48">
        <video
          className="absolute inset-0 h-full w-full object-cover object-right max-md:static max-md:order-last max-md:mt-auto max-md:aspect-square max-md:h-auto"
          src="/tree_hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        {/* Bottom padding keeps the words clear of the card */}
        <div className="relative mx-auto w-full max-w-[1180px] px-5 pt-28 pb-56 max-md:pt-28 max-md:pb-2 max-md:text-center">
          <div className="max-w-[540px] transition duration-1000 starting:translate-y-5 starting:opacity-0">
            <h1>
              <span className="block font-[Cinzel,serif] text-sm font-semibold text-[#0b3d2e] md:text-base">
                A generation
              </span>
              <span className="mt-1 block font-['Cinzel',cursive] text-3xl leading-snug font-bold text-[#FFD700] md:text-5xl max-md:text-[#8a6410]">
                passionately pursuing God
              </span>
            </h1>

            <blockquote className="mt-5 max-w-[34ch] max-md:mx-auto">
              <p className="text-xs italic">“Won’t you revive us again, so your people can rejoice in you?”</p>
              <cite className="mt-1 block text-[11px] not-italic">Psalms 85:6</cite>
            </blockquote>
          </div>
        </div>
      </div>

      {/* Sits over the beige padding, flush with the bottom of the hero */}
      <article
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
        onBlur={() => setPaused(false)}
        className="absolute bottom-0 left-1/2 w-[calc(100%-2.5rem)] max-w-[440px] -translate-x-1/2 rounded-t-3xl bg-[#e8dcc4] p-3 shadow-[0_-8px_30px_#0003]"
      >
        <div className="relative h-36 overflow-hidden">
          {cards.map((card, i) => {
            // Position relative to the current card: -2, -1, 0, 1 or 2
            const offset = ((i - index + cards.length + 2) % cards.length) - 2;
            return (
              <div
                key={card.title}
                aria-hidden={offset !== 0}
                className={`absolute inset-0 flex gap-4 transition-all duration-700 ease-in-out motion-reduce:transition-none ${
                  Math.abs(offset) > 1 ? "opacity-0" : "opacity-100"
                }`}
                style={{ transform: `translateX(${offset * 100}%)` }}
              >
                {/* The green shows until a photo is added */}
                <div
                  className="h-full w-32 shrink-0 rounded-2xl bg-[#0b3d2e] bg-cover bg-center sm:w-40"
                  style={{ backgroundImage: `url(${card.image})` }}
                />
                <div className="min-w-0 flex-1 py-2">
                  <p className="text-[10px] text-[#6b6258]">
                    0{i + 1} / 0{cards.length}
                  </p>
                  <h2 className="mt-1 font-[Cinzel,serif] text-base font-semibold">{card.title}</h2>
                  <p className="mt-1 text-[11px] leading-snug text-[#6b6258]">{card.text}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex gap-1">
            {cards.map((c, i) => (
              <span
                key={c.title}
                className={`h-0.5 transition-all duration-500 ${i === index ? "w-7 bg-[#22201c]" : "w-4 bg-[#22201c]/20"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous card" onClick={() => move(-1)} className={`${arrow} bg-white`}>
              <FaArrowLeft aria-hidden />
            </button>
            <button type="button" aria-label="Next card" onClick={() => move(1)} className={`${arrow} bg-[#2b2925] text-white`}>
              <FaArrowRight aria-hidden />
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}