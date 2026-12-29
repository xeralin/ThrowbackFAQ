import { Hero } from "@/components/Hero";
import { FAQ_PAGES } from "@/config/faq";
import { site } from "@/config/site";

export function FaqHero({ page }: { page: keyof typeof FAQ_PAGES }) {
  const { title, description, tag, corner } = FAQ_PAGES[page];
  return (
    <>
      <link
        rel="discord:component-embed"
        type="application/json"
        href={`${site.url}/containers/${page}.json`}
      />
      <Hero
        tag={tag}
        corner={corner}
        title={<em>{title}</em>}
        description={description}
      />
    </>
  );
}
