import { Note } from "@/components/Note";
import { FaqHero } from "@/components/FaqHero";
import { ExternalLink } from "@/components/ExternalLink";
import { SectionTitle } from "@/components/SectionTitle";
import { Prose } from "@/components/Prose";
import { SupportedSeasons } from "@/components/SupportedSeasons";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";

export const metadata = pageMetadata("liberator");

export default function Liberator() {
  return (
    <>
      <FaqHero page="liberator" />

      <Note>
        The Liberator for{" "}
        <ExternalLink href={site.jvavRepoUrl}>
          JVAV&apos;s Downloader
        </ExternalLink>{" "}
        is still available in{" "}
        <ExternalLink href={site.downloadsChannelUrl}>
          <code>#downloads</code>
        </ExternalLink>
        , but this version is no longer maintained.
      </Note>

      <SectionTitle>How to Use It</SectionTitle>
      <Prose>
        <ol>
          <li>Create a local custom game</li>
          <li>
            Select the game mode in the <strong>Playlist</strong> tab on the
            Liberator page
          </li>
          <li>
            For any PvE mode, make sure all players are on the{" "}
            <strong>blue team</strong>, then start the match
          </li>
        </ol>
      </Prose>

      <SupportedSeasons />
    </>
  );
}
