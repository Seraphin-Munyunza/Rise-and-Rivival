import { useState } from "react";
import { FaArrowRight, FaClock, FaLocationDot } from "react-icons/fa6";
import ContactBranch from "./ContactBranch";

const locations = [
  {
    id: "usa",
    name: "United States",
    short: "USA",
    address: "United States Branch",
    phone: "+1 000 000 0000", 
    intro:
      "A community of believers committed to worship, spiritual growth, and sharing the love of Christ. Join us as we build faith, strengthen families, and impact our communities through the Gospel.",
    

    activities: [
  ["Bible Study", "Bible Study", "Every Monday, Tuesday, Wednesday & Thursday · 9:00 PM (EST)", "Study God’s Word together from Monday to Thursday."],
  ["Prayer", "Friday Prayer", "Every Friday · 9:00 PM (EST)", "An evening of prayer, seeking God together."],
  ["Teaching", "Biblical Teaching", "Every Saturday & Sunday · 9:00 PM (EST)", "Weekend teaching from the Word of God."],
  ["Fasting", "Monthly Fasting & Prayer", "Thu, Fri & Sat · Beginning and end of every month", "Three days of fasting and prayer, with morning prayer at 7:00 AM (EST)."],
],
    leaders: [
  ["Pastor Kalonji Matamba", "Founder and CEO", "Sets the ministry’s vision, guides its direction and oversees its leadership.", "/CEO.jpeg"],
  ["Ma Esperance", "President", "Leads the leadership team, chairs meetings and ensures decisions are carried out.", "/President_USA.jpeg"],
  ["Emmanuel Shumbana", "Vice-President", "Supports the President and takes on their duties in their absence.", "/vice_USA_1.jpeg"],
  ["Ma Deborah", "Counsellor", "Offers guidance, prayerful support and advice to members and leaders.", "/Adviser_USA.jpeg"],
  ["Ma Sophia", "Secretary", "Keeps records and minutes, handles correspondence and shares announcements.", "/secretary.jpeg"],
  ["Ma Angelani", "Treasurer", "Manages the ministry’s funds, keeps financial records and reports on them.", "/Treasurer_USA1.jpeg"],
],
  },
  {
    id: "uganda",
    name: "Uganda",
    short: "UGANDA",
    address: "Uganda Branch · Kampala",
    phone: "+256 766671906", 
    intro:
      "Rooted in faith and driven by a vision for revival, our Uganda branch is committed to transforming lives through prayer, worship, discipleship, and community outreach.",
    
activities: [
  // ["Worship", "Sunday Celebration Service", "Every Sunday · 10:00 PM", "Experience inspiring worship, biblical teaching, and a welcoming church family."],
  ["Bible study", "Bible Study", "Every Monday, Wednesday & Saturday · 10:00 PM", "Study God’s Word together and grow in understanding."],
  ["Prayer", "Friday Prayer Gathering", "Every Friday · 10:00 PM", "Come together in prayer for families, communities, and nations."],
],

    leaders: [
      ["Apotre Djafari", "Branch President", "Dedicated to raising disciples and building a strong foundation of faith.", "/djaphar.jpeg"],
      ["Seraphin", "Vice-President ", "Passionate about serving people and supporting spiritual growth.", "/sera.jpg"],
    ],
  },
  {
    id: "malawi",
    name: "Malawi",
    short: "MALAWI",
    address: "Malawi Branch",
    phone: "+265 889200811", 
    intro:
      "Our Malawi branch exists to see lives transformed by the power of the Gospel. Through worship, prayer, discipleship, and community engagement, we are building a generation rooted in Christ.",
    activities: [
      ["Bible study", "Bible study and Teaching", "Every Sunday· 3:30 PM", "A time of worship, biblical teaching, and fellowship."],
      ["Bible study", "Bible study and Teaching", "Every Friday · 3:30 PM", "A time of worship, biblical teaching, and fellowship."],
      // ["Discipleship", "Bible Study Fellowship", "Every Saturday · 3:00 PM", "Explore Scripture together and deepen your understanding of God’s Word."],
    ],
    leaders: [
      ["Pastor Aron", "Branch Pastor", "Committed to preaching the Gospel and nurturing a community grounded in truth.", "/president_Malawi.jpeg"],
      ["Frere Meschac ", "Vice President", "Passionate about intercession and helping believers develop a prayer life.", "/vice_President_Malawi1.jpeg"],
    ],
  },
];

const week = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const cinzel = "font-[Cinzel,serif] font-semibold";

export default function Locations() {
  const [active, setActive] = useState("uganda");
  const [selected, setSelected] = useState(0);
  const location = locations.find((x) => x.id === active)!;
  const [category, title, schedule, description] = location.activities[selected];

  const chooseBranch = (id: string) => {
    setActive(id);
    setSelected(0);
  };

  return (
    <section id="locations" className="border-t border-[#c7a95b]/35 bg-[#e6eadc] py-24 text-[#18372b] max-md:py-16">
      <div className="mx-auto w-full max-w-[1140px] px-4">
        <h2 className={`${cinzel} text-3xl md:text-[42px]`}>One Ministry. Multiple Nations.</h2>
        <p className="mt-4 max-w-[60ch] leading-relaxed text-[#18372b]/65">
          Wherever you are, there is a place for you in our family. Choose a branch,
          then pick a day to see when we gather.
        </p>

        <div className="mt-10 grid grid-cols-3 border-b border-[#18372b]/15">
          {locations.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={active === l.id}
              onClick={() => chooseBranch(l.id)}
              className={`${cinzel} -mb-px cursor-pointer border-b-2 px-1 py-4 text-sm transition md:text-2xl ${
                active === l.id
                  ? "border-[#c7a95b] text-[#18372b]"
                  : "border-transparent text-[#18372b]/45 hover:text-[#18372b]"
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>

        <div key={active} className="transition duration-500 starting:translate-y-3 starting:opacity-0 motion-reduce:transition-none">
          <div className="py-10">
            <p className="flex items-center gap-2 text-sm text-[#b18a45]">
              <FaLocationDot aria-hidden /> {location.address}
            </p>
            <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-[#18372b]/80">{location.intro}</p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#c7a95b]/65 bg-[#18372b] text-[#edf1e7] shadow-[0_18px_50px_rgba(24,55,43,.18)]">
            <div className="grid grid-cols-7 border-b border-[#c7a95b]/25">
              {week.map((day) => {
                const index = location.activities.findIndex((a) => a[2].includes(day));
                const chosen = index === selected;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={index < 0}
                    aria-pressed={chosen}
                    aria-label={index < 0 ? `${day}: no gathering` : `${day}: ${location.activities[index][1]}`}
                    onClick={() => setSelected(index)}
                    className={`flex flex-col items-center gap-2 py-5 text-xs transition md:text-sm ${
                      chosen
                        ? "bg-[#d6b85a] font-bold text-[#18372b]"
                        : index < 0
                          ? "text-[#edf1e7]/25"
                          : "cursor-pointer text-[#edf1e7] hover:bg-[#c7a95b]/15"
                    }`}
                  >
                    {day.slice(0, 3)}
                    <span className={`size-1.5 rounded-full ${index < 0 ? "bg-transparent" : chosen ? "bg-[#18372b]" : "bg-[#c7a95b]"}`} />
                  </button>
                );
              })}
            </div>
            {location.activities.map((a, i) =>
  week.some((day) => a[2].includes(day)) ? null : (
    <button
      key={a[1]}
      type="button"
      aria-pressed={selected === i}
      onClick={() => setSelected(i)}
      className={`w-full cursor-pointer border-t border-[#d4af37]/25 py-4 text-sm ${
        selected === i ? "bg-[#d4af37] font-bold text-[#111]" : "text-[#d4af37]"
      }`}
    >
      {a[1]}
    </button>
  ),
)}

            <div aria-live="polite" className="min-h-[220px] p-7 md:p-10">
              <p className="text-sm font-semibold tracking-[0.12em] text-[#d6b85a]">{category}</p>
              <h3 className={`${cinzel} mt-2 text-2xl md:text-3xl`}>{title}</h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-[#edf1e7]/85">
                <FaClock aria-hidden className="text-[#d6b85a]" /> {schedule}
              </p>
              <p className="mt-4 max-w-[60ch] leading-relaxed text-[#edf1e7]/65">{description}</p>
            </div>
          </div>

          <h3 className={`${cinzel} mt-16 mb-6 text-2xl`}>Meet Our Leadership</h3>
          <div className="grid gap-5 md:grid-cols-2">
            {location.leaders.map(([name, role, bio, image]) => (
              <article key={name} className="group flex gap-5 rounded-2xl border border-[#18372b]/12 bg-[#f0f1e6]/55 p-5 transition hover:border-[#18372b]/35 hover:bg-[#ccd8c5]/55">
                <img
                  src={image}
                  alt={name}
                  className="size-24 shrink-0 rounded-full border-2 border-[#c7a95b]/60 object-cover transition duration-300 group-hover:border-[#b18a45]"
                />
                <div>
                  <h4 className={`${cinzel} text-lg`}>{name}</h4>
                  <p className="text-sm text-[#b18a45]">{role}</p>
                  <p className="my-2 text-sm leading-relaxed text-[#18372b]/60">{bio}</p>
                  {/* <a href={`mailto:${active}@riseandrevival.org`} className="inline-flex items-center gap-2 text-sm text-[#18372b] hover:text-[#b18a45]">
                    Contact Branch <FaArrowRight aria-hidden />
                  </a> */}
                  <ContactBranch phone={location.phone} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}