import type { Metadata } from "next";
import { CallToAction } from "@/components/call-to-action";
import { PageFrame } from "@/components/page-frame";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/utilities/content";
import { componentStyles as c } from "@/utilities/styles/components.style";
import { pageStyles as s } from "@/utilities/styles/pages.style";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore MerchantCore for business operations and ThesisFlow for academic research and thesis writing.",
};

export default function ProductsPage() {
  return (
    <PageFrame>
      <section className={s.classes.pageHero} aria-labelledby="products-page-title">
        <div className={c.classes.container}>
          <p className={c.classes.eyebrow}>Products by NexSal</p>
          <h1 id="products-page-title" className={s.classes.pageHeroTitle}>Tools designed for real work.</h1>
          <p className={s.classes.pageHeroCopy}>From running day-to-day business operations to completing a major academic project, our products are built around practical workflows.</p>
        </div>
      </section>
      <section className={c.classes.sectionCompact} aria-label="NexSal products">
        <div className={c.classes.container}>
          <div className={s.classes.productGrid}>{products.map((product) => <ProductCard key={product.slug} product={product} detailed />)}</div>
        </div>
      </section>
      <section className={c.classes.section} aria-labelledby="products-note-title">
        <div className={c.classes.container}>
          <div className={c.classes.headingRow}>
            <div id="products-note-title"><SectionHeading eyebrow="Built with purpose" title="Different needs. One product mindset." copy="Each application focuses on a specific audience and workflow. Explore its repository for more technical detail, or contact NexSal with questions about access and support." /></div>
          </div>
        </div>
      </section>
      <CallToAction />
    </PageFrame>
  );
}
