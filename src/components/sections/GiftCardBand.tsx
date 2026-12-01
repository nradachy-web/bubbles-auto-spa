import Link from "next/link";
import { GIFT_CARDS } from "@/lib/constants";

/** Home: one concrete daylight band pointing at /gift-cards, between the questions and the final call. */
export default function GiftCardBand() {
  const { band } = GIFT_CARDS;
  return (
    <section className="on-concrete section" aria-labelledby="gift-band-title">
      <div className="container grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <h2 id="gift-band-title" className="t-display t-h2">
            {band.heading}
          </h2>
          <p className="t-body muted mt-4 measure">{band.body}</p>
        </div>
        <div className="lg:col-span-5 lg:flex lg:justify-end">
          <Link href="/gift-cards" className="btn btn-solid btn-lg">
            {band.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
