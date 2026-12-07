import type { HomeSectionId, UserData } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  /** Set for home-page anchors; used for scroll targeting and active state. */
  sectionId?: HomeSectionId;
}

export interface FooterRoute {
  label: string;
  href: string;
}

/** Enabled home sections, in configured order. */
export function enabledSections(data: UserData): HomeSectionId[] {
  const seen = new Set<HomeSectionId>();
  return data.sections.order.filter((id) => {
    if (seen.has(id) || !data.sections[id]?.enabled) return false;
    seen.add(id);
    return true;
  });
}

/**
 * Two-digit section numbers ("01", "02", ...) from the configured order, so
 * hiding or moving a section never leaves a gap in the numbering.
 */
export function sectionNumbers(
  data: UserData
): Record<HomeSectionId, string> & { footer: string } {
  const ids = enabledSections(data);
  const pad = (n: number) => String(n).padStart(2, "0");
  const numbers = Object.fromEntries(
    ids.map((id, idx) => [id, pad(idx + 1)])
  ) as Record<HomeSectionId, string>;
  return { ...numbers, footer: pad(ids.length + 1) };
}

export function buildNavItems(data: UserData): NavItem[] {
  const items: NavItem[] = [];

  for (const id of enabledSections(data)) {
    const section = data.sections[id];
    const navLabel = "navLabel" in section ? section.navLabel : undefined;
    if (navLabel) items.push({ label: navLabel, href: `/#${id}`, sectionId: id });
  }

  for (const page of Object.values(data.pages)) {
    if (page.enabled && page.navLabel) {
      items.push({ label: page.navLabel, href: page.href });
    }
  }

  return items;
}

export function buildFooterRoutes(data: UserData): FooterRoute[] {
  const routes: FooterRoute[] = [];

  if (data.sections.work.enabled) {
    routes.push({ label: data.footer.workRailLabel, href: "/#work" });
  }

  for (const page of Object.values(data.pages)) {
    if (page.enabled && page.footerLabel) {
      routes.push({ label: page.footerLabel, href: page.href });
    }
  }

  return routes;
}

/** Hrefs of standalone pages, so the nav can tell them apart from blog posts. */
export function pageHrefs(data: UserData): string[] {
  return Object.values(data.pages)
    .filter((page) => page.enabled)
    .map((page) => page.href);
}
