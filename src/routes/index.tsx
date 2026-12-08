import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/landing";
import { DeskHome } from "@/components/desk-home";
import { AppPage, SkeletonApp } from "@/components/shell";
import { useEntry } from "@/components/campus-context";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const entry = useEntry();
  if (entry === "loading") return <SkeletonApp />;
  if (entry === "out") return <Landing />;
  return (
    <AppPage>
      <DeskHome />
    </AppPage>
  );
}
