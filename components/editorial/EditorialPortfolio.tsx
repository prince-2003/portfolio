"use client";

import { projectDiagrams } from "@/config/diagrams";
import { track } from "@/lib/analytics";
import { enabledSections, sectionNumbers } from "@/lib/sections";
import type { ArchiveLedgerItem, HomeSectionId, UserData } from "@/types";
import dynamic from "next/dynamic";
import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import ArchiveLedgerBand from "./bands/ArchiveLedgerBand";
import WritingFaqBand, { type BlogSummary } from "./bands/WritingFaqBand";
import ScrollChoreographer from "./ScrollChoreographer";
import DossierStage from "./stages/DossierStage";
import ExperienceStage from "./stages/ExperienceStage";
import HeroStage from "./stages/HeroStage";
import ManifestoStage from "./stages/ManifestoStage";
import WorkRailStage from "./stages/WorkRailStage";

// The drawer (and the craft demos inside it) only load when something is
// inspected for the first time.
const InspectionDrawer = dynamic(() => import("./InspectionDrawer"), {
  ssr: false,
});

interface EditorialPortfolioProps {
  userData: UserData;
  blogs: BlogSummary[];
}

function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function EditorialPortfolio({
  userData,
  blogs,
}: EditorialPortfolioProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLElement | null>(null);
  const dossierRef = useRef<HTMLElement | null>(null);
  const experienceRef = useRef<HTMLElement | null>(null);

  // Scroll-driven state. The stages are memoised, so a phase/chapter change
  // only re-renders the one stage that reads it.
  const [railCard, setRailCard] = useState(0);
  const [packetPhase, setPacketPhase] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [inspectedItem, setInspectedItem] =
    useState<ArchiveLedgerItem | null>(null);
  const closeDrawer = useCallback(() => setInspectedItem(null), []);

  // One stable callback per entry point, so the memoised stages stay memoised.
  const inspectFrom = useCallback(
    (source: "rail" | "archive" | "spec_sheet") => (item: ArchiveLedgerItem) => {
      setInspectedItem(item);
      track("project_opened", {
        project: item.title,
        source,
        client: Boolean(item.ownershipNote),
      });
    },
    []
  );
  const inspectFromRail = useMemo(() => inspectFrom("rail"), [inspectFrom]);
  const inspectFromArchive = useMemo(() => inspectFrom("archive"), [inspectFrom]);
  const inspectFromSpecSheet = useMemo(
    () => inspectFrom("spec_sheet"),
    [inspectFrom]
  );

  const { sections } = userData;
  const order = useMemo(() => enabledSections(userData), [userData]);
  const numbers = useMemo(() => sectionNumbers(userData), [userData]);

  const { featuredProjects, archiveItems, clientWork } = useMemo(() => {
    // Own projects and client work are numbered separately, so moving a
    // project to client work never leaves gaps on the rail or archive.
    let ownCount = 0;
    let clientCount = 0;
    const mapped = userData.projects.map((project) => {
      const indexCode = project.client
        ? `C${++clientCount}`
        : String(++ownCount).padStart(2, "0");
      const id = project.id || toSlug(project.title);
      const item: ArchiveLedgerItem = {
        id,
        index: indexCode,
        title: project.title.toUpperCase(),
        category: project.category ?? "PRODUCT",
        discipline: project.tags.slice(0, 2).join(" · ").toUpperCase(),
        stack: project.tags.join(" · ").toUpperCase(),
        statusMark: `${indexCode} / ${project.working ? "LIVE" : project.date}`,
        summary: project.description,
        highlights:
          project.highlights && project.highlights.length > 0
            ? project.highlights
            : [`Built with ${project.tags.join(", ")}.`],
        liveUrl: project.Livelink,
        repoUrl: project.gitHubLink ?? undefined,
        diagram: projectDiagrams[id],
      };
      if (project.client) {
        item.discipline = project.client.role.toUpperCase();
        item.statusMark = `CLIENT / ${project.date}`;
        item.ownershipNote =
          project.client.note ??
          "Client project. The code and product rights belong to the client, so it's shown here as proof of work only.";
      }
      return {
        item,
        featured: Boolean(project.featured),
        client: Boolean(project.client),
      };
    });

    const own = mapped.filter((m) => !m.client);
    const all = own.map((m) => m.item);
    const featured = own.filter((m) => m.featured).map((m) => m.item);
    const rest = own.filter((m) => !m.featured).map((m) => m.item);

    return {
      featuredProjects: featured.length > 0 ? featured : all,
      archiveItems: [...(rest.length > 0 ? rest : all), ...userData.crafts],
      clientWork: mapped.filter((m) => m.client).map((m) => m.item),
    };
  }, [userData.projects, userData.crafts]);

  const renderSection = (id: HomeSectionId): ReactNode => {
    switch (id) {
      case "hero":
        return (
          <HeroStage
            key={id}
            stageRef={heroRef}
            hero={userData.hero}
            discipline={userData.personalInfo.profession}
            scrollSvh={sections.hero.scrollSvh}
            number={numbers.hero}
          />
        );
      case "manifesto":
        return (
          <ManifestoStage
            key={id}
            stageRef={manifestoRef}
            statement={userData.manifesto}
            config={sections.manifesto}
            number={numbers.manifesto}
          />
        );
      case "work":
        return (
          <WorkRailStage
            key={id}
            stageRef={railRef}
            projects={featuredProjects}
            activeIndex={railCard}
            onInspect={inspectFromRail}
            config={sections.work}
            number={numbers.work}
          />
        );
      case "dossier":
        return (
          <DossierStage
            key={id}
            stageRef={dossierRef}
            dossier={userData.dossier}
            clientWork={clientWork}
            onInspect={inspectFromSpecSheet}
            phase={packetPhase}
            config={sections.dossier}
            number={numbers.dossier}
          />
        );
      case "experience":
        return (
          <ExperienceStage
            key={id}
            stageRef={experienceRef}
            experience={userData.experience}
            activeChapter={activeChapter}
            config={sections.experience}
            number={numbers.experience}
          />
        );
      case "archive":
        return (
          <ArchiveLedgerBand
            key={id}
            items={archiveItems}
            onInspect={inspectFromArchive}
            config={sections.archive}
            number={numbers.archive}
          />
        );
      case "writing":
        return (
          <WritingFaqBand
            key={id}
            blogs={blogs}
            faqs={userData.faqs}
            config={sections.writing}
            number={numbers.writing}
          />
        );
    }
  };

  return (
    <>
      <ScrollChoreographer
        heroRef={heroRef}
        manifestoRef={manifestoRef}
        railRef={railRef}
        dossierRef={dossierRef}
        experienceRef={experienceRef}
        railCount={featuredProjects.length}
        experienceCount={userData.experience.length}
        onRailCardChange={setRailCard}
        onPacketPhaseChange={setPacketPhase}
        onSeasonChapterChange={setActiveChapter}
      />

      <main>{order.map(renderSection)}</main>

      {inspectedItem && (
        <InspectionDrawer item={inspectedItem} onClose={closeDrawer} />
      )}
    </>
  );
}
