"use client";

import type { ArchiveLedgerItem, UserData } from "@/types";
import { useMemo, useRef, useState } from "react";
import ArchiveLedgerBand from "./bands/ArchiveLedgerBand";
import WritingFaqBand, { type BlogSummary } from "./bands/WritingFaqBand";
import InspectionDrawer from "./InspectionDrawer";
import ScrollChoreographer from "./ScrollChoreographer";
import DossierStage from "./stages/DossierStage";
import ExperienceStage from "./stages/ExperienceStage";
import HeroStage from "./stages/HeroStage";
import ManifestoStage from "./stages/ManifestoStage";
import WorkRailStage from "./stages/WorkRailStage";

interface EditorialPortfolioProps {
  userData: UserData;
  blogs: BlogSummary[];
}

const UI_CRAFT_ITEMS: ArchiveLedgerItem[] = [
  {
    id: "craft-menu",
    index: "C1",
    title: "MENU CRAFT",
    category: "UI CRAFTS",
    discipline: "INTERACTION · BASE UI",
    stack: "REACT · BASE UI · TAILWIND",
    statusMark: "CRAFT / 01",
    summary:
      "Keyboard-accessible dropdown menu primitive with crisp state transitions and audio-tactile feedback.",
    highlights: [
      "Full keyboard navigation and focus-ring discipline.",
      "Zero-radius warm-print surface overrides inside the inspection bay.",
    ],
    craftComponentKey: "menu",
  },
  {
    id: "craft-tabs",
    index: "C2",
    title: "INTERACTIVE TABS",
    category: "UI CRAFTS",
    discipline: "NAVIGATION · STATE",
    stack: "REACT · BASE UI · MOTION",
    statusMark: "CRAFT / 02",
    summary:
      "Composable tab strip with shared active indicator and keyboard arrow-key support.",
    highlights: [
      "Deterministic tab selection without layout shift.",
      "Accessible ARIA tablist semantics.",
    ],
    craftComponentKey: "tabs",
  },
  {
    id: "craft-toast",
    index: "C3",
    title: "TOAST SYSTEM",
    category: "UI CRAFTS",
    discipline: "FEEDBACK · PORTAL",
    stack: "REACT · BASE UI · TOAST MANAGER",
    statusMark: "CRAFT / 03",
    summary:
      "Imperative toast notification queue supporting default, info, success, warning, loading, and error states.",
    highlights: [
      "Backed by root ToastProvider and imperative toastManager.",
      "Accessible status announcements without blocking interaction.",
    ],
    craftComponentKey: "toast",
  },
];

export default function EditorialPortfolio({
  userData,
  blogs,
}: EditorialPortfolioProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLElement | null>(null);
  const dossierRef = useRef<HTMLElement | null>(null);
  const experienceRef = useRef<HTMLElement | null>(null);

  const [packetPhase, setPacketPhase] = useState(-1);
  const [activeChapter, setActiveChapter] = useState(0);
  const [inspectedItem, setInspectedItem] =
    useState<ArchiveLedgerItem | null>(null);

  const mappedProjects: ArchiveLedgerItem[] = useMemo(() => {
    return userData.projects.map((project, idx) => {
      const slug =
        project.id ||
        project.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
      const indexCode = String(idx + 1).padStart(2, "0");

      return {
        id: slug,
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
      };
    });
  }, [userData.projects]);

  const featuredProjects = useMemo(() => {
    const flagged = mappedProjects.filter((_, idx) => userData.projects[idx]?.featured);
    return flagged.length > 0 ? flagged : mappedProjects;
  }, [mappedProjects, userData.projects]);

  const archiveItems = useMemo(() => {
    const nonFeatured = mappedProjects.filter(
      (_, idx) => !userData.projects[idx]?.featured
    );
    const ledgerProjects =
      nonFeatured.length > 0 ? nonFeatured : mappedProjects;
    return [...ledgerProjects, ...UI_CRAFT_ITEMS];
  }, [mappedProjects, userData.projects]);

  return (
    <>
      <ScrollChoreographer
        heroRef={heroRef}
        manifestoRef={manifestoRef}
        railRef={railRef}
        dossierRef={dossierRef}
        experienceRef={experienceRef}
        experienceCount={userData.experience.length}
        onPacketPhaseChange={setPacketPhase}
        onSeasonChapterChange={setActiveChapter}
      />

      <main>
        {userData.sections.hero && (
          <HeroStage
            stageRef={heroRef}
            hero={userData.hero}
            discipline={userData.personalInfo.profession}
          />
        )}

        {userData.sections.manifesto && (
          <ManifestoStage
            stageRef={manifestoRef}
            statement={userData.manifesto}
          />
        )}

        {userData.sections.work && (
          <WorkRailStage
            stageRef={railRef}
            projects={featuredProjects}
            onInspect={setInspectedItem}
          />
        )}

        {userData.sections.dossier && (
          <DossierStage
            stageRef={dossierRef}
            dossier={userData.dossier}
            phase={packetPhase}
          />
        )}

        {userData.sections.experience && (
          <ExperienceStage
            stageRef={experienceRef}
            experience={userData.experience}
            activeChapter={activeChapter}
          />
        )}

        {userData.sections.archive && (
          <ArchiveLedgerBand
            items={archiveItems}
            onInspect={setInspectedItem}
          />
        )}

        {userData.sections.writing && (
          <WritingFaqBand blogs={blogs} faqs={userData.faqs} />
        )}
      </main>

      <InspectionDrawer
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
      />
    </>
  );
}
