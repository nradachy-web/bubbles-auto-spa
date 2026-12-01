import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND, GIFT_CARDS, SEO } from "@/lib/constants";
import { pageMeta } from "@/lib/seo";
import FoamEdge from "@/components/fx/FoamEdge";

export const metadata: Metadata = pageMeta({
  title: SEO["gift-cards"].title,
  description: SEO["gift-cards"].description,
  path: "/gift-cards",
});

/**
 * Gift cards. Black intro with the main action, then the ways to get one as hairline rows.
 * The owner sells them through Square. The online row and button appear only once
 * GIFT_CARDS.orderUrl holds his Square eGift Card order page.
 */
export default function GiftCardsPage() {
  const { orderUrl, ways, using } = GIFT_CARDS;
  const online = orderUrl.length > 0;

  return (
    <>
      {/* intro. Nav is fixed and transparent at the top, so the first section clears it. */}
      <section className="on-black section pt-[calc(var(--nav-h)+40px)]!" aria-labelledby="gift-title">
        <div className="container">
          <SectionHeading as="h1" title={<span id="gift-title">{GIFT_CARDS.heading}</span>} lede={GIFT_CARDS.lede} />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {online ? (
              <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-lg">
                Buy a gift card online
              </a>
            ) : (
              <a href={`tel:${BRAND.phoneTel}`} className="btn btn-solid btn-lg">
                Call<span className="t-num">{BRAND.phoneDisplay}</span>
              </a>
            )}
            <a href={`sms:${BRAND.phoneTel}`} className="btn btn-outline btn-lg">
              Text us
            </a>
          </div>
        </div>
      </section>

      <FoamEdge />

      <section className="on-white section" aria-labelledby="ways-title">
        <div className="container grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading title={<span id="ways-title">How to get one</span>} />
          </div>
          <ul className="ledger lg:col-span-7 lg:col-start-6">
            {online && (
              <li className="py-6 lg:py-7">
                <h3 className="t-h3">{ways.online.title}</h3>
                <p className="t-body muted mt-2 measure">{ways.online.body}</p>
                <a href={orderUrl} target="_blank" rel="noopener noreferrer" className="btn btn-text mt-3">
                  Buy a gift card online
                </a>
              </li>
            )}
            <li className="py-6 lg:py-7">
              <h3 className="t-h3">{ways.shop.title}</h3>
              <p className="t-body muted mt-2 measure">{ways.shop.body}</p>
              <a href={BRAND.address.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-text mt-3">
                Get directions to {BRAND.address.street}
              </a>
            </li>
            <li className="py-6 lg:py-7">
              <h3 className="t-h3">{ways.phone.title}</h3>
              <p className="t-body muted mt-2 measure">{ways.phone.body}</p>
              <a href={`tel:${BRAND.phoneTel}`} className="btn btn-text mt-3">
                <span className="t-num">{BRAND.phoneDisplay}</span>
              </a>
            </li>
            <li className="py-6 lg:py-7">
              <h3 className="t-h3">{using.title}</h3>
              <p className="t-body muted mt-2 measure">{using.body}</p>
            </li>
          </ul>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
