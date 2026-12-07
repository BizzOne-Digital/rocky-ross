import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/icons/Arrow";
import { DiamondStar } from "@/components/icons/UiIcons";
import type { BusinessTileCopy } from "@/lib/business-tile-copy";
import {
  BUSINESS_TILE_COPY,
  BUSINESS_TILE_PRIMARY_NAME,
  HOMEPAGE_TILE_ORDER,
} from "@/lib/business-tile-copy";
import type { BusinessSlug } from "@/lib/business-slugs";
import { mapsDirectionsUrl, phoneHref, smsHref } from "@/lib/format";
import { HUB_CAMPUS_SERVICE_LINE } from "@/lib/hub-home-copy";
import {
  HOMEPAGE_MOCKUP,
  getMockupLogoImage,
  getMockupTileImage,
} from "@/lib/homepage-mockup-assets";
import { OWNER_CONTACTS } from "@/lib/owner-contacts";
import {
  HOMEPAGE_BUSINESS_HOURS,
  HOMEPAGE_CAMPUS_FACEBOOK,
  HOMEPAGE_HERO_INTRO,
  HOMEPAGE_SERVICE_CARDS_INTRO,
  HOMEPAGE_VIP_SMS_BODY,
  HOMEPAGE_VIP_SMS_EXAMPLE,
} from "@/lib/homepage-mockup-content";
import { SITE_CONTAINER, SITE_PAGE_SHELL } from "@/lib/site-layout";
import { HomepageReviewsPicker } from "@/components/home/HomepageReviewsPicker";

const TILE_CATEGORY_ACCENT: Record<BusinessSlug, string> = {
  "ross-squad-djs-event-rentals": "text-hub-teal",
  "old-north-end-tattoos": "text-hub-teal",
  "el-gringos-tacos": "text-[#ff6b57]",
  "tequila-chilladas-bar": "text-[#ff6b57]",
  "trims-barbershop": "text-hub-teal",
};

function formatCategoryLine(slug: BusinessSlug, copy: BusinessTileCopy) {
  if (slug === "ross-squad-djs-event-rentals") return copy.headline;
  return `— ${copy.headline} —`;
}

const MOBILE_TILE_SUBTITLE: Record<BusinessSlug, string> = {
  "ross-squad-djs-event-rentals": "Ross Squad DJs & Rentals",
  "old-north-end-tattoos": "Tattoos",
  "el-gringos-tacos": "Tacos",
  "tequila-chilladas-bar": "Bar / Beer Garden Cigar Lounge",
  "trims-barbershop": "Barbershop",
};

const HERO_SERVICE_COLOR: Record<(typeof HUB_CAMPUS_SERVICE_LINE)[number], string> = {
  TRIMS: "text-[#2fd4ff]",
  TATTOOS: "text-ivory",
  TACOS: "text-[#ff6b57]",
  TEQUILA: "text-[#f4cf5c]",
  TUNES: "text-[#3d8bff]",
};

function MockupGoldButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex max-w-full items-center justify-center gap-2 whitespace-normal border border-gold bg-black/55 px-4 py-3 text-center font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition hover:bg-brass/20 sm:px-6 sm:text-[13px] sm:tracking-[0.2em] ${className}`}
    >
      {children}
    </Link>
  );
}

function OrnateDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-gold/70 sm:w-28" />
      <DiamondStar className="h-3 w-3 text-gold" />
      <span className="h-px w-14 bg-gold/70 sm:w-28" />
    </div>
  );
}

function SmallLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-hub-teal sm:text-sm sm:tracking-[0.4em]">
      {children}
    </p>
  );
}

/** SS2 teal smoke — shared behind cards → footer */
function HomepageLowerSmokeBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Image
        src={HOMEPAGE_MOCKUP.lowerSmokeBg}
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40" />
    </div>
  );
}

/** Full supplied artwork, no crop. */
function MockupArtworkBand({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  return (
    <section className={`relative z-10 w-full bg-black ${className}`}>
      <div className={`${SITE_CONTAINER} py-5 md:py-7`}>
        <div className="relative mx-auto w-full max-w-5xl overflow-hidden border border-gold/60 bg-black/80">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="h-auto w-full object-contain object-center"
            sizes="(max-width: 1280px) 100vw, 1024px"
            priority={priority}
          />
        </div>
      </div>
    </section>
  );
}

function VisitSectionSmokeBg() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Image
        src={HOMEPAGE_MOCKUP.lowerSmokeBg}
        alt=""
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_45%,rgba(0,0,0,0.35),rgba(0,0,0,0.72))]" />
    </div>
  );
}

export function HomepageMockupView({ brandName }: { brandName: string }) {
  const vipSms = `${smsHref(OWNER_CONTACTS.vipSms.phone)}&body=${encodeURIComponent(HOMEPAGE_VIP_SMS_BODY)}`;
  const merchSms = smsHref(OWNER_CONTACTS.ownerPhone);

  return (
    <div className={`${SITE_PAGE_SHELL} ornate-frame bg-[#030304] text-ivory`}>
      {/* —— Hero —— */}
      <section className="relative w-full overflow-hidden bg-black">
        <Image
          src={HOMEPAGE_MOCKUP.findFunBg}
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/70"
          aria-hidden="true"
        />

        <div className={`relative z-[1] ${SITE_CONTAINER} pb-6 sm:pb-8`}>
          {/* Top links */}
          <nav
            className="flex items-center justify-center gap-4 pt-4 font-serif text-sm text-ivory sm:text-base"
            aria-label="Primary"
          >
            <Link href="/#hours" className="transition hover:text-hub-teal">
              Hours &amp; Location
            </Link>
            <span className="text-gold" aria-hidden="true">|</span>
            <Link href="/#contact" className="transition hover:text-hub-teal">
              Contact
            </Link>
          </nav>

          {/* Corner artwork · faint RR · signed note */}
          <div className="relative mx-auto mt-1 flex h-[38vw] max-w-6xl items-start justify-between sm:h-44 md:h-56 lg:h-60">
            <div className="relative h-full w-[41%] max-w-[26rem] [mask-image:radial-gradient(ellipse_64%_66%_at_40%_44%,black_52%,transparent_96%)]">
              <Image
                src={HOMEPAGE_MOCKUP.heroCorner}
                alt=""
                fill
                className="object-contain object-left-top"
                priority
                sizes="(max-width: 768px) 38vw, 420px"
              />
            </div>
            <div
              className="pointer-events-none absolute left-1/2 top-2 h-[78%] w-[38%] max-w-[17rem] -translate-x-1/2 mix-blend-lighten [mask-image:radial-gradient(ellipse_70%_75%_at_50%_50%,black_55%,transparent_100%)]"
              aria-hidden="true"
            >
              <Image src={HOMEPAGE_MOCKUP.heroRrLogo} alt="" fill className="object-contain" sizes="288px" />
            </div>
            <div className="relative mt-2 h-[92%] w-[36%] max-w-[18rem] rotate-[3deg] [mask-image:radial-gradient(ellipse_60%_64%_at_50%_52%,black_50%,transparent_96%)]">
              <Image
                src={HOMEPAGE_MOCKUP.heroNote}
                alt="Signed note from Rocky Ross: Honest work. Genuine care. Thank you for letting us earn your trust."
                fill
                className="object-contain object-right-top"
                sizes="(max-width: 768px) 34vw, 288px"
              />
            </div>
          </div>

          {/* Centered branding */}
          <div className="mx-auto min-w-0 max-w-5xl text-center">
            <h1 className="font-display gold-gradient whitespace-nowrap text-[8.2vw] font-bold leading-[1.02] sm:text-[clamp(2.1rem,7.4vw,5.2rem)]">
              {brandName}
            </h1>
            <p className="mt-2 font-serif text-[3.6vw] font-semibold uppercase tracking-[0.3em] sm:text-[clamp(0.9rem,2.6vw,1.9rem)] text-ivory sm:tracking-[0.42em]">
              A.K.A. The Double R Group
            </p>
            <OrnateDivider className="mt-3" />
            <p className="font-display mt-3 whitespace-nowrap text-[9.6vw] font-extrabold sm:text-[clamp(2.2rem,8.4vw,6rem)] uppercase leading-[0.98]">
              <span className="gold-gradient">Inked</span>{" "}
              <span className="text-hub-teal drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]">&amp;</span>{" "}
              <span className="gold-gradient">Infused</span>
            </p>
            <p className="mt-2 font-display text-[6vw] font-bold uppercase tracking-[0.34em] sm:mt-3 sm:text-[clamp(1.2rem,3.6vw,2.4rem)] text-ivory sm:tracking-[0.5em]">
              Fun Hub
            </p>
            <OrnateDivider className="mt-3" />
            <p className="mt-3 flex flex-nowrap items-center justify-center gap-x-[1.4vw] font-sans text-[3.7vw] sm:mt-4 sm:flex-wrap sm:gap-x-3 sm:gap-y-1 sm:text-[clamp(1.05rem,3.4vw,2.2rem)] font-extrabold uppercase tracking-[0.04em]">
              {HUB_CAMPUS_SERVICE_LINE.map((word, i) => (
                <span key={word} className="inline-flex items-center gap-[1.4vw] sm:gap-3">
                  {i > 0 && <span className="text-gold">•</span>}
                  <span className={HERO_SERVICE_COLOR[word]}>{word}</span>
                </span>
              ))}
            </p>
            <p className="mt-1 font-serif text-[3.8vw] font-semibold uppercase tracking-[0.3em] sm:mt-2 sm:text-[clamp(1rem,2.6vw,1.6rem)] text-ivory sm:tracking-[0.4em]">
              All Under One Roof.
            </p>
            <p className="mx-auto mt-3 max-w-3xl font-serif text-[4.1vw] sm:mt-4 sm:text-[clamp(1.05rem,2.3vw,1.6rem)] font-medium leading-snug text-[#f3dc9e]">
              {HOMEPAGE_HERO_INTRO}
            </p>
            <OrnateDivider className="mt-4" />
          </div>
        </div>
      </section>

      {/* —— Service cards → footer (shared smoke behind) —— */}
      <div className={`relative isolate ${SITE_PAGE_SHELL}`}>
        <HomepageLowerSmokeBackdrop />

        <section id="businesses" className="relative z-10 border-y border-gold/40 pb-8 pt-5 md:pb-10">
          <div className="pointer-events-none absolute inset-0 z-0 bg-black/35" aria-hidden="true" />
          <div className={`relative z-[1] ${SITE_CONTAINER}`}>
            <p className="mx-auto flex max-w-3xl items-center justify-center gap-3 text-center font-serif text-lg font-medium text-ivory sm:text-xl md:text-2xl">
              <span className="text-xl text-hub-teal" aria-hidden="true">↓</span>
              {HOMEPAGE_SERVICE_CARDS_INTRO}
              <span className="text-xl text-hub-teal" aria-hidden="true">↓</span>
            </p>

            <ul className="mt-5 grid w-full min-w-0 list-none grid-cols-5 items-stretch gap-[1.2vw] sm:gap-2 lg:gap-3">
              {HOMEPAGE_TILE_ORDER.map((slug) => {
                const copy = BUSINESS_TILE_COPY[slug];
                const name = BUSINESS_TILE_PRIMARY_NAME[slug];
                const tileSrc = getMockupTileImage(slug);
                const logoSrc = getMockupLogoImage(slug);
                return (
                  <li key={slug} className="flex min-h-0">
                    <article className="flex h-full w-full flex-col border border-gold/70 bg-black/60 shadow-[inset_0_0_0_1px_rgba(46,196,188,0.12)]">
                      <div className="relative aspect-[5/7] w-full shrink-0 overflow-hidden sm:aspect-auto sm:h-[12rem] lg:h-[10.5rem] xl:h-[11.5rem]">
                        <Image
                          src={tileSrc}
                          alt={name}
                          fill
                          className="object-cover"
                          sizes="(max-width:1024px) 50vw, 20vw"
                        />
                      </div>
                      <div className="flex min-h-0 flex-1 flex-col items-center px-[0.6vw] pb-[1.6vw] pt-[1.6vw] text-center sm:px-3 sm:pb-4 sm:pt-3">
                        <h3 className="min-h-[6.6vw] font-display text-[2.7vw] font-bold uppercase leading-[1.15] tracking-normal text-gold sm:min-h-0 sm:text-xl sm:tracking-wide">
                          {name}
                        </h3>
                        <div className="mt-[0.8vw] flex min-h-[9.5vw] w-full flex-col items-center justify-start gap-1 sm:mt-2 sm:min-h-[6rem] sm:gap-1.5">
                          <p
                            className={`hidden font-sans text-[9px] font-bold uppercase leading-tight tracking-normal sm:block sm:text-sm sm:tracking-[0.12em] ${TILE_CATEGORY_ACCENT[slug]}`}
                          >
                            {formatCategoryLine(slug, copy)}
                          </p>
                          {copy.subheadline ? (
                            <p className="hidden px-1 font-sans text-[9px] font-bold uppercase leading-tight tracking-normal text-hub-teal sm:block sm:text-[13px] sm:leading-snug sm:tracking-[0.08em]">
                              {copy.subheadline}
                            </p>
                          ) : null}
                          <p className={`font-sans text-[2.3vw] font-bold uppercase leading-[1.2] tracking-normal sm:hidden ${TILE_CATEGORY_ACCENT[slug]}`}>
                            {MOBILE_TILE_SUBTITLE[slug]}
                          </p>
                          <p className="hidden max-w-full text-[13px] font-medium uppercase leading-snug tracking-[0.06em] text-ivory/90 sm:block">
                            {copy.bullets.replace(/·/g, " • ")}
                          </p>
                        </div>
                        <div className="relative mx-auto my-[1.4vw] h-[16vw] w-full max-w-[11.5rem] shrink-0 sm:mt-2 sm:h-[5.5rem]">
                          <Image src={logoSrc} alt="" fill className="object-contain object-center" sizes="184px" />
                        </div>
                        <Link
                          href={`/${slug}`}
                          aria-label={`View details: ${name}`}
                          className="mt-auto flex w-full items-center justify-center gap-0.5 border border-gold/80 bg-black/40 py-[1.8vw] font-sans text-[2.4vw] font-semibold uppercase tracking-normal text-ivory transition hover:bg-brass/15 sm:mt-3 sm:gap-1.5 sm:py-3 sm:text-[13px] sm:tracking-[0.14em]"
                        >
                          <span className="sm:hidden">View</span>
                          <span className="hidden sm:inline">View details</span>
                          <ArrowIcon className="h-2.5 w-2.5 shrink-0 sm:h-3.5 sm:w-3.5" />
                        </Link>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* City Sippers artwork (complete, with branding) */}
        <MockupArtworkBand
          src={HOMEPAGE_MOCKUP.gardenPhoto}
          alt="City Sippers Trail Garden — walk-up movie theater, pet and family friendly, along Shooks Run Trail"
          width={1536}
          height={864}
        />
        <section className="relative z-10 border-b border-gold/30 bg-black/60 py-5 text-center">
          <div className={SITE_CONTAINER}>
            <MockupGoldButton href="/tequila-chilladas-bar">
              Explore the garden <span aria-hidden="true">+</span>
            </MockupGoldButton>
          </div>
        </section>

        {/* Merchandise — information and text inquiries only, no checkout */}
        <MockupArtworkBand
          src={HOMEPAGE_MOCKUP.merchPhoto}
          alt="A few favorites. More to come. Inked & Infused shirts and patch hats."
          width={1600}
          height={800}
        />
        <section id="merch" className="relative z-10 border-b border-gold/30 bg-black/70 py-6 text-center">
          <div className={`${SITE_CONTAINER} max-w-3xl`}>
            <p className="font-display gold-gradient text-2xl font-bold sm:text-3xl">A few favorites. More to come.</p>
            <p className="mt-3 font-serif text-xl font-medium text-ivory sm:text-2xl">
              Shirts, tanks, hoodies &amp; patch hats.
            </p>
            <p className="mt-2 font-serif text-lg text-ivory/95 sm:text-xl">
              For all merchandise, sizes &amp; availability.
            </p>
            <p className="mt-1 font-serif text-lg italic text-gold sm:text-xl">Ask about gift certificates, too.</p>
            <MockupGoldButton href={merchSms} className="mt-5">
              Text Rocky: {OWNER_CONTACTS.ownerPhoneDisplay}
            </MockupGoldButton>
          </div>
        </section>

        {/* Welcome banner */}
        <MockupArtworkBand
          src={HOMEPAGE_MOCKUP.welcomeBanner}
          alt="Rocky Ross Productions brings you your local Inked & Infused: trims, tattoos, tacos, tequila, tunes and tobacco"
          width={955}
          height={416}
        />
        <section className="relative z-10 border-b border-gold/25 bg-black/70 py-6 text-center">
          <div className={`${SITE_CONTAINER} max-w-3xl`}>
            <p className="font-display gold-gradient text-2xl font-bold sm:text-3xl md:text-4xl">
              Good people. Great experiences. Everyone welcome.
            </p>
            <p className="mt-3 font-serif text-lg text-ivory sm:text-xl">
              Locally owned and built with heart. We welcome all walks of life.
            </p>
            <OrnateDivider className="mt-4" />
          </div>
        </section>

        {/* —— Plan visit · hours · reviews · VIP · footer —— */}
        <section id="visit" className="relative z-10 overflow-hidden border-t border-gold/20 bg-black">
          <VisitSectionSmokeBg />
          <div className={`relative z-[1] ${SITE_CONTAINER} pb-0 pt-10 md:pt-14`}>
            <header className="min-w-0 text-center">
              <SmallLabel>Plan your visit</SmallLabel>
              <h2 className="font-display gold-gradient mt-3 text-[clamp(1.9rem,5vw,3.2rem)] font-bold leading-tight">
                Come spend a little time with us.
              </h2>
            </header>

            <div className="relative mx-auto mt-6 w-full max-w-5xl overflow-hidden border border-gold/60 bg-black/80">
              <Image
                src={HOMEPAGE_MOCKUP.campusPhoto}
                alt="Inked & Infused storefront: trims, tattoos, tacos and tequila, with the cigar lounge"
                width={1024}
                height={426}
                className="h-auto w-full object-contain"
                sizes="(max-width: 1280px) 100vw, 1024px"
              />
            </div>

            <div className="mt-8 grid min-w-0 gap-5 md:grid-cols-2">
              <div className="min-w-0 border border-gold/70 bg-black/55 p-5 text-center sm:p-7">
                <p className="font-display text-xl font-bold uppercase tracking-wide text-gold sm:text-2xl">
                  Tattoos &amp; Trims
                </p>
                <p className="mt-3 font-serif text-xl text-ivory sm:text-2xl">{OWNER_CONTACTS.tattooEntrance.address}</p>
                <a
                  href={phoneHref(OWNER_CONTACTS.ownerPhone)}
                  className="mt-2 block font-serif text-2xl font-semibold text-gold sm:text-3xl"
                >
                  {OWNER_CONTACTS.ownerPhoneDisplay}
                </a>
                <MockupGoldButton href={mapsDirectionsUrl(OWNER_CONTACTS.tattooEntrance.address)} className="mt-5">
                  Get directions <ArrowIcon className="h-3.5 w-3.5" />
                </MockupGoldButton>
              </div>
              <div className="min-w-0 border border-gold/70 bg-black/55 p-5 text-center sm:p-7">
                <p className="font-display text-xl font-bold uppercase tracking-wide text-gold sm:text-2xl">
                  Tacos · Bar · Beer garden &amp; cigar lounge
                </p>
                <p className="mt-3 font-serif text-xl text-ivory sm:text-2xl">{OWNER_CONTACTS.campus.address}</p>
                <a
                  href={phoneHref(OWNER_CONTACTS.campus.phone)}
                  className="mt-2 block font-serif text-2xl font-semibold text-gold sm:text-3xl"
                >
                  {OWNER_CONTACTS.campus.phoneDisplay}
                </a>
                <MockupGoldButton href={mapsDirectionsUrl(OWNER_CONTACTS.campus.address)} className="mt-5">
                  Get directions <ArrowIcon className="h-3.5 w-3.5" />
                </MockupGoldButton>
              </div>
            </div>

            <div className="mt-7 text-center">
              <p className="font-serif text-xl text-ivory sm:text-2xl">
                DJs &amp; event rentals:{" "}
                <a href={phoneHref(OWNER_CONTACTS.ownerPhone)} className="font-semibold text-gold">
                  {OWNER_CONTACTS.ownerPhoneDisplay}
                </a>
              </p>
              <p className="mt-1 font-serif text-lg text-ivory/95">Each business keeps its own hours.</p>
              <MockupGoldButton href="/#hours" className="mt-4">
                View business hours
              </MockupGoldButton>
            </div>

            <div id="hours" className="mt-9 scroll-mt-6 border border-gold/60 bg-black/55 p-5 sm:p-8">
              <h3 className="text-center font-display text-2xl font-bold text-gold sm:text-3xl">Business hours</h3>
              <p className="mt-2 text-center font-serif text-lg italic text-ivory sm:text-xl">
                Each business keeps its own hours.
              </p>
              <ul className="mt-7 space-y-7">
                {HOMEPAGE_BUSINESS_HOURS.map((block) => (
                  <li key={block.slug} className="border-t border-gold/30 pt-6 first:border-t-0 first:pt-0">
                    <p className="font-sans text-base font-bold uppercase tracking-[0.14em] text-hub-teal">
                      {block.title}
                    </p>
                    <ul className="mt-3 space-y-1.5 font-sans text-base text-ivory sm:text-lg">
                      {block.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    {block.note ? <p className="mt-2 font-sans text-sm text-ivory/80">{block.note}</p> : null}
                    <Link
                      href={`/${block.slug}`}
                      className="mt-3 inline-block font-sans text-[13px] font-semibold uppercase tracking-[0.12em] text-gold hover:text-hub-teal"
                    >
                      Full details →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 border-t border-gold/30 pt-12 text-center">
              <SmallLabel>Your experience matters.</SmallLabel>
              <h3 className="font-display gold-gradient mt-3 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-tight">
                Love what we do?
              </h3>
              <p className="mx-auto mt-3 max-w-xl font-sans text-lg leading-snug text-ivory sm:text-xl">
                Share an honest review of our services. Your feedback helps our local businesses grow.
              </p>
              <HomepageReviewsPicker />
            </div>

            <div id="contact" className="mt-14 scroll-mt-6 border-t border-gold/30 pt-12 text-center">
              <SmallLabel>Stay in the loop.</SmallLabel>
              <h3 className="font-display gold-gradient mt-3 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-tight">
                Join the VIP list.
              </h3>
              <p className="mt-2 font-sans text-lg text-ivory sm:text-xl">
                Occasional offers, event updates, and birthday surprises.
              </p>
              <a
                href={vipSms}
                className="mx-auto mt-7 flex w-full max-w-2xl min-w-0 flex-col border border-gold bg-black/60 px-4 py-6 transition hover:bg-black/80 sm:px-6"
              >
                <span className="font-display text-lg font-bold uppercase tracking-[0.14em] text-gold sm:text-2xl">
                  Text VIP to
                </span>
                <span className="font-display gold-gradient mt-1 break-all text-[clamp(2.2rem,9vw,4.4rem)] font-bold leading-tight">
                  {OWNER_CONTACTS.vipSms.phoneDisplay}
                </span>
              </a>
              <div className="mx-auto mt-5 max-w-xl space-y-2 font-sans text-ivory">
                <p className="text-base sm:text-lg">Include your interest, first name, and birthday month + day.</p>
                <p className="font-serif text-lg font-semibold text-gold sm:text-xl">
                  <span className="text-[#f3dc9e]">Example:</span> {HOMEPAGE_VIP_SMS_EXAMPLE}
                </p>
                <p className="text-sm text-ivory/85">
                  No birth year needed. Msg &amp; data rates may apply. Reply STOP to opt out.
                </p>
              </div>
            </div>

            <footer className="relative mt-14 overflow-hidden border-t border-gold/30 pb-4 pt-10">
              <SmallLabel>Follow the fun</SmallLabel>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <MockupGoldButton href={HOMEPAGE_CAMPUS_FACEBOOK}>Facebook</MockupGoldButton>
                <MockupGoldButton href={OWNER_CONTACTS.campus.instagram}>Instagram</MockupGoldButton>
              </div>
              <p className="mt-4 text-center font-sans text-base text-ivory/90">@inkedandinfusedcos</p>
              <nav className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-serif text-base text-ivory">
                <Link href="/#businesses" className="hover:text-gold">Our Businesses</Link>
                <span className="text-gold">|</span>
                <Link href="/#hours" className="hover:text-gold">Hours &amp; Location</Link>
                <span className="text-gold">|</span>
                <Link href="/#contact" className="hover:text-gold">Contact</Link>
              </nav>
              <a
                href={`mailto:${OWNER_CONTACTS.campus.email}`}
                className="mt-3 block text-center font-sans text-base text-ivory hover:text-gold"
              >
                {OWNER_CONTACTS.campus.email}
              </a>
              <p className="mt-7 text-center font-serif text-3xl italic text-gold sm:pr-[min(18rem,34vw)] sm:text-4xl">
                Thank you for supporting local!
              </p>
              <div className="pointer-events-none absolute bottom-0 right-0 hidden h-64 w-64 sm:block md:h-80 md:w-80 lg:h-96 lg:w-96">
                <Image
                  src={HOMEPAGE_MOCKUP.footerCollage}
                  alt=""
                  fill
                  className="object-contain object-bottom-right"
                  sizes="(max-width: 1024px) 320px, 384px"
                />
              </div>
              <div className="relative mx-auto mt-6 h-56 w-full max-w-sm sm:hidden">
                <Image
                  src={HOMEPAGE_MOCKUP.footerCollage}
                  alt="Inked & Infused collage: tattoo machine, margarita, tacos, vinyl record, headphones, microphone and cigar"
                  fill
                  className="object-contain object-center"
                  sizes="320px"
                />
              </div>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}
