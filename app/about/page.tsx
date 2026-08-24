import type { Metadata } from "next";
import About from "@/views/About";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Who We Are",
  description:
    "Meet the Ligne Rouge Tours team. We design small-group nature expeditions built around a quest, led by naturalists, photographers, and local specialists.",
  path: "/about",
});

export default function AboutPage() {
  return <About />;
}
