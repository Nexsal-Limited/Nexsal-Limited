import type { Metadata } from "next";
import { CallToAction } from "@/components/call-to-action";
import { Code, Network, Spark } from "@/components/icons";
import { PageFrame } from "@/components/page-frame";
import { SectionHeading } from "@/components/section-heading";
import { componentStyles as c } from "@/utilities/styles/components.style";
import { pageStyles as s } from "@/utilities/styles/pages.style";

export const metadata: Metadata = {
  title: "About us",
  description: "NexSal Limited builds digital products for business operations and academic research.",
};

const values = [
  [Spark, "Clarity wins", "We reduce noise, expose the important decisions, and make complexity understandable."],
  [Network, "Systems thinking", "We design for the whole workflow, not an isolated screen or a temporary patch."],
  [Code, "Useful craft", "Quality matters when it makes a product more dependable, accessible, and useful."],
] as const;

export default function AboutPage() {
  return (
    <PageFrame>
      <section className={s.classes.pageHero} aria-labelledby="about-title">
        <div className={c.classes.container}>
          <p className={c.classes.eyebrow}>About NexSal</p>
          <h1 id="about-title" className={s.classes.pageHeroTitle}>Technology should make progress feel obvious.</h1>
          <p className={s.classes.pageHeroCopy}>NexSal Limited develops digital products that address practical needs in business operations and academic work.</p>
        </div>
      </section>
      <section className={c.classes.section} aria-labelledby="story-title">
        <div className={[c.classes.container, s.classes.storyGrid].join(" ")}>
          <div id="story-title"><SectionHeading eyebrow="What we build" title="Two products. Two practical problems." /></div>
          <div className={s.classes.storyCopy}>
            <p><strong>MerchantCore</strong> brings business workflows such as point of sale, inventory, customer records, and credit tracking into a shared workspace.</p>
            <p><strong>ThesisFlow</strong> gives students and researchers a focused place to plan, research, write, review, and prepare their academic work.</p>
            <p>Both products reflect our focus on software that helps people organise complex work and make steady progress.</p>
          </div>
        </div>
      </section>
      <section id="values" className={c.classes.section} aria-labelledby="values-title">
        <div className={c.classes.container}>
          <div className={c.classes.headingRow}><div id="values-title"><SectionHeading eyebrow="What guides us" title="Principles over theatre." copy="A small set of beliefs keeps our product decisions consistent." /></div></div>
          <div className={s.classes.valuesGrid}>
            {values.map(([Icon, title, copy]) => <article className={[c.classes.card, s.classes.valueCard].join(" ")} key={title}><span className={c.classes.iconBox}><Icon className={c.classes.icon} /></span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>
      <CallToAction />
    </PageFrame>
  );
}
