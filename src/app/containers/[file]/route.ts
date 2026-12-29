import { FAQ_PAGES } from "@/config/faq";
import { site } from "@/config/site";

const pages = {
  index: { title: site.name, description: site.description },
  ...FAQ_PAGES,
};

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ file: `${page}.json` }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const page = file.replace(/\.json$/, "") as keyof typeof pages;
  const { title, description } = pages[page];
  const home = page === "index";
  const heading = home ? title : `${site.name} | ${title}`;
  const url = home ? `${site.url}/` : `${site.url}/${page}/`;
  return Response.json({
    component: {
      type: 17,
      components: [
        { type: 10, content: `### [${heading}](${url})\n\n${description}` },
      ],
    },
  });
}
