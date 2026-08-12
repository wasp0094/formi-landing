import Image from "next/image";
import {
  Barbell,
  Bell,
  ChatCircleDots,
  FileText,
  Lock,
  Receipt,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "../ui/Reveal";

const cells = [
  {
    icon: Barbell,
    title: "Programme builder",
    body: "Pull exercises from your library into a session. Sets, reps, hold and rest stay editable inline, with a note per exercise in your own words.",
    span: "lg:col-span-7",
  },
  {
    icon: Lock,
    title: "Payment activation",
    body: "The programme link stays inert until payment clears. Delivery and payment become one action instead of two separate hopes.",
    span: "lg:col-span-5",
  },
  {
    icon: FileText,
    title: "Daily reports",
    body: "Every completed session is summarised in plain language and filed against the patient before you next open the dashboard.",
    span: "lg:col-span-5",
  },
  {
    icon: Bell,
    title: "Alerts that earn the interruption",
    body: "A pain spike, form breaking down across two sessions, three missed days in a row. You hear about it when it happens, not at the next appointment.",
    span: "lg:col-span-7",
  },
  {
    icon: ChatCircleDots,
    title: "Messaging on the record",
    body: "One thread per patient, attached to their clinical history rather than scattered across your personal number.",
    span: "lg:col-span-6",
  },
  {
    icon: Receipt,
    title: "Billing and instalments",
    body: "Split a fee across trigger points, send payment requests automatically, and generate GST compliant receipts without touching a spreadsheet.",
    span: "lg:col-span-6",
  },
];

/**
 * Asymmetric grid, deliberately not a row of identical cards. Cell widths vary
 * with how much each capability actually needs to say, and a photograph and a
 * tinted panel break up what would otherwise be an unbroken wall of type.
 */
export function Capabilities() {
  return (
    <section className="gutter py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="text-section max-w-[16ch] font-bold">
            Everything WhatsApp was never going to do.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-3 lg:mt-20 lg:grid-cols-12">
          {cells.slice(0, 4).map((cell, i) => {
            const Icon = cell.icon;
            return (
              <Reveal key={cell.title} index={i} className={cell.span}>
                <article className="h-full rounded-media border border-line bg-surface p-7 lg:p-9">
                  <Icon
                    size={26}
                    weight="light"
                    className="text-accent"
                    aria-hidden
                  />
                  <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em]">
                    {cell.title}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-[0.9375rem] leading-relaxed text-ink-soft">
                    {cell.body}
                  </p>
                </article>
              </Reveal>
            );
          })}

          {/* Photograph cell, sized to sit alongside the last two capabilities */}
          <Reveal index={4} className="lg:col-span-4">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-media">
              <Image
                src="/images/hands-on-care.jpg"
                alt="A therapist's hands working along a patient's lower back during treatment"
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {cells.slice(4).map((cell, i) => {
            const Icon = cell.icon;
            return (
              <Reveal key={cell.title} index={i + 5} className="lg:col-span-4">
                <article
                  className={`h-full rounded-media p-7 lg:p-9 ${
                    i === 0
                      ? "bg-accent-tint"
                      : "border border-line bg-surface"
                  }`}
                >
                  <Icon
                    size={26}
                    weight="light"
                    className="text-accent"
                    aria-hidden
                  />
                  <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.02em]">
                    {cell.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {cell.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
