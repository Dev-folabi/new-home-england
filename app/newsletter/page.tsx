import Link from "next/link";
import { NewsletterMockup } from "@/components/newsletter/NewsletterMockup";
import { NewsletterPackages } from "@/components/newsletter/NewsletterPackages";

export default function NewsletterPage() {
  return (
    <>
      <main>
        {/* Hero Header */}
        <section className="bg-forest py-16 px-12 text-center">
          <span className="text-gold text-[11px] uppercase tracking-[0.15em] font-medium">
            New — Newsletter Advertising
          </span>
          <h1
            className="mt-4 text-white text-4xl lg:text-[52px] font-light"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            Reach Our Readers Between Issues
          </h1>
          <p className="mt-4 text-white/65 text-base max-w-[560px] mx-auto">
            The NEHomeMag Weekly Digest reaches 8,200+ engaged subscribers with
            curated home inspiration, design trends, and exclusive features —
            delivered every Thursday morning.
          </p>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-12 lg:gap-16">
            <div className="text-center">
              <p
                className="text-white text-3xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                8,200+
              </p>
              <p className="text-white/50 text-xs uppercase tracking-[0.08em] mt-1">
                Subscribers
              </p>
            </div>
            <div className="text-center">
              <p
                className="text-white text-3xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                54%
              </p>
              <p className="text-white/50 text-xs uppercase tracking-[0.08em] mt-1">
                Avg Open Rate
              </p>
              <p className="text-gold/70 text-[10px] mt-0.5">
                (vs 21% industry avg)
              </p>
            </div>
            <div className="text-center">
              <p
                className="text-white text-3xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                62% / 38%
              </p>
              <p className="text-white/50 text-xs uppercase tracking-[0.08em] mt-1">
                Female / Male
              </p>
            </div>
            <div className="text-center">
              <p
                className="text-white text-3xl"
                style={{ fontFamily: "Cormorant Garamond, serif" }}
              >
                $285K
              </p>
              <p className="text-white/50 text-xs uppercase tracking-[0.08em] mt-1">
                Avg HHI
              </p>
            </div>
          </div>
        </section>

        {/* Newsletter Preview */}
        <section className="bg-cream py-16 px-12">
          <div className="max-w-[1000px] mx-auto">
            <h2
              className="text-forest text-4xl text-center mb-12"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              What your sponsorship looks like
            </h2>
            <NewsletterMockup />
          </div>
        </section>

        {/* Newsletter Packages */}
        <section className="bg-white py-16 px-12">
          <div className="max-w-[1000px] mx-auto">
            <h2
              className="text-forest text-4xl text-center mb-12"
              style={{ fontFamily: "Cormorant Garamond, serif" }}
            >
              Newsletter Sponsorship Options
            </h2>
            <NewsletterPackages />

            <div className="mt-12 text-center">
              <Link
                href="/advertise/apply"
                className="btn-gold inline-flex items-center gap-2"
              >
                Add Newsletter to Your Campaign →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
