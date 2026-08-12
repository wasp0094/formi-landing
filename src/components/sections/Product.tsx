import Image from "next/image";
import { Reveal } from "../ui/Reveal";

const blocks = [
  {
    kicker: "For you",
    title: "A practice that runs on more than memory",
    body: "Build a programme once, price it, and send it. Every session your patient completes comes back as a written report on your dashboard, so the next review starts from evidence instead of recollection.",
    points: [
      "Programme builder with your own exercise library",
      "Daily written session reports, generated for you",
      "Flags when pain climbs or sessions get missed",
    ],
    image: "/images/assessment.jpg",
    alt: "A physiotherapist assessing a patient's shoulder during a clinic appointment",
  },
  {
    kicker: "For your patient",
    title: "Guidance that does not end at your door",
    body: "Your prescription, delivered at home with the camera watching form in real time. Nothing is invented by the app and nothing is diagnosed by it. It carries out what you prescribed and reports back what happened.",
    points: [
      "Real time form correction during every exercise",
      "Pain and progress captured session by session",
      "A direct line back to you, not a chatbot",
    ],
    image: "/images/home-programme.jpg",
    alt: "A patient performing a seated stretch on a mat in their living room",
  },
];

/**
 * Two sides of the product, told through photography and copy. No interface is
 * shown: the page describes what the software does for each person rather than
 * asking a stranger to parse a screenshot of a dashboard they have never used.
 */
export function Product() {
  return (
    <section id="product" className="gutter bg-surface py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            What Formi is
          </p>
          <h2 className="text-section mt-5 max-w-[18ch] font-bold">
            One platform, holding both ends of the treatment.
          </h2>
        </Reveal>

        <div className="mt-16 flex flex-col gap-20 lg:mt-24 lg:gap-28">
          {blocks.map((block, i) => (
            <div
              key={block.title}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
            >
              <Reveal
                className={i % 2 === 1 ? "lg:order-2" : undefined}
                index={0}
              >
                <div className="relative aspect-[7/5] w-full overflow-hidden rounded-media">
                  <Image
                    src={block.image}
                    alt={block.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Reveal index={1}>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">
                  {block.kicker}
                </p>
                <h3 className="mt-4 font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                  {block.title}
                </h3>
                <p className="measure mt-5 text-ink-soft">{block.body}</p>
                <ul className="mt-7 flex flex-col divide-y divide-line border-t border-line">
                  {block.points.map((point) => (
                    <li key={point} className="py-3.5 text-[0.9375rem]">
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
