import { Note } from "@/components/Note";
import { SectionTitle } from "@/components/SectionTitle";
import { Prose } from "@/components/Prose";
import { ContentImage } from "@/components/ContentImage";
import { ExternalLink } from "@/components/ExternalLink";
import { ExclusionSteps } from "@/components/ExclusionSteps";
import { MethodSwitch } from "@/components/MethodSwitch";
import { site } from "@/config/site";
import { OnDownloader, OnLauncher } from "@/components/OnMethod";
import { OnLinux, OnWindows } from "@/components/OnPlatform";

function LauncherSteps() {
  return (
    <>
      <SectionTitle flush>Download</SectionTitle>
      <Prose>
        <OnWindows>
          <p>
            Windows Security may flag the Launcher as a false positive because
            it is not signed by a verified developer.
          </p>
          <Note className="my-3">
            If you have any concerns, the{" "}
            <ExternalLink href={site.launcherRepoUrl}>source code</ExternalLink>{" "}
            is available on GitHub.
          </Note>
          <ol>
            <li>
              Download{" "}
              <a href={site.exeUrl}>
                <code>ThrowbackLauncher.exe</code>
              </a>
              <ul>
                <li>
                  Follow <a href="#browser-block">these steps</a> if your
                  browser blocks the download
                </li>
                <li>
                  If Windows shows <em>Windows protected your PC</em>, click{" "}
                  <strong>More info</strong> and then{" "}
                  <strong>Run anyway</strong>
                </li>
              </ul>
            </li>
            <li>
              Follow the steps in the Launcher to{" "}
              <a href="#antivirus-exclusion">add an antivirus exclusion</a>
            </li>
          </ol>
        </OnWindows>
        <OnLinux>
          <ol>
            <li>
              Download{" "}
              <a href={site.appImageUrl}>
                <code>ThrowbackLauncher.AppImage</code>
              </a>
            </li>
            <li>
              Enable <strong>Allow executing file as program</strong> in the
              file properties to make it executable
            </li>
          </ol>
          <Note variant="error" className="my-3">
            Requires a Wayland session. X11 is not supported.
          </Note>
        </OnLinux>
      </Prose>
    </>
  );
}

function JvavSteps() {
  return (
    <>
      <SectionTitle flush>Preparation</SectionTitle>
      <Prose>
        <p>
          Create a dedicated folder on whichever drive you want to store the
          game. We recommend naming it <strong>R6S</strong>.
        </p>

        <ContentImage
          src="/media/others/game-folder.webp"
          width={1920}
          height={1080}
        />

        <Note variant="error" className="my-3">
          Do not place the R6S folder inside OneDrive or any other cloud storage
          service.
        </Note>
      </Prose>

      <SectionTitle>Antivirus</SectionTitle>
      <Prose>
        <p>
          Before downloading the game, add your R6S folder as an exclusion in
          Windows Security so it does not interfere with game files.
        </p>
        <ExclusionSteps>select your R6S folder</ExclusionSteps>
        <ContentImage
          src="/media/others/antivirus-exclusion.webp"
          width={1920}
          height={1080}
        />
        <p>
          If you use a different antivirus, add the same folder exclusion there.
        </p>
      </Prose>

      <SectionTitle>Download</SectionTitle>
      <Prose>
        <Note className="my-3">Requires .NET 9.0 or newer.</Note>
        <ol>
          <li>
            Download{" "}
            <a href={site.jvavBatUrl}>
              <code>r6downloader.bat</code>
            </a>
            , place it inside your R6S folder and run it
          </li>
          <li>Enter your Steam account name, not your profile name</li>
          <li>
            Select <strong>Game Downloader</strong> from the main menu
          </li>
          <li>
            Select the <strong>year</strong>, then the <strong>season</strong>{" "}
            you want to download
          </li>
          <li>
            Log in to your Steam account and wait for the download to complete
          </li>
          <li>
            Navigate to your R6S folder &gt; <code>Downloads</code> &gt; your
            game folder
          </li>
          <li>
            Run <code>LaunchR6.bat</code> to launch the game
          </li>
        </ol>
      </Prose>
    </>
  );
}

export function GettingStartedSteps() {
  return (
    <>
      <MethodSwitch />
      <OnLauncher>
        <LauncherSteps />
      </OnLauncher>
      <OnDownloader>
        <JvavSteps />
      </OnDownloader>
    </>
  );
}
