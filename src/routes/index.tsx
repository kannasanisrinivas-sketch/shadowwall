import { createFileRoute } from "@tanstack/react-router";
import { ShadowWallConsole } from "@/components/shadowwall-console";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShadowWall | Enterprise AI Security" },
      { name: "description", content: "ShadowWall helps security teams inspect AI prompts, govern shadow AI, and investigate privacy-first security events." },
      { property: "og:title", content: "ShadowWall | Enterprise AI Security" },
      { property: "og:description", content: "An enterprise command center for AI data protection, shadow AI governance, and compliance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ShadowWallConsole />;
}
