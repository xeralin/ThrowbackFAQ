import type { Metadata } from "next";
import { Fragment } from "react";
import { Hero } from "@/components/Hero";
import { SectionTitle } from "@/components/SectionTitle";
import { CardGrid, NavCard } from "@/components/NavCard";
import { FAQ_PAGES } from "@/config/faq";
import { site } from "@/config/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const sections = Map.groupBy(Object.entries(FAQ_PAGES), ([, { tag }]) => tag);

export default function Home() {
  return (
    <>
      <link
        rel="discord:component-embed"
        type="application/json"
        href={`${site.url}/containers/index.json`}
      />
      <Hero
        tag="Operation Throwback"
        corner="R6S"
        title={
          <>
            Welcome to the <em>Throwback FAQ</em>
          </>
        }
        description={site.description}
      />

      {[...sections].map(([label, pages]) => (
        <Fragment key={label}>
          <SectionTitle>{label}</SectionTitle>
          <CardGrid>
            {pages.map(([page, card]) => (
              <NavCard key={page} href={`/${page}`} {...card} />
            ))}
          </CardGrid>
        </Fragment>
      ))}
    </>
  );
}
