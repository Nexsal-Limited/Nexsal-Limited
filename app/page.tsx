import { ArrowUpRight } from "@/components/icons";
import { Button } from "@/components/button";
import { CallToAction } from "@/components/call-to-action";
import { DashboardVisual } from "@/components/dashboard-visual";
import { InteractiveHero } from "@/components/interactive-hero";
import { PageFrame } from "@/components/page-frame";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { processSteps, products } from "@/utilities/content";
import { componentStyles as c } from "@/utilities/styles/components.style";
import { pageStyles as s } from "@/utilities/styles/pages.style";

export default function HomePage() {
  return (
    <PageFrame>
      <InteractiveHero>
        <div className={[c.classes.container, s.classes.heroGrid].join(" ")}>
          <div>
            <p className={c.classes.eyebrow}>Technology built around real work</p>
            <h1 id="home-title" className={s.classes.heroTitle}>Practical tools. <span className={s.classes.heroAccent}>Meaningful progress.</span></h1>
            <p className={s.classes.heroCopy}>NexSal builds digital products that help people manage business operations and move academic research forward.</p>
            <div className={s.classes.heroActions}>
              <Button href="/products" variant="accent">Explore our products <ArrowUpRight className={c.classes.icon} /></Button>
              <Button href="/contact" variant="ghost">Contact NexSal</Button>
            </div>
            <div className={s.classes.trustedRow}>
              <span>Built by NexSal Limited.</span>
            </div>
          </div>
          <DashboardVisual />
        </div>
      </InteractiveHero>

      <section className={s.classes.proofStrip} aria-label="NexSal products">
        <div className={[c.classes.container, s.classes.proofGrid].join(" ")}>
          <p className={s.classes.proofLabel}>Products from NexSal</p>
          <span className={s.classes.wordmark}>MerchantCore</span>
          <span className={s.classes.wordmark}>ThesisFlow</span>
        </div>
      </section>

      <section className={c.classes.section} aria-labelledby="products-title">
        <div className={c.classes.container}>
          <div className={c.classes.headingRow}>
            <div id="products-title"><SectionHeading eyebrow="Our products" title="Software for work that matters." copy="Explore the tools NexSal is building for business operations and academic research." /></div>
            <Button href="/products" variant="ghost" size="small">View products <ArrowUpRight className={c.classes.icon} /></Button>
          </div>
          <div className={s.classes.productGrid}>{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
        </div>
      </section>

      <section className={s.classes.darkSection} aria-labelledby="process-title">
        <div className={[c.classes.container, s.classes.processGrid].join(" ")}>
          <div className={s.classes.processIntro} id="process-title"><SectionHeading eyebrow="How we work" title="Start with the problem." copy="We focus on the people using a product and the work they need it to do." /></div>
          <ol className={s.classes.processList}>
            {processSteps.map(([number, title, copy]) => <li className={s.classes.processItem} key={number}><span className={s.classes.processNumber}>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}
          </ol>
        </div>
      </section>
      <CallToAction />
    </PageFrame>
  );
}
