import Image from "next/image";
import { withBasePath } from "@/lib/asset";

export function ContentImage({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  return <Image src={withBasePath(src)} alt="" width={width} height={height} />;
}
