import { FaqHero } from "@/components/FaqHero";
import { StaffGrid } from "@/components/StaffGrid";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("staff");

export default function Staff() {
  return (
    <>
      <FaqHero page="staff" />
      <StaffGrid />
    </>
  );
}
