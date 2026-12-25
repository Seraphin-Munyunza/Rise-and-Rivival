import type { ReactNode } from "react";

// Put your photos in public/about/ with these names
type CardProps = {
  id?: string;
  title: string;
  image: string;
  className?: string;
  photoClass?: string;
  children: ReactNode;
};

function Card({ id, title, image, className = "", photoClass = "h-52", children }: CardProps) {
  return (
    <article
      id={id}
      className={`group flex flex-col overflow-hidden rounded-3xl bg-[#f7f1e5] shadow-[0_8px_30px_#0000000f] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_#00000024] ${className}`}
    >
      {/* The green shows until a photo is added */}
      <div className={`shrink-0 overflow-hidden bg-[#0b3d2e] ${photoClass}`}>
        <div
          role="img"
          aria-label={title}
          className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
      </div>
      <div className="p-7">
        <h2 className="mb-4 font-[Cinzel,serif] text-2xl font-semibold text-[#0b3d2e]">{title}</h2>
        {children}
      </div>
    </article>
  );
}

const mission = [
  "Teach the Word of God faithfully.",
  "Build a lifestyle of prayer and worship.",
  "Disciple believers for spiritual maturity.",
  "Reach communities with the Gospel.",
  "Raise servant leaders for the Kingdom of God.",
];

const values = [
  "Christ-Centered",
  "Biblical Truth",
  "Prayer",
  "Holiness",
  "Love",
  "Excellence",
  "Community",
  "Discipleship",
];

export default function MissionVision() {
  return (
    <section id="story" className="bg-[#e8dcc4] px-4 py-20 text-[#2b2925] max-md:py-14">
      <div className="mx-auto grid max-w-[1140px] gap-6 lg:grid-cols-3">
        <Card
          title="Our Story"
          image="/about/story.jpg"
          className="lg:col-span-3 lg:flex-row"
          photoClass="h-60 lg:h-auto lg:min-h-80 lg:w-1/2"
        >
          <p className="leading-relaxed">
            RISE IN REVIVAL is a Christian organization committed to raising a generation that
            passionately seeks God through prayer, Bible study, worship, discipleship, and
            evangelism. Founded in August 2023, our mission is to ignite spiritual revival and equip
            believers to become faithful disciples of Jesus Christ.
          </p>
        </Card>

        <Card title="Vision" image="/about/vision.jpg">
          <p className="leading-relaxed">
            To see lives transformed through the power of Jesus Christ and to raise a generation
            living fully for God’s glory.
          </p>
        </Card>

        <Card id="mission" title="Mission" image="/about/mission.jpg">
          <ul className="space-y-3">
            {mission.map((item) => (
              <li key={item} className="border-l-2 border-[#0b3d2e] pl-3 leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Core Values" image="/about/values.jpg">
          <ul className="flex flex-wrap gap-2">
            {values.map((value) => (
              <li
                key={value}
                className="rounded-full border border-[#0b3d2e]/30 px-4 py-2 text-sm transition hover:bg-[#0b3d2e] hover:text-white"
              >
                {value}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  );
}