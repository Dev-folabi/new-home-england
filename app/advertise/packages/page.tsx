import { PackageCards } from "@/components/packages/PackageCards";
import { AdSpecsTable } from "@/components/packages/AdSpecsTable";
import { MediaKitForm } from "@/components/packages/MediaKitForm";

export default function PackagesPage() {
  return (
    <>
      <main className="bg-cream">
        {/* Header */}
        <section className="py-16 px-12 text-center">
          <span className="text-gold text-[11px] uppercase tracking-[0.12em] font-medium">
            Advertising Packages
          </span>
          <h1
            className="mt-3 text-forest text-4xl lg:text-[52px]"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            Find the right package for your brand.
          </h1>
          <p className="mt-4 text-text-secondary text-base max-w-[560px] mx-auto">
            All packages include premium placement in our print edition, digital
            magazine, and website. Custom packages available.
          </p>
        </section>

        {/* Package Cards */}
        <section className="px-12 pb-16">
          <div className="max-w-[1200px] mx-auto">
            <PackageCards />
          </div>
        </section>

        {/* Ad Specifications */}
        <section className="px-12 pb-16">
          <div className="max-w-[1200px] mx-auto">
            <AdSpecsTable />
          </div>
        </section>

        {/* Media Kit Download */}
        <MediaKitForm />
      </main>
    </>
  );
}
