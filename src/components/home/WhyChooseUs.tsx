import { BRAND } from "@/data/brand";
import { Gem, Headphones, Package, Scissors } from "lucide-react";

const ITEMS = [
  {
    icon: Gem,
    title: "Premium leather",
    body: "Selected hides and hardware — built to age beautifully with everyday use.",
  },
  {
    icon: Scissors,
    title: "True craftsmanship",
    body: `Hand-finished in Gujranwala since ${BRAND.foundedYear} under ${BRAND.founder}.`,
  },
  {
    icon: Package,
    title: "POSTEX delivery",
    body: "Nationwide shipping via POSTEX — dispatch within 2 days after payment confirmation.",
  },
  {
    icon: Headphones,
    title: "24/7 support",
    body: `Questions or sizing help? Call ${BRAND.contact.phone} any time.`,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-14 text-center">
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-caramel">The Leather Point</p>
          <h2 className="mt-3 font-display text-4xl text-chocolate md:text-5xl">Why choose us</h2>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="border border-chocolate/10 bg-ivory-deep/50 p-8 text-center editorial-shadow"
            >
              <Icon className="mx-auto size-8 text-caramel" strokeWidth={1.25} />
              <h3 className="mt-5 font-display text-xl text-chocolate">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}